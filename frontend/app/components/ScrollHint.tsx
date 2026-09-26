'use client';

import { useEffect, useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import type { Locale } from '../lib/i18n';

const texts: Record<Locale, string> = {
  es: "Desliza para descubrir más",
  ca: "Llisca per descobrir-ne més",
};

// Pista visual para recordar que se puede seguir bajando. No aparece de golpe
// al cargar la página (molestaría): espera unos segundos sin scroll y, en
// cuanto el usuario desliza, desaparece para siempre.
export default function ScrollHint({ locale }: { locale: Locale }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.scrollY > 10) return;

    const timer = setTimeout(() => setVisible(true), 2500);

    const handleScroll = () => {
      clearTimeout(timer);
      setVisible(false);
      window.removeEventListener('scroll', handleScroll);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-1.5 text-white/80 transition-opacity duration-700 pointer-events-none ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <span className="text-xs font-medium tracking-wide uppercase drop-shadow-sm">
        {texts[locale]}
      </span>
      <FaChevronDown className="h-4 w-4 animate-bounce drop-shadow-sm" />
    </div>
  );
}
