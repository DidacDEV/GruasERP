'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FaMapMarkedAlt } from 'react-icons/fa';
import { useCookieConsent } from '../lib/cookieConsent';
import { pagePaths, type Locale } from '../lib/i18n';

type GoogleMapEmbedProps = {
  locale: Locale;
  // Dirección o lugar que Google geocodificará para centrar el mapa.
  query?: string;
  // Nivel de zoom (0 = mundo entero, 15 = calle).
  zoom?: number;
  // Título accesible del iframe (lectores de pantalla).
  title?: string;
  // Clases para controlar el tamaño desde donde se usa.
  className?: string;
};

// Linyola por defecto (comarca del Pla d'Urgell, Lleida).
// Usamos el nombre del lugar en vez de coordenadas: Google coloca el pin exacto.
const DEFAULT_QUERY = "Linyola, Lleida, Spain";
const DEFAULT_TITLE = "Mapa de Linyola — Grúas Sánfer";
const DEFAULT_ZOOM = 13;

const es = {
  place: 'Linyola (Lleida)',
  note: 'El mapa lo muestra Google Maps, que puede instalar sus propias cookies.',
  show: 'Ver el mapa',
  moreInfo: 'Más información',
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    place: 'Linyola (Lleida)',
    note: 'El mapa el mostra Google Maps, que pot instal·lar les seves pròpies galetes.',
    show: 'Mostra el mapa',
    moreInfo: 'Més informació',
  },
};

// Embed público de Google Maps sin API key, sin dependencias y sin coste.
// output=embed es obligatorio para que Google permita incrustar el iframe.
// Google instala sus cookies al mostrar el mapa, así que solo se carga con permiso (LSSI-CE, art.
// 22.2): si se aceptaron las cookies en el aviso (Analytics.tsx), o si se pulsa "Ver el mapa", que
// vale solo para esta vez y no activa Google Analytics. Mientras tanto se ve un recuadro del mismo
// tamaño con ese botón.
export default function GoogleMapEmbed({
  locale,
  query = DEFAULT_QUERY,
  zoom = DEFAULT_ZOOM,
  title = DEFAULT_TITLE,
  className = "",
}: GoogleMapEmbedProps) {
  const consent = useCookieConsent();
  const [showThisTime, setShowThisTime] = useState(false);
  const t = texts[locale];

  if (consent === 'granted' || showThisTime) {
    const src = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&output=embed`;
    return (
      <iframe
        title={title}
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className={className}
      />
    );
  }

  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 bg-gray-100 dark:bg-gray-800 px-6 text-center ${className}`}
    >
      <FaMapMarkedAlt className="h-9 w-9 text-red-600 dark:text-red-400" />
      <p className="font-semibold text-gray-900 dark:text-white">{t.place}</p>
      <p className="max-w-sm text-sm text-gray-600 dark:text-gray-300">
        {t.note}{' '}
        <Link href={`${pagePaths.privacy[locale]}#cookies`} className="underline hover:text-red-600 dark:hover:text-red-400">
          {t.moreInfo}
        </Link>
      </p>
      <button
        type="button"
        onClick={() => setShowThisTime(true)}
        className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors"
      >
        {t.show}
      </button>
    </div>
  );
}
