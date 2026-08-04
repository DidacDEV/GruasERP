import { NextRequest, NextResponse } from "next/server";

// Photon (Komoot), gratuito y sin API key: geocodificador basado en los mismos datos de
// OpenStreetMap que Nominatim, pero diseñado para autocompletado "mientras escribes" (Nominatim
// no lo está: su política de uso prohíbe explícitamente enviar una consulta por cada pulsación de
// tecla). Además su sesgo geográfico por lat/lon es mucho más eficaz que el viewbox de Nominatim.
const PHOTON_URL = "https://photon.komoot.io/api/";

// Coordenadas de Linyola (sede de la empresa). Es un sesgo suave (prioriza, no descarta): la
// empresa también hace traslados a cualquier punto de España o internacionales, así que una
// dirección lejana debe poder seguir encontrándose si el usuario la escribe entera.
const COMPANY_LAT = 41.7104501;
const COMPANY_LON = 0.9037626;
const BIAS_ZOOM = 12;

type PhotonProperties = {
  name?: string;
  street?: string;
  housenumber?: string;
  city?: string;
  county?: string;
  state?: string;
};

type PhotonFeature = {
  properties: PhotonProperties;
  geometry: { coordinates: [lon: number, lat: number] };
};

export type AddressSuggestion = {
  label: string;
  lat: number;
  lon: number;
};

async function searchPhoton(query: string): Promise<PhotonFeature[]> {
  const url =
    `${PHOTON_URL}?limit=8&q=${encodeURIComponent(query)}` +
    `&lat=${COMPANY_LAT}&lon=${COMPANY_LON}&zoom=${BIAS_ZOOM}`;
  const response = await fetch(url);
  if (!response.ok) return [];
  const data = await response.json();
  return data.features ?? [];
}

// Construye una etiqueta corta y reconocible ("Carrer Major 5, Linyola"). A diferencia de
// Nominatim, Photon ya separa calle/número/población en campos propios en vez de un único
// display_name, así que no hace falta adivinar si el nombre de un negocio se coló en el texto.
function buildLabel({ properties }: PhotonFeature): string {
  const locality = properties.city ?? properties.county;

  if (properties.street) {
    const streetLine = properties.housenumber
      ? `${properties.street} ${properties.housenumber}`
      : properties.street;
    return locality ? `${streetLine}, ${locality}` : streetLine;
  }

  // No es una calle (una población, un punto de interés...): mostramos el nombre tal cual,
  // igual que permitía el buscador anterior para direcciones aproximadas.
  if (properties.name) {
    return locality && locality !== properties.name ? `${properties.name}, ${locality}` : properties.name;
  }

  return locality ?? properties.state ?? "";
}

// Si la calle + número exactos no dan ningún resultado, reintentamos solo con la calle: es
// preferible sugerir la calle correcta que no sugerir nada porque el número no está en OpenStreetMap.
function withoutTrailingNumber(query: string): string | null {
  const match = query.match(/^(.*\D)\s*\d+[a-zA-Z]?\s*(,.*)?$/);
  if (!match) return null;
  return `${match[1].trim()}${match[2] ?? ""}`;
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";

  if (query.length < 3) {
    return NextResponse.json({ suggestions: [] });
  }

  let features = await searchPhoton(query);

  if (features.length === 0) {
    const fallbackQuery = withoutTrailingNumber(query);
    if (fallbackQuery) {
      features = await searchPhoton(fallbackQuery);
    }
  }

  const suggestions: AddressSuggestion[] = [];
  const seenLabels = new Set<string>();
  for (const feature of features) {
    const label = buildLabel(feature);
    if (!label || seenLabels.has(label)) continue;
    const [lon, lat] = feature.geometry.coordinates;
    seenLabels.add(label);
    suggestions.push({ label, lat, lon });
  }

  return NextResponse.json({ suggestions: suggestions.slice(0, 6) });
}
