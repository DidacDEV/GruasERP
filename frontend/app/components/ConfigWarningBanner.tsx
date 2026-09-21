'use client';

import { useEffect, useState } from 'react';
import { API_URL } from '../lib/api';

// Detecta el fallo de configuración más probable el día del lanzamiento (ver
// docs/pre_launch_audit.md, punto 🔴 #1): si NEXT_PUBLIC_API_URL no se configuró en el hosting
// real, el build usa su valor por defecto (localhost:8000) y el formulario de contacto, las
// reseñas y la calculadora de presupuestos dejan de funcionar sin ningún error visible. Esta
// comprobación solo se dispara cuando la web NO se está viendo en localhost pero la API sí
// apunta a localhost — esa combinación solo puede significar que se olvidó la variable de entorno.
// Solo se comprueba en producción: en desarrollo, `getClientApiUrl()` (app/lib/api.ts) ya resuelve
// esta misma situación automáticamente al probar la web desde el móvil por IP local, así que
// mostrar el aviso ahí sería un falso positivo confuso sin ningún problema real detrás.
export default function ConfigWarningBanner() {
  const [misconfigured, setMisconfigured] = useState(false);

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;
    const apiIsLocalhost = /^https?:\/\/(localhost|127\.0\.0\.1)/.test(API_URL);
    const pageIsLocalhost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMisconfigured(apiIsLocalhost && !pageIsLocalhost);
  }, []);

  if (!misconfigured) return null;

  return (
    // z-40 y top-16 (justo debajo del navbar, que es h-16 y z-50): antes este aviso estaba en
    // top-0 con z-[100], por encima del navbar - lo tapaba por completo (incluido el botón del
    // menú móvil) en cualquier visita que no fuera desde "localhost". El navbar debe seguir
    // siendo siempre visible y pulsable aunque el aviso esté activo.
    <div className="fixed top-16 inset-x-0 z-40 bg-yellow-400 text-yellow-950 text-center text-sm font-medium px-4 py-2 shadow-md">
      ⚠️ Error de configuración: la web no puede conectar con el servidor (falta
      NEXT_PUBLIC_API_URL en el hosting). El formulario de contacto, las reseñas y la calculadora
      de presupuestos no van a funcionar hasta corregirlo.
    </div>
  );
}
