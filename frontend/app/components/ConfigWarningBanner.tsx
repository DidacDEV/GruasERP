'use client';

import { useEffect, useState } from 'react';
import { API_URL } from '../lib/api';

// Detecta el fallo de configuración más probable el día del lanzamiento (ver
// docs/pre_launch_audit.md, punto 🔴 #1): si NEXT_PUBLIC_API_URL no se configuró en el hosting
// real, el build usa su valor por defecto (localhost:8000) y el formulario de contacto, las
// reseñas y la calculadora de presupuestos dejan de funcionar sin ningún error visible. Esta
// comprobación solo se dispara cuando la web NO se está viendo en localhost pero la API sí
// apunta a localhost — esa combinación solo puede significar que se olvidó la variable de entorno.
export default function ConfigWarningBanner() {
  const [misconfigured, setMisconfigured] = useState(false);

  useEffect(() => {
    const apiIsLocalhost = /^https?:\/\/(localhost|127\.0\.0\.1)/.test(API_URL);
    const pageIsLocalhost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMisconfigured(apiIsLocalhost && !pageIsLocalhost);
  }, []);

  if (!misconfigured) return null;

  return (
    <div className="fixed top-0 inset-x-0 z-[100] bg-yellow-400 text-yellow-950 text-center text-sm font-medium px-4 py-2 shadow-md">
      ⚠️ Error de configuración: la web no puede conectar con el servidor (falta
      NEXT_PUBLIC_API_URL en el hosting). El formulario de contacto, las reseñas y la calculadora
      de presupuestos no van a funcionar hasta corregirlo.
    </div>
  );
}
