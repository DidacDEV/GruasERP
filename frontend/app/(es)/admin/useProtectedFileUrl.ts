'use client';

import { useEffect, useState } from 'react';

type ApiFetch = (path: string, options?: RequestInit) => Promise<Response>;

// Los documentos/fotos de un servicio ya no se sirven como archivos estáticos públicos: el
// endpoint /admin/services/uploads/{archivo} exige Basic Auth (docs/pre_launch_audit.md, punto
// 🟢 #3), y un <img>/<a> normal no puede añadir esa cabecera. Así que se piden con `apiFetch`
// (que sí la lleva, ver useAdminApi.ts) y la respuesta se convierte en un blob URL local para
// poder usarla como src/href igual que antes.
export function useProtectedFileUrl(apiFetch: ApiFetch, storedFilename: string): string | null {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    let objectUrl: string | null = null;
    let cancelled = false;

    apiFetch(`/admin/services/uploads/${storedFilename}`).then(async (res) => {
      if (!res.ok || cancelled) return;
      const blob = await res.blob();
      objectUrl = URL.createObjectURL(blob);
      if (!cancelled) setUrl(objectUrl);
    });

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [apiFetch, storedFilename]);

  return url;
}
