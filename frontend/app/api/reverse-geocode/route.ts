import { NextRequest, NextResponse } from 'next/server';
import { buildLabel, PHOTON_REVERSE_URL, PhotonFeature } from '../../lib/photon';
import { fetchWithRetry } from '../../lib/httpRetry';

// Convierte unas coordenadas (botón "Mi ubicación") en una dirección legible, usando el mismo
// proveedor (Photon) y la misma función de etiqueta que /api/address-suggestions.
export async function GET(request: NextRequest) {
  const lat = request.nextUrl.searchParams.get('lat');
  const lon = request.nextUrl.searchParams.get('lon');

  if (!lat || !lon) {
    return NextResponse.json({ error: 'Faltan coordenadas' }, { status: 400 });
  }

  const url = `${PHOTON_REVERSE_URL}?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}`;
  let response: Response;
  try {
    response = await fetchWithRetry(url);
  } catch {
    return NextResponse.json({ error: 'No se pudo consultar la ubicación' }, { status: 502 });
  }

  const data = await response.json();
  const feature: PhotonFeature | undefined = data.features?.[0];
  if (!feature) {
    return NextResponse.json({ error: 'No se encontró ninguna dirección para esa ubicación' }, { status: 404 });
  }

  const [featureLon, featureLat] = feature.geometry.coordinates;
  return NextResponse.json({ label: buildLabel(feature), lat: featureLat, lon: featureLon });
}
