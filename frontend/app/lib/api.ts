// URL base del backend FastAPI. En desarrollo apunta al puerto local por defecto;
// en producción se define con la variable de entorno NEXT_PUBLIC_API_URL.
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

// Misma URL, pero pensada para peticiones hechas desde el navegador (formularios públicos,
// panel /admin). Sin NEXT_PUBLIC_API_URL configurado, asumir siempre "localhost" rompe el móvil:
// un teléfono conectado a la web por la IP local del ordenador (ej. http://192.168.1.38:3000,
// ver next.config.ts) interpretaría "localhost" como el propio teléfono, no como el ordenador que
// sirve el backend. En desarrollo, se usa en su lugar el mismo host desde el que se cargó la
// página — funciona igual entrando por "localhost" en el ordenador o por la IP local desde el
// móvil, sin tener que configurar nada. En producción se mantiene el valor de API_URL tal cual,
// para que ConfigWarningBanner siga detectando si se olvidó definir NEXT_PUBLIC_API_URL de verdad.
export function getClientApiUrl(): string {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  if (process.env.NODE_ENV !== "production" && typeof window !== "undefined") {
    return `${window.location.protocol}//${window.location.hostname}:8000`;
  }
  return API_URL;
}
