// Pure mapping between a Fany Cosméticos order and a Fleetbase Fleet-Ops
// order. Kept free of Deno/network code so it can be unit-tested with
// `node --test` (see tests/fleetbase.test.mjs).
//
// Fleetbase integration pattern (official docs, "Build a Custom
// Integration"): POST /v1/orders with a Bearer API key, `internal_id` set to
// the external order id for deduplication, pickup/dropoff places inside
// `payload`, and business data in `meta`. Status changes come back through
// webhooks (order.created / order.dispatched / order.completed /
// order.cancelled) signed with HMAC-SHA256 in X-Fleetbase-Signature.

export type FanyOrderForFleetbase = {
  id: string;
  customer_name: string;
  customer_phone: string | null;
  shipping_cep: string | null;
  shipping_street: string | null;
  shipping_number: string | null;
  shipping_complement: string | null;
  shipping_neighborhood: string | null;
  shipping_city: string | null;
  shipping_uf: string | null;
  items: Array<{ name: string; quantity: number }>;
  total: number | string;
  shipping: number | string;
  payment_method: string;
};

export type FleetbasePickup = {
  name: string;
  street1: string;
  city: string;
  province?: string;
  postal_code?: string;
  country?: string;
  phone?: string;
};

function clean(value: string | null | undefined): string {
  return (value ?? "").trim();
}

// A delivery can only be dispatched with a complete dropoff address. Orders
// created before the address fields existed only carry the UF, so they are
// rejected here instead of creating an undeliverable Fleetbase order.
export function hasCompleteDeliveryAddress(order: FanyOrderForFleetbase): boolean {
  return Boolean(
    clean(order.customer_name)
    && clean(order.customer_phone).replace(/\D/g, "").length >= 10
    && /^\d{8}$/.test(clean(order.shipping_cep))
    && clean(order.shipping_street)
    && clean(order.shipping_number)
    && clean(order.shipping_city)
    && /^[A-Z]{2}$/.test(clean(order.shipping_uf)),
  );
}

export function buildFleetbaseOrder(order: FanyOrderForFleetbase, pickup: FleetbasePickup) {
  const street1 = `${clean(order.shipping_street)}, ${clean(order.shipping_number)}`;
  return {
    // Deduplication reference on the Fleetbase side: retrying the sync for
    // the same Fany order must not create a second delivery.
    internal_id: order.id,
    payload: {
      pickup: {
        name: pickup.name,
        street1: pickup.street1,
        city: pickup.city,
        province: pickup.province ?? undefined,
        postal_code: pickup.postal_code ?? undefined,
        country: pickup.country ?? "BR",
        phone: pickup.phone ?? undefined,
      },
      dropoff: {
        name: clean(order.customer_name),
        street1,
        street2: clean(order.shipping_complement) || undefined,
        neighborhood: clean(order.shipping_neighborhood) || undefined,
        city: clean(order.shipping_city),
        province: clean(order.shipping_uf),
        postal_code: clean(order.shipping_cep),
        country: "BR",
        phone: clean(order.customer_phone),
      },
    },
    meta: {
      external_order_id: order.id,
      source: "fany-cosmeticos",
      items: order.items.map((item) => ({ name: item.name, quantity: item.quantity })),
      total_brl: Number(order.total),
      shipping_brl: Number(order.shipping),
      payment_method: order.payment_method,
    },
  };
}

export type DeliveryStatus = "created" | "dispatched" | "delivered" | "cancelled";

// Maps Fleetbase webhook events to the store's delivery_status values.
// Unknown events return null so the receiver can acknowledge and ignore them.
export function deliveryStatusForEvent(event: string): DeliveryStatus | null {
  switch (event) {
    case "order.created": return "created";
    case "order.dispatched": return "dispatched";
    case "order.completed": return "delivered";
    case "order.cancelled": return "cancelled";
    default: return null;
  }
}

// Terminal states must never regress when webhook deliveries arrive out of
// order or are retried.
const STATUS_RANK: Record<string, number> = {
  not_created: 0,
  failed: 0,
  created: 1,
  dispatched: 2,
  delivered: 3,
  cancelled: 3,
};

export function shouldApplyDeliveryStatus(current: string, next: DeliveryStatus): boolean {
  if (current === "delivered" || current === "cancelled") return false;
  return (STATUS_RANK[next] ?? 0) >= (STATUS_RANK[current] ?? 0);
}

// Verifies an X-Fleetbase-Signature header. Fleetbase documents an
// HMAC-SHA256 of the raw body; deployments have shipped it as
// "sha256=<hex>", as a bare hex digest, and as "t=<unix>,v1=<hex>" where the
// signed payload is "<t>.<rawBody>". Accept those three shapes, always with
// the per-webhook secret, and fail closed on anything else. Validate against
// a test-mode delivery before enabling live webhooks (docs/fleetbase.md).
export async function verifyFleetbaseSignature(
  signatureHeader: string,
  rawBody: string,
  secret: string,
): Promise<boolean> {
  if (!signatureHeader || !secret) return false;
  const header = signatureHeader.trim();

  const candidates: Array<{ payload: string; digestHex: string }> = [];
  const timestamped = /(?:^|,)\s*t=(\d+)\s*(?:,|$)/.exec(header);
  const versioned = /(?:^|,)\s*v1=([a-f0-9]{64})\s*(?:,|$)/i.exec(header);
  if (timestamped && versioned) {
    candidates.push({ payload: `${timestamped[1]}.${rawBody}`, digestHex: versioned[1] });
  }
  const prefixed = /^sha256=([a-f0-9]{64})$/i.exec(header);
  if (prefixed) candidates.push({ payload: rawBody, digestHex: prefixed[1] });
  if (/^[a-f0-9]{64}$/i.test(header)) candidates.push({ payload: rawBody, digestHex: header });
  if (!candidates.length) return false;

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"],
  );
  for (const candidate of candidates) {
    const digest = Uint8Array.from(candidate.digestHex.match(/../g)!, (byte) => parseInt(byte, 16));
    if (await crypto.subtle.verify("HMAC", key, digest, new TextEncoder().encode(candidate.payload))) {
      return true;
    }
  }
  return false;
}
