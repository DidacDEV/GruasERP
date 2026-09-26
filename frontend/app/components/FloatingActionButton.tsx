'use client';

import { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { company } from '../lib/company';
import type { Locale } from '../lib/i18n';

const labels: Record<Locale, string> = {
  es: 'Escríbenos por WhatsApp',
  ca: 'Escriu-nos per WhatsApp',
};

// Mismas claves que Analytics.tsx: el banner de cookies solo puede aparecer si hay GA configurado
// y el usuario todavía no ha elegido. Mientras esté visible, este botón sube para no solaparse
// con él en móvil (ambos son "fixed" en la esquina inferior).
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const CONSENT_STORAGE_KEY = 'cookie-consent';

const FloatingActionButton = ({ locale }: { locale: Locale }) => {
  const [bannerVisible, setBannerVisible] = useState(false);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setBannerVisible(window.localStorage.getItem(CONSENT_STORAGE_KEY) === null);
  }, []);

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