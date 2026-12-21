// Receives Fleetbase order status webhooks and mirrors the delivery status
// onto the Veluna order. Deploy with verify_jwt = false (Fleetbase cannot send
// a Supabase JWT); authenticity comes from the HMAC signature instead.
//
// Secret: FLEETBASE_WEBHOOK_SECRET (the per-webhook secret shown when the
// endpoint is created in Fleetbase → Developers → Webhooks). Register this
// function's URL there and subscribe to order.created, order.dispatched,
// order.completed and order.cancelled. Test-mode deliveries first: confirm
// the signature format against a real test event before going live
// (docs/fleetbase.md).
import { adminClient, jsonResponse } from "../_shared/admin-client.ts";
import { deliveryStatusForEvent, shouldApplyDeliveryStatus, verifyFleetbaseSignature } from "../_shared/fleetbase.ts";

Deno.serve(async (req) => {
  if (req.method !== "POST") return jsonResponse({ error: "method_not_allowed" }, 405);

  const secret = Deno.env.get("FLEETBASE_WEBHOOK_SECRET");
  if (!secret) return jsonResponse({ error: "not_configured" }, 503);

  const rawBody = await req.text();
  const signature = req.headers.get("x-fleetbase-signature") ?? "";
  if (!await verifyFleetbaseSignature(signature, rawBody, secret)) {
    return jsonResponse({ error: "invalid_signature" }, 401);
  }

  let event: { event?: unknown; data?: Record<string, unknown> };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ error: "invalid_body" }, 400);
  }

  const nextStatus = typeof event.event === "string" ? deliveryStatusForEvent(event.event) : null;
  if (!nextStatus) return jsonResponse({ ok: true, ignored: true });

  const data = event.data ?? {};
  const meta = (data.meta ?? {}) as Record<string, unknown>;
  const externalOrderId = typeof data.internal_id === "string"
    ? data.internal_id
    : typeof meta.external_order_id === "string" ? meta.external_order_id : null;
  const fleetbaseOrderId = typeof data.id === "string" ? data.id : typeof data.uuid === "string" ? data.uuid : null;
  const fleetbasePublicId = typeof data.public_id === "string" ? data.public_id : null;
  if (!externalOrderId && !fleetbaseOrderId && !fleetbasePublicId) {
    return jsonResponse({ ok: true, ignored: true });
  }

  const admin = adminClient();
  let query = admin.from("orders").select("id,delivery_status,fleetbase_order_id,fleetbase_public_id");
  query = externalOrderId && /^[0-9a-f-]{36}$/i.test(externalOrderId)
    ? query.eq("id", externalOrderId)
    : fleetbaseOrderId ? query.eq("fleetbase_order_id", fleetbaseOrderId) : query.eq("fleetbase_public_id", fleetbasePublicId!);
  const { data: order, error } = await query.single();
  if (error || !order) return jsonResponse({ ok: true, ignored: true });

  // Idempotent and order-safe: retries and out-of-order deliveries never
  // move a delivered/cancelled order backwards.
  if (!shouldApplyDeliveryStatus(order.delivery_status, nextStatus)) {
    return jsonResponse({ ok: true, ignored: true });
  }

  const { error: updateError } = await admin
    .from("orders")
    .update({
      delivery_status: nextStatus,
      fleetbase_order_id: order.fleetbase_order_id ?? fleetbaseOrderId,
      fleetbase_public_id: order.fleetbase_public_id ?? fleetbasePublicId,
      fleetbase_synced_at: new Date().toISOString(),
    })
    .eq("id", order.id).eq("delivery_status", order.delivery_status);
  if (updateError) return jsonResponse({ error: "order_update_failed" }, 500);

  return jsonResponse({ ok: true });
});
