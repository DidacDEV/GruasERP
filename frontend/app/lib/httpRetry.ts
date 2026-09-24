// Ayudante compartido por los servicios de mapas gratuitos (Photon, Nominatim, OSRM): sin API key
// ni SLA, fallan de forma transitoria de vez en cuando (lentitud, límite de peticiones). Un
// timeout por intento más un reintento evita que eso se note como "el autocompletado no funciona"
// cuando en realidad solo ha sido un fallo puntual.
const REQUEST_TIMEOUT_MS = 5000;

// Los tres servicios piden que cada aplicación se identifique con su propio User-Agent. Sin él,
// Node envía uno genérico que comparten miles de aplicaciones, y Photon lo limita a ratos con
// errores 503: por eso fallaba el botón "Mi ubicación" en producción (2026-09-24).
const USER_AGENT = 'GruasSanferWeb/1.0 (gruassanfer@gmail.com)';

export async function fetchWithRetry(url: string, attempts = 2): Promise<Response> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const response = await fetch(url, {
        headers: { 'User-Agent': USER_AGENT },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      if (response.ok) return response;
      lastError = new Error(`Respuesta ${response.status} de ${url}`);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error(`No se pudo contactar con ${url}`);
}
