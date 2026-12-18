export type CepAddress = { uf: string; city: string; street: string; neighborhood: string };

// ViaCEP is a free, keyless public lookup; it only resolves the postal code to
// an address, it never prices freight. Freight itself is priced server-side
// from public.shipping_zones so the browser cannot forge a discount. The full
// address (street, number, neighborhood, city) is what the Fleetbase
// delivery order needs as its dropoff place.
export async function lookupCep(cep: string, signal?: AbortSignal): Promise<CepAddress | null> {
  const digits = cep.replace(/\D/g, "");
  if (digits.length !== 8) return null;
  try {
    const response = await fetch(`https://viacep.com.br/ws/${digits}/json/`, { signal: signal ?? AbortSignal.timeout(10000) });
    if (!response.ok) return null;
    const data = await response.json();
    if (data.erro || !/^[A-Z]{2}$/.test(data.uf) || typeof data.localidade !== "string") return null;
    return {
      uf: data.uf,
      city: data.localidade,
      street: typeof data.logradouro === "string" ? data.logradouro : "",
      neighborhood: typeof data.bairro === "string" ? data.bairro : "",
    };
  } catch {
    return null;
  }
}
