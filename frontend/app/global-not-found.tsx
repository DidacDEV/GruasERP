import "./globals.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { fontClassNames } from "./components/SiteShell";
import { company } from "./lib/company";
import { pagePaths } from "./lib/i18n";

// Página 404 de toda la web, para cualquier dirección que no existe (activada con
// experimental.globalNotFound en next.config.ts). Hace falta porque cada idioma tiene su propio
// layout raíz: sin ella, Next.js enseñaría su 404 genérica, en inglés y sin estilos. Como aquí no se
// sabe en qué idioma estaba el visitante, la página es bilingüe. Next.js le añade "noindex" solo.
export const metadata: Metadata = {
  title: `Página no encontrada · Pàgina no trobada | ${company.name}`,
};

export default function GlobalNotFound() {
  return (
    <html lang="es" className={`${fontClassNames} h-full antialiased`}>
      <body className="min-h-full flex items-center justify-center px-4 py-20">
        <div className="text-center max-w-md">
          <Image src="/images/Logo.png" alt="Logo Grúas Sánfer" width={80} height={80} className="mx-auto mb-6" />
          <p className="text-6xl font-bold text-red-600 mb-4">404</p>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Esta página se ha averiado en el camino</h1>
          <p className="text-gray-600 mb-2">
            No hemos encontrado lo que buscabas. Puede que el enlace esté mal escrito o que la página ya
            no exista.
          </p>
          <div lang="ca">
            <p className="text-xl font-semibold text-gray-900 mt-6 mb-2">Aquesta pàgina s&apos;ha avariat pel camí</p>
            <p className="text-gray-600 mb-8">
              No hem trobat el que buscaves. Potser l&apos;enllaç està mal escrit o la pàgina ja no existeix.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href={pagePaths.home.es}
              className="px-5 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors"
            >
              Volver al inicio
            </Link>
            <Link
              href={pagePaths.home.ca}
              lang="ca"
              className="px-5 py-3 border border-red-600 text-red-600 hover:bg-red-50 font-medium rounded-lg transition-colors"
            >
              Torna a l&apos;inici
            </Link>
            <a
              href={company.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
            >
              <FaWhatsapp className="h-5 w-5" /> WhatsApp
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
