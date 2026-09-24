import { NextRequest, NextResponse } from "next/server";
import { fetchWithRetry } from "../../lib/httpRetry";
import { geocodeOne, GeoSuggestion } from "../../lib/nominatim";
import { buildLabel, PhotonFeature, searchPhoton } from "../../lib/photon";

// Servicio público gratuito de OSRM, sin API key (mismo enfoque que GoogleMapEmbed).
const OSRM_URL = "https://router.project-osrm.org/route/v1/driving";

// El cliente puede mandar ya lat/lon (dirección elegida en el autocompletado) o solo texto
// (el usuario escribió sin seleccionar ninguna sugerencia).
type AddressInput = {
  label: string;
  lat?: number;
  lon?: number;
};

// Texto libre: se busca con Photon, el mismo proveedor que el autocompletado, y Nominatim queda de
// reserva. Antes era al revés, pero desde Render Nominatim responde casi siempre 429: las IPs de
// salida de Render son compartidas con otros clientes, que agotan su cupo gratuito (ver
// docs/CHANGELOG.md, 2026-09-24).
async function geocodeText(text: string): Promise<GeoSuggestion | null> {
  const features = await searchPhoton(text).catch((): PhotonFeature[] => []);
  const firstMatch = features[0];
  if (firstMatch) {
    const [lon, lat] = firstMatch.geometry.coordinates;
    return { lat, lon, label: buildLabel(firstMatch) || text };
  }
  return geocodeOne(text);
}

async function resolvePoint(input: AddressInput | undefined): Promise<GeoSuggestion | null> {
  if (!input?.label?.trim()) {
    return null;
  }
  if (typeof input.lat === "number" && typeof input.lon === "number") {
    return { lat: input.lat, lon: input.lon, label: input.label };
  }
  return geocodeText(input.label);
}

const ROUTE_ERROR = "No se pudo calcular la ruta entre esas direcciones.";

export async function POST(request: NextRequest) {
  let body: { origin?: AddressInput; destination?: AddressInput };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Petición no válida." }, { status: 400 });
  }
  const { origin, destination } = body;

  if (!origin?.label?.trim() || !destination?.label?.trim()) {
    return NextResponse.json(
      { error: "Indica la dirección de recogida y la de entrega." },
      { status: 400 }
    );
  }

  // Secuencial (no en paralelo): con texto libre puede tocar recurrir a Nominatim, que admite como
  // máximo una petición por segundo.
  const originPoint = await resolvePoint(origin);
  const destinationPoint = await resolvePoint(destination);

  if (!originPoint) {
    return NextResponse.json(
      { error: "No se encontró la dirección de recogida. Prueba a ser más específico." },
      { status: 404 }
    );
  }
  if (!destinationPoint) {
    return NextResponse.json(
      { error: "No se encontró la dirección de entrega. Prueba a ser más específico." },
      { status: 404 }
    );
  }

  // Mismo timeout + reintento que el resto de servicios gratuitos sin SLA (lib/httpRetry.ts): sin
  // él, un OSRM lento dejaba la calculadora "Calculando..." indefinidamente, y un fallo de red
  // acababa en un error 500 genérico en vez de este mensaje.
  const routeUrl = `${OSRM_URL}/${originPoint.lon},${originPoint.lat};${destinationPoint.lon},${destinationPoint.lat}?overview=false`;
  let routeData: { routes?: { distance?: number }[] };
  try {
    const routeResponse = await fetchWithRetry(routeUrl);
    routeData = await routeResponse.json();
  } catch {
    return NextResponse.json({ error: ROUTE_ERROR }, { status: 502 });
  }

  const distanceMeters = routeData?.routes?.[0]?.distance;

  if (typeof distanceMeters !== "number") {
    return NextResponse.json({ error: ROUTE_ERROR }, { status: 502 });
  }

  return NextResponse.json({
    distanceKm: Math.round((distanceMeters / 1000) * 10) / 10,
    originLabel: originPoint.label,
    destinationLabel: destinationPoint.label,
  });
}
