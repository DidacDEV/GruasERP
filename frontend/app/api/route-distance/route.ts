import { NextRequest, NextResponse } from "next/server";

// Servicios públicos gratuitos de OpenStreetMap, sin API key (mismo enfoque que GoogleMapEmbed).
const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";
const OSRM_URL = "https://router.project-osrm.org/route/v1/driving";

// Nominatim exige un User-Agent identificable para permitir el uso de su API pública.
const USER_AGENT = "GruasSanferWeb/1.0 (gruassanfer@gmail.com)";

// España peninsular + Baleares: sesgo suave (prioriza, no descarta) para cuando el usuario escribe
// una dirección sin pasar por el autocompletado (que ya geocodifica con Photon, ver
// app/api/address-suggestions/route.ts). Este solo se usa como último recurso en el envío del
// formulario, no en cada pulsación de tecla, así que Nominatim sigue siendo apropiado aquí.
const SPAIN_VIEWBOX = "-9.5,43.8,4.5,35.9";

type GeocodedAddress = {
  lat: number;
  lon: number;
  label: string;
};

// El cliente puede mandar ya lat/lon (dirección elegida en el autocompletado) o solo texto
// (el usuario escribió sin seleccionar ninguna sugerencia).
type AddressInput = {
  label: string;
  lat?: number;
  lon?: number;
};

async function geocode(address: string): Promise<GeocodedAddress | null> {
  const url =
    `${NOMINATIM_URL}?format=json&limit=1&q=${encodeURIComponent(address)}` +
    `&viewbox=${SPAIN_VIEWBOX}&bounded=0`;
  const response = await fetch(url, { headers: { "User-Agent": USER_AGENT } });

  if (!response.ok) {
    return null;
  }

  const results = await response.json();
  const match = results[0];
  if (!match) {
    return null;
  }

  return { lat: parseFloat(match.lat), lon: parseFloat(match.lon), label: match.display_name };
}

async function resolvePoint(input: AddressInput | undefined): Promise<GeocodedAddress | null> {
  if (!input?.label?.trim()) {
    return null;
  }
  if (typeof input.lat === "number" && typeof input.lon === "number") {
    return { lat: input.lat, lon: input.lon, label: input.label };
  }
  return geocode(input.label);
}

export async function POST(request: NextRequest) {
  const { origin, destination } = (await request.json()) as {
    origin?: AddressInput;
    destination?: AddressInput;
  };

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

  const routeUrl = `${OSRM_URL}/${originPoint.lon},${originPoint.lat};${destinationPoint.lon},${destinationPoint.lat}?overview=false`;
  const routeResponse = await fetch(routeUrl);

  if (!routeResponse.ok) {
    return NextResponse.json(
      { error: "No se pudo calcular la ruta entre esas direcciones." },
      { status: 502 }
    );
  }

  const routeData = await routeResponse.json();
  const distanceMeters = routeData?.routes?.[0]?.distance;

  if (typeof distanceMeters !== "number") {
    return NextResponse.json(
      { error: "No se pudo calcular la ruta entre esas direcciones." },
      { status: 502 }
    );
  }

  return NextResponse.json({
    distanceKm: Math.round((distanceMeters / 1000) * 10) / 10,
    originLabel: originPoint.label,
    destinationLabel: destinationPoint.label,
  });
}
