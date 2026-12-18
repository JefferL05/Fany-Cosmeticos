// Shipday free-plan helpers: no API on the free plan, so the admin exports
// paid orders as CSV, uploads it in Shipday (Orders -> bulk/Excel upload),
// and pastes each tracking link back into the store admin.

export type ShipdayOrder = {
  id: string;
  customer_name: string;
  customer_phone: string | null;
  shipping_street: string | null;
  shipping_number: string | null;
  shipping_complement: string | null;
  shipping_neighborhood: string | null;
  shipping_city: string | null;
  shipping_uf: string | null;
  shipping_cep: string | null;
  items: { name: string; quantity: number }[];
  total: number | string;
};

export function formatDeliveryAddress(order: ShipdayOrder): string {
  const line1 = [order.shipping_street, order.shipping_number].filter(Boolean).join(", ");
  const parts = [
    line1,
    order.shipping_complement,
    order.shipping_neighborhood,
    order.shipping_city && order.shipping_uf
      ? `${order.shipping_city} - ${order.shipping_uf}`
      : order.shipping_city,
    order.shipping_cep ? `CEP ${order.shipping_cep}` : null,
    "Brasil",
  ].filter(Boolean);
  return parts.join(", ");
}

export function hasShipdayAddress(order: ShipdayOrder): boolean {
  return Boolean(
    order.customer_name?.trim() &&
    order.customer_phone?.trim() &&
    order.shipping_street?.trim() &&
    order.shipping_number?.trim() &&
    order.shipping_city?.trim() &&
    order.shipping_uf?.trim(),
  );
}

function csvCell(value: string | number): string {
  const text = String(value);
  return /[",\n;]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

// Columns follow Shipday's bulk-upload spreadsheet (order number, customer
// name/phone/email, delivery address with country outside the US, delivery
// date/time, item count, delivery instructions). On first use, download
// Shipday's own template and compare the headers; rename here if they differ.
export const SHIPDAY_CSV_HEADERS = [
  "Order Number",
  "Customer Name",
  "Customer Phone",
  "Customer Email",
  "Delivery Address",
  "Delivery Date",
  "Total Items",
  "Delivery Instructions",
] as const;

export function buildShipdayCsv(orders: ShipdayOrder[]): string {
  const rows = orders.map((order) => [
    order.id.slice(0, 8),
    order.customer_name,
    order.customer_phone ?? "",
    "",
    formatDeliveryAddress(order),
    "",
    order.items.reduce((sum, item) => sum + item.quantity, 0),
    order.items.map((item) => `${item.quantity}x ${item.name}`).join("; "),
  ]);
  return [SHIPDAY_CSV_HEADERS, ...rows]
    .map((row) => row.map(csvCell).join(","))
    .join("\n");
}

// Plain-text summary to paste into Shipday's manual order form or WhatsApp.
export function shipdayOrderSummary(order: ShipdayOrder): string {
  return [
    `Pedido ${order.id.slice(0, 8)} — Fany Cosméticos`,
    `Cliente: ${order.customer_name}`,
    `Telefone: ${order.customer_phone ?? "-"}`,
    `Endereço: ${formatDeliveryAddress(order)}`,
    `Itens: ${order.items.map((item) => `${item.quantity}x ${item.name}`).join(", ")}`,
  ].join("\n");
}

export function isValidTrackingUrl(value: string): boolean {
  try {
    return new URL(value.trim()).protocol === "https:";
  } catch {
    return false;
  }
}
