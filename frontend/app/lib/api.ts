// URL base del backend FastAPI. En desarrollo apunta al puerto local por defecto;
// en producción se define con la variable de entorno NEXT_PUBLIC_API_URL.
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
