'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { company } from '../lib/company';
import { pagePaths, type Locale } from '../lib/i18n';

// Pantalla de error inesperado de cada idioma (la usan app/(es)/error.tsx y app/ca/error.tsx).

const es = {
  logoAlt: 'Logo Grúas Sánfer',
  heading: 'Algo se ha averiado en el camino',
  text: 'Ha ocurrido un error inesperado. Puedes intentarlo de nuevo o escribirnos directamente si el problema persiste.',
  retry: 'Intentar de nuevo',
  home: 'Volver al inicio',
  writeUs: 'Escríbenos',
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    logoAlt: 'Logotip de Grúas Sánfer',
    heading: "Alguna cosa s'ha avariat pel camí",
    text: "Hi ha hagut un error inesperat. Pots tornar-ho a provar o escriure'ns directament si el problema continua.",
    retry: 'Torna-ho a provar',
    home: "Torna a l'inici",
    writeUs: 'Escriu-nos',
  },
};

type Props = {
  locale: Locale;
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorView({ locale, error, reset }: Props) {
  const t = texts[locale];

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-20">
      <div className="text-center max-w-md">
        <Image
          src="/images/Logo.png"
          alt={t.logoAlt}
          width={80}
          height={80}
          className="mx-auto mb-6"
        />
        <p className="text-6xl font-bold text-red-600 dark:text-red-400 mb-4">Ups</p>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{t.heading}</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8">{t.text}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            type="button"
            onClick={reset}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors"
          >
            {t.retry}
          </button>
          <Link
            href={pagePaths.home[locale]}
            className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            {t.home}
          </Link>
          <a
            href={company.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
          >
            <FaWhatsapp className="h-5 w-5" /> {t.writeUs}
          </a>
        </div>
      </div>
    </div>
  );
}
