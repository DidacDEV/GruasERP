// Ayudante compartido por los proveedores de geocodificación gratuitos (Photon, Nominatim): sin
// API key ni SLA, fallan de forma transitoria de vez en cuando (lentitud, límite de peticiones).
// Un timeout por intento más un reintento evita que eso se note como "el autocompletado no
// funciona" cuando en realidad solo ha sido un fallo puntual.
const REQUEST_TIMEOUT_MS = 5000;

export async function fetchWithRetry(url: string, init: RequestInit = {}, attempts = 2): Promise<Response> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const response = await fetch(url, { ...init, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
      if (response.ok) return response;
      lastError = new Error(`Respuesta ${response.status} de ${url}`);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error(`No se pudo contactar con ${url}`);
}
