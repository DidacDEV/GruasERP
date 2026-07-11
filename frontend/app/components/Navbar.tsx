'use client';

import React from "react";
import { usePathname } from 'next/navigation';
import Link from "next/link";

const Navbar = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16 relative">

          {/* 1. LOGO (Izquierda) */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <div className="h-10 w-10 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                <span className="text-gray-700 dark:text-gray-300 text-xs font-medium">GS</span>
              </div>
            </Link>
          </div>

          {/* 2. ENLACES CENTRADOS (Desktop) */}
          <div className="hidden md:flex flex-1 justify-center space-x-8">
            <Link href="/" className={`relative text-base font-semibold text-gray-800 dark:text-gray-200 hover:text-blue-600 transition-colors ${pathname === '/' ? 'text-blue-600 dark:text-blue-400 after:content-[""] after:absolute after:-bottom-px after:left-0 after:h-0.5 after:w-full after:bg-blue-600 dark:after:bg-blue-400' : 'after:content-[""] after:absolute after:-bottom-px after:left-0 after:h-0.5 after:w-0 after:bg-transparent after:transition-width duration-300'}`}>
              Inicio
            </Link>
            <Link href="/services" className={`relative text-base font-semibold text-gray-800 dark:text-gray-200 hover:text-blue-600 transition-colors ${pathname === '/services' ? 'text-blue-600 dark:text-blue-400 after:content-[""] after:absolute after:-bottom-px after:left-0 after:h-0.5 after:w-full after:bg-blue-600 dark:after:bg-blue-400' : 'after:content-[""] after:absolute after:-bottom-px after:left-0 after:h-0.5 after:w-0 after:bg-transparent after:transition-width duration-300'}`}>
              Servicios
            </Link>
            <Link href="/about-us" className={`relative text-base font-semibold text-gray-800 dark:text-gray-200 hover:text-blue-600 transition-colors ${pathname === '/about-us' ? 'text-blue-600 dark:text-blue-400 after:content-[""] after:absolute after:-bottom-px after:left-0 after:h-0.5 after:w-full after:bg-blue-600 dark:after:bg-blue-400' : 'after:content-[""] after:absolute after:-bottom-px after:left-0 after:h-0.5 after:w-0 after:bg-transparent after:transition-width duration-300'}`}>
              Nosotros
            </Link>
            <Link href="/contact" className={`relative text-base font-semibold text-gray-800 dark:text-gray-200 hover:text-blue-600 transition-colors ${pathname === '/contact' ? 'text-blue-600 dark:text-blue-400 after:content-[""] after:absolute after:-bottom-px after:left-0 after:h-0.5 after:w-full after:bg-blue-600 dark:after:bg-blue-400' : 'after:content-[""] after:absolute after:-bottom-px after:left-0 after:h-0.5 after:w-0 after:bg-transparent after:transition-width duration-300'}`}>
              Contacto
            </Link>
          </div>

          {/* 3. BOTÓN DE CONTACTO (Derecha) */}
          <div className="hidden md:block flex-shrink-0">
            <a
              href="tel:697268822"
              className="inline-flex items-center justify-center rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
            >
              Llamar ahora
            </a>
          </div>

          {/* 4. BOTÓN MÓVIL */}
          <div className="-mr-2 flex items-center md:hidden">
            <button type="button" onClick={() => setIsMenuOpen(!isMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700">
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="absolute left-0 right-0 top-[4rem] mt-2 w-64 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg z-50">
              <div className="px-4 py-2 space-y-2">
                <Link href="/" className="block px-3 py-2 rounded-md text-base font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
                  Inicio
                </Link>
                <Link href="/services" className="block px-3 py-2 rounded-md text-base font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
                  Servicios
                </Link>
                <Link href="/about-us" className="block px-3 py-2 rounded-md text-base font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
                  Nosotros
                </Link>
                <Link href="/contact" className="block px-3 py-2 rounded-md text-base font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
                  Contacto
                </Link>
                <button className="block w-full px-3 py-2 rounded-md bg-blue-600 text-white font-medium text-sm hover:bg-blue-700">
                  Llamar ahora
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;