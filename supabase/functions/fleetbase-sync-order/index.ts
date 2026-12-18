// Creates the Fleetbase Fleet-Ops delivery order for a paid Fany order.
//
// Internal only: called by the Mercado Pago webhook after payment is
// confirmed (service-role token), never by the browser, so a customer cannot
// trigger a delivery before paying. No-ops with `not_configured` until the
// Fleetbase secrets are set, keeping the storefront working without it.
//
// Secrets (supabase secrets set, never in the frontend):
//   FLEETBASE_API_KEY        test key (flb_test_...) first, live key later
//   FLEETBASE_API_URL        optional; default https://api.fleetbase.io
//                            (self-hosted: the API origin, e.g. https://api.seudominio.com)
//   FLEETBASE_PICKUP_NAME    dispatch origin, e.g. "Fany Cosméticos"
//   FLEETBASE_PICKUP_STREET  origin street + number
//   FLEETBASE_PICKUP_CITY    origin city
//   FLEETBASE_PICKUP_UF / FLEETBASE_PICKUP_CEP / FLEETBASE_PICKUP_PHONE (optional)
import { adminClient, jsonResponse } from "../_shared/admin-client.ts";
import { buildFleetbaseOrder, hasCompleteDeliveryAddress } from "../_shared/fleetbase.ts";

Deno.serve(async (req) => {
  if (req.method !== "POST") return jsonResponse({ error: "method_not_allowed" }, 405);

  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token || token !== Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")) {
    return jsonResponse({ error: "unauthorized" }, 401);
  }

  const apiKey = Deno.env.get("FLEETBASE_API_KEY");
  const pickupName = Deno.env.get("FLEETBASE_PICKUP_NAME");
  const pickupStreet = Deno.env.get("FLEETBASE_PICKUP_STREET");
  const pickupCity = Deno.env.get("FLEETBASE_PICKUP_CITY");
  if (!apiKey || !pickupName || !pickupStreet || !pickupCity) {
    return jsonResponse({
      error: "not_configured",
      message: "Defina FLEETBASE_API_KEY e o endereço de coleta (FLEETBASE_PICKUP_*) com supabase secrets set para criar entregas no Fleetbase.",
    }, 200);
  }

  let orderId: string;
  try {
    ({ order_id: orderId } = await req.json());
  } catch {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  if (typeof orderId !== "string" || !/^[0-9a-f-]{36}$/i.test(orderId)) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }

  const admin = adminClient();
  const { data: order, error } = await admin
    .from("orders")
    .select("id,customer_name,customer_phone,shipping_cep,shipping_street,shipping_number,shipping_complement,shipping_neighborhood,shipping_city,shipping_uf,items,total,shipping,payment_method,payment_status,fleetbase_order_id,fleetbase_public_id")
    .eq("id", orderId)
    .single();
  if (error || !order) return jsonResponse({ error: "order_not_found" }, 404);
  if (order.fleetbase_order_id) {
    return jsonResponse({ ok: true, already_synced: true, fleetbase_public_id: order.fleetbase_public_id });
  }
  if (order.payment_status !== "paid") return jsonResponse({ error: "payment_not_confirmed" }, 409);
  if (!hasCompleteDeliveryAddress(order)) return jsonResponse({ error: "incomplete_delivery_address" }, 422);

  const apiBase = (Deno.env.get("FLEETBASE_API_URL") ?? "https://api.fleetbase.io").replace(/\/+$/, "");
  const endpoint = apiBase.endsWith("/v1") ? `${apiBase}/orders` : `${apiBase}/v1/orders`;
  const payload = buildFleetbaseOrder(order, {
    name: pickupName,
    street1: pickupStreet,
    city: pickupCity,
    province: Deno.env.get("FLEETBASE_PICKUP_UF") ?? undefined,
    postal_code: Deno.env.get("FLEETBASE_PICKUP_CEP") ?? undefined,
    country: "BR",
    phone: Deno.env.get("FLEETBASE_PICKUP_PHONE") ?? undefined,
  });

  let fleetbaseResponse: Response;
  try {
    fleetbaseResponse = await fetch(endpoint, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    await admin.from("orders")
      .update({ delivery_status: "failed", fleetbase_synced_at: new Date().toISOString() })
      .eq("id", orderId).is("fleetbase_order_id", null);
    return jsonResponse({ error: "fleetbase_unreachable" }, 502);
  }

  if (!fleetbaseResponse.ok) {
    await admin.from("orders")
      .update({ delivery_status: "failed", fleetbase_synced_at: new Date().toISOString() })
      .eq("id", orderId).is("fleetbase_order_id", null);
    // Status only: never echo the upstream body (it may contain request data).
    return jsonResponse({ error: "fleetbase_error", upstream_status: fleetbaseResponse.status }, 502);
  }

  const created = await fleetbaseResponse.json().catch(() => null);
  const fleetbaseOrder = created?.data ?? created;
  const fleetbaseOrderId = fleetbaseOrder?.id ?? fleetbaseOrder?.uuid ?? null;
  const fleetbasePublicId = fleetbaseOrder?.public_id ?? null;
  if (!fleetbaseOrderId && !fleetbasePublicId) {
    return jsonResponse({ error: "fleetbase_invalid_response" }, 502);
  }

  const { error: updateError } = await admin
    .from("orders")
    .update({
      fleetbase_order_id: fleetbaseOrderId ? String(fleetbaseOrderId) : null,
      fleetbase_public_id: fleetbasePublicId ? String(fleetbasePublicId) : null,
      delivery_status: "created",
      fleetbase_synced_at: new Date().toISOString(),
    })
    .eq("id", orderId).is("fleetbase_order_id", null);
  if (updateError) {
    // The Fleetbase order exists and carries internal_id = order.id, so a
    // retry can reconcile instead of duplicating the delivery.
    return jsonResponse({ error: "order_update_failed", fleetbase_public_id: fleetbasePublicId }, 500);
  }

  return jsonResponse({ ok: true, fleetbase_public_id: fleetbasePublicId });
});
