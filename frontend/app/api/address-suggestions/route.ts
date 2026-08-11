import { NextRequest, NextResponse } from 'next/server';
import { buildLabel, PhotonFeature, searchPhoton } from '../../lib/photon';

export type AddressSuggestion = {
  label: string;
  lat: number;
  lon: number;
};

// Si la calle + número exactos no dan ningún resultado, reintentamos solo con la calle: es
// preferible sugerir la calle correcta que no sugerir nada porque el número no está en OpenStreetMap.
function withoutTrailingNumber(query: string): string | null {
  const match = query.match(/^(.*\D)\s*\d+[a-zA-Z]?\s*(,.*)?$/);
  if (!match) return null;
  return `${match[1].trim()}${match[2] ?? ''}`;
}

// Detecta un kilómetro de carretera ("Carretera C-13 km 45", "N-240, Km. 12,5"). No es un número
// de portal: Photon no lo entiende como tal, así que buscamos solo la vía y reincorporamos el
// "km 45" tal cual lo escribió el usuario en la sugerencia final, en vez de dejar que Photon
// intente (mal) interpretar ese número.
const KM_PATTERN = /\bkm\.?\s*\d+(?:[.,]\d+)?\b/i;

function withoutKmMarker(query: string): { strippedQuery: string; kmText: string } | null {
  const match = query.match(KM_PATTERN);
  if (!match) return null;
  const kmText = match[0].trim();
  const strippedQuery = query
    .replace(KM_PATTERN, ' ')
    .replace(/\s{2,}/g, ' ')
    .replace(/,\s*,/g, ',')
    .replace(/^[\s,]+|[\s,]+$/g, '')
    .trim();
  return { strippedQuery, kmText };
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('q')?.trim() ?? '';

  if (query.length < 3) {
    return NextResponse.json({ suggestions: [] });
  }

  const kmSplit = withoutKmMarker(query);
  let features: PhotonFeature[];
  let kmSuffix: string | null = null;

  if (kmSplit && kmSplit.strippedQuery.length >= 3) {
    features = await searchPhoton(kmSplit.strippedQuery);
    kmSuffix = kmSplit.kmText;
  } else {
    features = await searchPhoton(query);
  }

  if (features.length === 0 && !kmSuffix) {
    const fallbackQuery = withoutTrailingNumber(query);
    if (fallbackQuery) {
      features = await searchPhoton(fallbackQuery);
    }
  }

  const suggestions: AddressSuggestion[] = [];
  const seenLabels = new Set<string>();
  for (const feature of features) {
    const baseLabel = buildLabel(feature);
    const label = kmSuffix ? `${baseLabel}, ${kmSuffix}` : baseLabel;
    if (!label || seenLabels.has(label)) continue;
    const [lon, lat] = feature.geometry.coordinates;
    seenLabels.add(label);
    suggestions.push({ label, lat, lon });
  }

  return NextResponse.json({ suggestions: suggestions.slice(0, 6) });
}
