'use client';

import { useCallback } from 'react';
import { getClientApiUrl } from '../../lib/api';

// Envuelve fetch con la cabecera Authorization y el manejo común de "sesión caducada" (401),
// para no repetir esa lógica en cada sección de /admin.
export function useAdminApi(authHeader: string, onUnauthorized: () => void) {
  return useCallback(
    async (path: string, options: RequestInit = {}) => {
      let res: Response;
      try {
        res = await fetch(`${getClientApiUrl()}${path}`, {
          ...options,
          headers: { Authorization: authHeader, ...(options.headers ?? {}) },
        });
      } catch {
        // Fallo de red (backend caído, sin conexión...): se trata como una respuesta fallida en
        // vez de dejar que la excepción se propague sin capturar. Antes esto tumbaba la pantalla
        // con el overlay de error de Next.js en cada guardado onBlur del panel — un fallo de red
        // puntual no debería verse como un fallo de la aplicación.
        // Response.error() y no `new Response(null, { status: 0 })`: el constructor solo acepta
        // estados 200-599 y con 0 lanzaba un RangeError, es decir, volvía a lanzar la excepción
        // que se quería evitar.
        return Response.error();
      }
      if (res.status === 401) {
        onUnauthorized();
        throw new Error('unauthorized');
      }
      return res;
    },
    [authHeader, onUnauthorized]
  );
}
