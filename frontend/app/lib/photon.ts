import { company } from './company';
import { fetchWithRetry } from './httpRetry';

// Photon (Komoot), gratuito y sin API key: geocodificador basado en los mismos datos de
// OpenStreetMap que Nominatim, pero diseñado para autocompletado "mientras escribes" (Nominatim
// no lo está: su política de uso prohíbe explícitamente enviar una consulta por cada pulsación de
// tecla). Compartido entre /api/address-suggestions (búsqueda), /api/route-distance (texto libre de
// la calculadora) y /api/reverse-geocode (mi ubicación).
export const PHOTON_URL = 'https://photon.komoot.io/api/';
// Sin barra final, tal como la documenta Photon.
export const PHOTON_REVERSE_URL = 'https://photon.komoot.io/reverse';

// Las búsquedas priorizan lo cercano a la sede (company.baseLocation). Es un sesgo suave (prioriza,
// no descarta): la empresa también hace traslados a cualquier punto de España o internacionales,
// así que una dirección lejana debe poder seguir encontrándose si el usuario la escribe entera.
const BIAS_ZOOM = 12;

export type PhotonProperties = {
  name?: string;
  street?: string;
  housenumber?: string;
  city?: string;
  county?: string;
  state?: string;
};

export type PhotonFeature = {
  properties: PhotonProperties;
  geometry: { coordinates: [lon: number, lat: number] };
};

// Lanza si Photon falla del todo (caído, con timeout, o limitando peticiones) en vez de devolver
// una lista vacía en silencio — así el llamador puede distinguir "sin resultados" de "no se pudo
// buscar" y reintentar con Nominatim como reserva (/api/address-suggestions, /api/route-distance).
export async function searchPhoton(query: string): Promise<PhotonFeature[]> {
  const { lat, lon } = company.baseLocation;
  const url = `${PHOTON_URL}?limit=8&q=${encodeURIComponent(query)}&lat=${lat}&lon=${lon}&zoom=${BIAS_ZOOM}`;
  const response = await fetchWithRetry(url);
  const data = await response.json();
  return data.features ?? [];
}

// Construye una etiqueta corta y reconocible ("Carrer Major 5, Linyola"). A diferencia de
// Nominatim, Photon ya separa calle/número/población en campos propios en vez de un único
// display_name, así que no hace falta adivinar si el nombre de un negocio se coló en el texto.
export function buildLabel({ properties }: PhotonFeature): string {
  const locality = properties.city ?? properties.county;

  if (properties.street) {
    const streetLine = properties.housenumber ? `${properties.street} ${properties.housenumber}` : properties.street;
    return locality ? `${streetLine}, ${locality}` : streetLine;
  }

  // No es una calle (una población, un punto de interés...): mostramos el nombre tal cual,
  // igual que permitía el buscador anterior para direcciones aproximadas.
  if (properties.name) {
    return locality && locality !== properties.name ? `${properties.name}, ${locality}` : properties.name;
  }

  return locality ?? properties.state ?? '';
}
