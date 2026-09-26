'use client';

import { FaWhatsapp } from 'react-icons/fa';
import { company } from '../lib/company';
import { GA_MEASUREMENT_ID, useCookieConsent } from '../lib/cookieConsent';
import type { Locale } from '../lib/i18n';

const labels: Record<Locale, string> = {
  es: 'Escríbenos por WhatsApp',
  ca: 'Escriu-nos per WhatsApp',
};

const FloatingActionButton = ({ locale }: { locale: Locale }) => {
  // El aviso de cookies (Analytics.tsx) sale si hay Google Analytics configurado y el visitante
  // todavía no ha elegido. Mientras está visible, este botón sube para no solaparse con él en el
  // móvil (los dos son "fixed" en la esquina inferior), y baja en cuanto se elige.
  const consent = useCookieConsent();
  const bannerVisible = Boolean(GA_MEASUREMENT_ID) && consent === null;

  return (
    <a
      href={company.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed right-4 z-50 flex items-center justify-center w-12 h-12 bg-red-600 text-white rounded-full shadow-lg hover:bg-red-700 transition-all duration-200 transform hover:scale-105 ${
        bannerVisible ? 'bottom-28 sm:bottom-20' : 'bottom-4'
      }`}
      aria-label={labels[locale]}
    >
      <FaWhatsapp className="h-6 w-6" />
    </a>
  );
};

export default FloatingActionButton;
