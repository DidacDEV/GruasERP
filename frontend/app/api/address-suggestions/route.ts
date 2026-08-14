import { NextRequest, NextResponse } from 'next/server';
import { buildLabel, PhotonFeature, searchPhoton } from '../../lib/photon';
import { GeoSuggestion, searchNominatimFallback } from '../../lib/nominatim';

export type AddressSuggestion = GeoSuggestion;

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

function photonFeaturesToSuggestions(features: PhotonFeature[]): AddressSuggestion[] {
  return features
    .map((feature) => {
      const [lon, lat] = feature.geometry.coordinates;
      return { label: buildLabel(feature), lat, lon };
    })
    .filter((suggestion) => suggestion.label.length > 0);
}

type SearchOutcome = { results: AddressSuggestion[]; providerFailed: boolean };

// Photon es el proveedor principal (pensado para autocompletado mientras se escribe). Si falla
// del todo — algo que le pasa de vez en cuando por ser un servicio público gratuito sin SLA —
// reintentamos con Nominatim antes de rendirnos. Esto solo ocurre cuando Photon ya ha fallado, no
// en cada pulsación, así que no incumple la política de uso de Nominatim.
async function search(query: string): Promise<SearchOutcome> {
  try {
    return { results: photonFeaturesToSuggestions(await searchPhoton(query)), providerFailed: false };
  } catch {
    try {
      return { results: await searchNominatimFallback(query), providerFailed: false };
    } catch {
      return { results: [], providerFailed: true };
    }
  }
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('q')?.trim() ?? '';

  if (query.length < 3) {
    return NextResponse.json({ suggestions: [] });
  }

  const kmSplit = withoutKmMarker(query);
  let outcome: SearchOutcome;
  let kmSuffix: string | null = null;

  if (kmSplit && kmSplit.strippedQuery.length >= 3) {
    outcome = await search(kmSplit.strippedQuery);
    kmSuffix = kmSplit.kmText;
  } else {
    outcome = await search(query);
  }

  // No tiene sentido reintentar sin el número si los dos proveedores ya han fallado del todo.
  if (outcome.results.length === 0 && !kmSuffix && !outcome.providerFailed) {
    const fallbackQuery = withoutTrailingNumber(query);
    if (fallbackQuery) {
      outcome = await search(fallbackQuery);
    }
  }

  const suggestions: AddressSuggestion[] = [];
  const seenLabels = new Set<string>();
  for (const result of outcome.results) {
    const label = kmSuffix ? `${result.label}, ${kmSuffix}` : result.label;
    if (!label || seenLabels.has(label)) continue;
    seenLabels.add(label);
    suggestions.push({ ...result, label });
  }

  // providerFailed le dice al frontend que distinga "no se encontró esa dirección" (búsqueda que
  // funcionó pero sin resultados) de "no se ha podido buscar ahora mismo" (los dos proveedores
  // fallaron) — antes esa distinción se perdía y ambos casos se veían igual: sin sugerencias.
  return NextResponse.json({ suggestions: suggestions.slice(0, 6), providerFailed: outcome.providerFailed });
}
