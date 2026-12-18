#!/usr/bin/env node
// Fleetbase smoke test: proves the API key + pickup/dropoff payload work
// against a Fleetbase TEST environment before the store integration is
// switched on. See docs/ativacao-fleetbase.md.
//
// Dry-run by default (prints the payload, sends nothing):
//   node scripts/fleetbase-smoke.mjs
//
// Create one real test order (test key only, live keys are refused):
//   FLEETBASE_API_KEY=flb_test_... \
//   FLEETBASE_PICKUP_NAME="Fany Cosméticos" \
//   FLEETBASE_PICKUP_STREET="Rua Exemplo, 1000" \
//   FLEETBASE_PICKUP_CITY="Ponta Porã" FLEETBASE_PICKUP_UF=MS \
//   FLEETBASE_PICKUP_CEP=79950000 \
//   node scripts/fleetbase-smoke.mjs --send
//
// Optional: FLEETBASE_API_URL for a self-hosted API origin
// (default https://api.fleetbase.io).

const send = process.argv.includes("--send");
const apiKey = process.env.FLEETBASE_API_KEY ?? "";
const apiBase = (process.env.FLEETBASE_API_URL ?? "https://api.fleetbase.io").replace(/\/+$/, "");
const endpoint = apiBase.endsWith("/v1") ? `${apiBase}/orders` : `${apiBase}/v1/orders`;

const pickup = {
  name: process.env.FLEETBASE_PICKUP_NAME ?? "Fany Cosméticos (teste)",
  street1: process.env.FLEETBASE_PICKUP_STREET ?? "Rua Exemplo, 1000",
  city: process.env.FLEETBASE_PICKUP_CITY ?? "Ponta Porã",
  province: process.env.FLEETBASE_PICKUP_UF ?? "MS",
  postal_code: process.env.FLEETBASE_PICKUP_CEP ?? "79950000",
  country: "BR",
  phone: process.env.FLEETBASE_PICKUP_PHONE || undefined,
};

const payload = {
  internal_id: `fany-smoke-${Date.now()}`,
  payload: {
    pickup,
    dropoff: {
      name: "Cliente Teste Fany",
      street1: "Rua das Flores, 123",
      neighborhood: "Centro",
      city: pickup.city,
      province: pickup.province,
      postal_code: pickup.postal_code,
      country: "BR",
      phone: "67999998888",
    },
  },
  meta: { source: "fany-cosmeticos-smoke-test", items: [{ name: "Produto de teste", quantity: 1 }] },
};

if (!send) {
  console.log("Dry-run: nada foi enviado. Payload que seria criado em", endpoint);
  console.log(JSON.stringify(payload, null, 2));
  console.log("\nPara criar a ordem de teste: defina FLEETBASE_API_KEY (flb_test_...) e rode com --send");
  process.exit(0);
}

if (!apiKey) {
  console.error("FLEETBASE_API_KEY não definida. Use uma chave de TESTE (flb_test_...).");
  process.exit(1);
}
if (apiKey.startsWith("flb_live_")) {
  console.error("Recusado: chave live. O smoke test só roda com chave de teste (flb_test_...).");
  process.exit(1);
}
for (const name of ["FLEETBASE_PICKUP_NAME", "FLEETBASE_PICKUP_STREET", "FLEETBASE_PICKUP_CITY"]) {
  if (!process.env[name]) {
    console.error(`${name} não definida: informe o endereço real de coleta para o teste ser válido.`);
    process.exit(1);
  }
}

const response = await fetch(endpoint, {
  method: "POST",
  headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
  body: JSON.stringify(payload),
  signal: AbortSignal.timeout(15000),
});
const body = await response.json().catch(() => null);
if (!response.ok) {
  console.error(`Fleetbase respondeu HTTP ${response.status}. Confira chave de teste, Fleet-Ops instalado e endereço de coleta.`);
  console.error(JSON.stringify(body, null, 2));
  process.exit(1);
}
const order = body?.data ?? body;
console.log("Ordem de teste criada no Fleetbase ✅");
console.log("public_id:", order?.public_id ?? "(não retornado)");
console.log("internal_id:", payload.internal_id);
console.log("Confira no console do Fleetbase (modo teste) e cancele a ordem de teste depois.");
