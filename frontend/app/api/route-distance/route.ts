import { NextRequest, NextResponse } from "next/server";
import { fetchWithRetry } from "../../lib/httpRetry";
import { geocodeOne, GeoSuggestion } from "../../lib/nominatim";

// Servicio público gratuito de OSRM, sin API key (mismo enfoque que GoogleMapEmbed).
const OSRM_URL = "https://router.project-osrm.org/route/v1/driving";

// El cliente puede mandar ya lat/lon (dirección elegida en el autocompletado) o solo texto
// (el usuario escribió sin seleccionar ninguna sugerencia). Geocodificar el texto libre usa
// Nominatim (lib/nominatim.ts) — solo se llama una vez por envío de formulario, no por tecla, así
// que no incumple su política de uso (esa la respeta el autocompletado con Photon, ver
// app/api/address-suggestions/route.ts).
type AddressInput = {
  label: string;
  lat?: number;
  lon?: number;
};

async function resolvePoint(input: AddressInput | undefined): Promise<GeoSuggestion | null> {
  if (!input?.label?.trim()) {
    return null;
  }
  if (typeof input.lat === "number" && typeof input.lon === "number") {
    return { lat: input.lat, lon: input.lon, label: input.label };
  }
  return geocodeOne(input.label);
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

  // Secuencial (no en paralelo) para respetar el límite de uso de Nominatim
  // cuando toca geocodificar texto libre.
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
