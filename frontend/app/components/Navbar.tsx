'use client';

import React from "react";
import { usePathname } from 'next/navigation';
import Link from "next/link";
import Image from 'next/image';
import { company } from "../lib/company";

const Navbar = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navLink = (href: string, label: string, isActive: boolean) => {
    const base = "relative text-lg font-semibold text-gray-800 dark:text-gray-200 hover:text-red-600 transition-colors";
    const active = isActive
      ? "text-red-600 dark:text-red-400 after:content-[''] after:absolute after:-bottom-px after:left-0 after:h-0.5 after:w-full after:bg-red-600 dark:after:bg-red-400"
      : "after:content-[''] after:absolute after:-bottom-px after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-red-600 dark:after:bg-red-400 after:transition-all after:duration-300";
    return (
      <Link
        href={href}
        className={`${base} ${active}`}
      >
        {label}
      </Link>
    );
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16 relative">
          {/* LOGO */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <Image src="/images/Logo.png" alt="Logo Grúas Sánfer" width={40} height={40} className="h-13 w-13" />
            </Link>
          </div>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex flex-1 justify-center space-x-8">
            {navLink("/", "Inicio", pathname === "/")}
            {/* startsWith: "Servicios" también queda marcado en la página de cada servicio. */}
            {navLink("/servicios", "Servicios", pathname.startsWith("/servicios"))}
            {navLink("/presupuestos", "Presupuestos", pathname === "/presupuestos")}
            {navLink("/sobre-nosotros", "Nosotros", pathname === "/sobre-nosotros")}
            {navLink("/contacto", "Contacto", pathname === "/contacto")}
          </div>

          {/* CONTACT BUTTON (Desktop) */}
          <div className="hidden md:block flex-shrink-0">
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
              aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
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
                <Link href="/" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-lg font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
                  Inicio
                </Link>
                <Link href="/servicios" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-lg font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
                  Servicios
                </Link>
                <Link href="/presupuestos" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-lg font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
                  Presupuestos
                </Link>
                <Link href="/sobre-nosotros" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-lg font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
                  Nosotros
                </Link>
                <Link href="/contacto" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-lg font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
                  Contacto
                </Link>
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