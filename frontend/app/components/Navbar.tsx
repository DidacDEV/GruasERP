'use client';

import React from "react";
import { usePathname } from 'next/navigation';
import Link from "next/link";
import Image from 'next/image';
import { company } from "../lib/company";
import { pagePaths, translatePath, type Locale } from "../lib/i18n";

// Textos en los dos idiomas. Tipar el catalán como `typeof es` hace que TypeScript avise si le falta
// o le sobra algún texto respecto al castellano (mismo patrón en todos los componentes).
const es = {
  home: "Inicio",
  services: "Servicios",
  budget: "Presupuestos",
  about: "Nosotros",
  contact: "Contacto",
  openMenu: "Abrir menú",
  closeMenu: "Cerrar menú",
  logoAlt: "Logo Grúas Sánfer",
  language: "Idioma",
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    home: "Inici",
    services: "Serveis",
    budget: "Pressupostos",
    about: "Qui som",
    contact: "Contacte",
    openMenu: "Obre el menú",
    closeMenu: "Tanca el menú",
    logoAlt: "Logotip de Grúas Sánfer",
    language: "Idioma",
  },
};

const languageNames: Record<Locale, string> = { es: "Castellano", ca: "Català" };

// "ES | CA": el idioma actual resaltado y el otro como enlace a la misma página traducida
// (translatePath en lib/i18n.ts).
function LanguageSwitcher({ locale, pathname, onNavigate }: { locale: Locale; pathname: string; onNavigate?: () => void }) {
  return (
    <div className="flex items-center gap-1.5 text-sm font-semibold" aria-label={texts[locale].language}>
      {(["es", "ca"] as const).map((each, index) => (
        <React.Fragment key={each}>
          {index > 0 && <span aria-hidden="true" className="text-gray-300 dark:text-gray-600">|</span>}
          {each === locale ? (
            <span aria-current="true" className="text-red-600 dark:text-red-400">
              {each.toUpperCase()}
            </span>
          ) : (
            <Link
              href={translatePath(pathname, each)}
              hrefLang={each}
              lang={each}
              aria-label={languageNames[each]}
              title={languageNames[each]}
              onClick={onNavigate}
              className="text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
            >
              {each.toUpperCase()}
            </Link>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

const Navbar = ({ locale }: { locale: Locale }) => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const t = texts[locale];
  // El panel /admin solo existe en castellano: ahí no se ofrece cambiar de idioma.
  const showLanguageSwitcher = !pathname.startsWith("/admin");

  const links = [
    { href: pagePaths.home[locale], label: t.home, isActive: pathname === pagePaths.home[locale] },
    // startsWith: "Servicios" también queda marcado en la página de cada servicio.
    { href: pagePaths.services[locale], label: t.services, isActive: pathname.startsWith(pagePaths.services[locale]) },
    { href: pagePaths.budget[locale], label: t.budget, isActive: pathname === pagePaths.budget[locale] },
    { href: pagePaths.about[locale], label: t.about, isActive: pathname === pagePaths.about[locale] },
    { href: pagePaths.contact[locale], label: t.contact, isActive: pathname === pagePaths.contact[locale] },
  ];

  const navLinkClass = (isActive: boolean) => {
    // Entre 768 y 1023 px (tablet) la letra es algo más pequeña para que quepan los 5 enlaces, el
    // botón ES | CA y el de WhatsApp en una sola línea; whitespace-nowrap evita que "Qui som" se parta.
    const base = "relative whitespace-nowrap text-base lg:text-lg font-semibold text-gray-800 dark:text-gray-200 hover:text-red-600 transition-colors";
    const active = isActive
      ? "text-red-600 dark:text-red-400 after:content-[''] after:absolute after:-bottom-px after:left-0 after:h-0.5 after:w-full after:bg-red-600 dark:after:bg-red-400"
      : "after:content-[''] after:absolute after:-bottom-px after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-red-600 dark:after:bg-red-400 after:transition-all after:duration-300";
    return `${base} ${active}`;
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16 relative">
          {/* LOGO */}
          <div className="flex-shrink-0">
            <Link href={pagePaths.home[locale]} className="flex items-center">
              <Image src="/images/Logo.png" alt={t.logoAlt} width={40} height={40} className="h-13 w-13" />
            </Link>
          </div>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex flex-1 justify-center mx-4 space-x-4 lg:space-x-8">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={navLinkClass(link.isActive)}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* IDIOMA Y WHATSAPP (escritorio) */}
          <div className="hidden md:flex items-center gap-3 lg:gap-5 flex-shrink-0">
            {showLanguageSwitcher && <LanguageSwitcher locale={locale} pathname={pathname} />}
            <a
              href={company.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors"
            >
              WhatsApp
            </a>
          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="-mr-2 flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? t.closeMenu : t.openMenu}
              aria-expanded={isMenuOpen}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              {isMenuOpen ? (
                <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="absolute left-0 right-0 top-[4rem] mt-2 w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg z-50">
              <div className="px-4 py-3 space-y-1">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-3 py-2 rounded-md text-lg font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    {link.label}
                  </Link>
                ))}
                {showLanguageSwitcher && (
                  <div className="px-3 py-2">
                    <LanguageSwitcher locale={locale} pathname={pathname} onNavigate={() => setIsMenuOpen(false)} />
                  </div>
                )}
                <a
                  href={company.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center px-3 py-2 rounded-md bg-red-600 text-white font-medium text-sm hover:bg-red-700"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
