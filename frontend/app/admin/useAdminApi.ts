'use client';

import { useCallback } from 'react';
import { API_URL } from '../lib/api';

// Envuelve fetch con la cabecera Authorization y el manejo común de "sesión caducada" (401),
// para no repetir esa lógica en cada sección de /admin.
export function useAdminApi(authHeader: string, onUnauthorized: () => void) {
  return useCallback(
    async (path: string, options: RequestInit = {}) => {
      const res = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: { Authorization: authHeader, ...(options.headers ?? {}) },
      });
      if (res.status === 401) {
        onUnauthorized();
        throw new Error('unauthorized');
      }
      return res;
    },
    [authHeader, onUnauthorized]
  );
}
