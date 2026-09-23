'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';

// Vacío por defecto: sin ID configurado, este componente no muestra nada ni carga ningún
// script. Se activa poniendo NEXT_PUBLIC_GA_MEASUREMENT_ID en .env.local (ver .env.example).
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const CONSENT_STORAGE_KEY = 'cookie-consent';

type Consent = 'granted' | 'denied' | null;

// Google Analytics usa cookies, así que no se carga hasta que el usuario da su consentimiento
// explícito (RGPD/LSSI) mediante este aviso. La elección se recuerda en localStorage.
export default function Analytics() {
  const [consent, setConsent] = useState<Consent>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // localStorage no existe en el servidor, así que la elección guardada solo puede leerse
    // después de montar en el cliente (mismo patrón que ya usa ContactForm.tsx).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConsent(window.localStorage.getItem(CONSENT_STORAGE_KEY) as Consent);
    setHydrated(true);
  }, []);

  if (!GA_MEASUREMENT_ID) return null;

  const handleChoice = (choice: 'granted' | 'denied') => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    setConsent(choice);
  };

  return (
    <>
      {consent === 'granted' && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}');
            `}
          </Script>
        </>
      )}

      {hydrated && consent === null && (
        <div className="fixed bottom-0 inset-x-0 z-[60] bg-gray-900 text-gray-100 px-4 py-4 sm:px-6 shadow-[0_-2px_10px_rgba(0,0,0,0.15)]">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center gap-4 justify-between">
            <p className="text-sm text-gray-300">
              Usamos cookies de análisis para entender cómo se usa la web. Puedes aceptarlas o
              rechazarlas — más info en la{' '}
              <Link href="/politica-de-privacidad#cookies" className="underline hover:text-white">
                política de privacidad
              </Link>
              .
            </p>
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleChoice('denied')}
                className="px-4 py-2 text-sm rounded-md border border-gray-600 hover:bg-gray-800 transition-colors"
              >
                Rechazar
              </button>
              <button
                type="button"
                onClick={() => handleChoice('granted')}
                className="px-4 py-2 text-sm rounded-md bg-red-600 hover:bg-red-700 font-medium transition-colors"
              >
                Aceptar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
