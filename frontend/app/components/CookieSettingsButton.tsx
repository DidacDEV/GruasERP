'use client';

import { GA_MEASUREMENT_ID, resetCookieConsent } from '../lib/cookieConsent';
import type { Locale } from '../lib/i18n';

const labels: Record<Locale, string> = {
  es: 'Configurar cookies',
  ca: 'Configura les galetes',
};

// "Configurar cookies": vuelve a mostrar el aviso para aceptar o rechazar otra vez. La guía de
// cookies de la AEPD pide que retirar el consentimiento sea tan fácil como darlo. Está en el pie y
// en el apartado de cookies de la política de privacidad. Sin Google Analytics configurado no hay
// aviso ni ninguna elección guardada, así que no se muestra.
export default function CookieSettingsButton({ locale, className = '' }: { locale: Locale; className?: string }) {
  if (!GA_MEASUREMENT_ID) return null;

  return (
    <button type="button" onClick={resetCookieConsent} className={className}>
      {labels[locale]}
    </button>
  );
}
