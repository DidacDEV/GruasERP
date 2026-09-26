'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { pagePaths, type Locale } from '../lib/i18n';
import {
  GA_MEASUREMENT_ID,
  deleteAnalyticsCookies,
  setCookieConsent,
  useCookieConsent,
} from '../lib/cookieConsent';

const es = {
  notice:
    'Usamos cookies de Google para saber cómo se usa la web (Google Analytics) y para mostrar el mapa (Google Maps). Puedes aceptarlas o rechazarlas — más info en la',
  privacyLink: 'política de privacidad',
  reject: 'Rechazar',
  accept: 'Aceptar',
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    notice:
      "Fem servir galetes de Google per saber com s'utilitza el web (Google Analytics) i per mostrar el mapa (Google Maps). Les pots acceptar o rebutjar — més informació a la",
    privacyLink: 'política de privacitat',
    reject: 'Rebutja',
    accept: 'Accepta',
  },
};

// Google Analytics usa cookies, así que no se carga hasta que el visitante da su consentimiento
// explícito (RGPD/LSSI) en este aviso, que también vale para el mapa de Google Maps
// (GoogleMapEmbed.tsx). La elección se guarda con lib/cookieConsent.ts y se puede cambiar con
// "Configurar cookies" (CookieSettingsButton.tsx), que vuelve a mostrar este aviso.
// Sin NEXT_PUBLIC_GA_MEASUREMENT_ID no se muestra nada ni se carga ningún script.
export default function Analytics({ locale }: { locale: Locale }) {
  const t = texts[locale];
  const consent = useCookieConsent();

  // Sin permiso, Google Analytics deja de enviar datos al momento, también si ya estaba cargado y
  // se pulsa "Configurar cookies" (ga-disable-<ID> es la forma que da Google de pararlo). Si se
  // rechazan, además se borran sus cookies.
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    (window as unknown as Record<string, boolean>)[`ga-disable-${GA_MEASUREMENT_ID}`] = consent !== 'granted';
    if (consent === 'denied') deleteAnalyticsCookies();
  }, [consent]);

  if (!GA_MEASUREMENT_ID) return null;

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

      {consent === null && (
        <div className="fixed bottom-0 inset-x-0 z-[60] bg-gray-900 text-gray-100 px-4 py-4 sm:px-6 shadow-[0_-2px_10px_rgba(0,0,0,0.15)]">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center gap-4 justify-between">
            <p className="text-sm text-gray-300">
              {t.notice}{' '}
              <Link href={`${pagePaths.privacy[locale]}#cookies`} className="underline hover:text-white">
                {t.privacyLink}
              </Link>
              .
            </p>
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setCookieConsent('denied')}
                className="px-4 py-2 text-sm rounded-md border border-gray-600 hover:bg-gray-800 transition-colors"
              >
                {t.reject}
              </button>
              <button
                type="button"
                onClick={() => setCookieConsent('granted')}
                className="px-4 py-2 text-sm rounded-md bg-red-600 hover:bg-red-700 font-medium transition-colors"
              >
                {t.accept}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
