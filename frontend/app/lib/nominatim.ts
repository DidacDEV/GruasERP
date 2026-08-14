import { fetchWithRetry } from './httpRetry';

// Nominatim exige un User-Agent identificable para permitir el uso de su API pública.
const USER_AGENT = 'GruasSanferWeb/1.0 (gruassanfer@gmail.com)';
const NOMINATIM_SEARCH_URL = 'https://nominatim.openstreetmap.org/search';

// España peninsular + Baleares: sesgo suave (prioriza, no descarta) — la empresa también hace
// traslados a cualquier punto de España o internacionales.
const SPAIN_VIEWBOX = '-9.5,43.8,4.5,35.9';

export type GeoSuggestion = { label: string; lat: number; lon: number };

type NominatimResult = {
  lat: string;
  lon: string;
  display_name: string;
  addresstype?: string;
  address?: {
    road?: string;
    house_number?: string;
    city?: string;
    town?: string;
    village?: string;
  };
};

async function searchNominatim(query: string, limit: number): Promise<NominatimResult[]> {
  const url =
    `${NOMINATIM_SEARCH_URL}?format=json&addressdetails=1&limit=${limit}&q=${encodeURIComponent(query)}` +
    `&viewbox=${SPAIN_VIEWBOX}&bounded=0&accept-language=es`;
  const response = await fetchWithRetry(url, { headers: { 'User-Agent': USER_AGENT } });
  return response.json();
}

// Nominatim solo separa calle/número/población en `address` cuando el resultado es realmente una
// dirección (addresstype "road" o con house_number) — para un POI/negocio, reconstruir a partir de
// esos campos etiquetaría mal el resultado, así que en ese caso se deja el display_name tal cual.
function buildLabel(result: NominatimResult): string {
  const { address, addresstype, display_name } = result;
  const locality = address?.city ?? address?.town ?? address?.village;
  const isAddressLike = addresstype === 'road' || Boolean(address?.house_number);

  if (isAddressLike && address?.road) {
    const streetLine = address.house_number ? `${address.road} ${address.house_number}` : address.road;
    return locality ? `${streetLine}, ${locality}` : streetLine;
  }
  return display_name;
}

// Geocodifica una única dirección de texto libre. Usado por /api/route-distance cuando el cliente
// no pasó por el autocompletado (que ya da lat/lon) y solo escribió texto.
export async function geocodeOne(address: string): Promise<GeoSuggestion | null> {
  const results = await searchNominatim(address, 1).catch(() => []);
  const match = results[0];
  return match ? { lat: parseFloat(match.lat), lon: parseFloat(match.lon), label: match.display_name } : null;
}

// Reserva de /api/address-suggestions cuando Photon (proveedor principal del autocompletado) falla
// del todo. Solo se llama en ese caso — no en cada pulsación de tecla — así que no incumple la
// política de uso de Nominatim, que prohíbe el autocompletado por tecla.
export async function searchNominatimFallback(query: string, limit = 6): Promise<GeoSuggestion[]> {
  const results = await searchNominatim(query, limit);
  const seenLabels = new Set<string>();
  const suggestions: GeoSuggestion[] = [];
  for (const result of results) {
    const label = buildLabel(result);
    if (!label || seenLabels.has(label)) continue;
    seenLabels.add(label);
    suggestions.push({ label, lat: parseFloat(result.lat), lon: parseFloat(result.lon) });
  }
  return suggestions;
}
