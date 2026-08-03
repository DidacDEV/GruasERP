import type { Metadata } from "next";
import { Suspense } from "react";
import { FaWhatsapp } from "react-icons/fa";
import ContactForm from "./ContactForm";
import GoogleMapEmbed from "../components/GoogleMapEmbed";
import { company } from "../lib/company";

export const metadata: Metadata = {
  title: "Contacto - Grúas Sánfer",
  description: "Contáctanos por WhatsApp para auxilio en carretera o transporte de vehículos. Disponibles 24/365 en Linyola (Lleida).",
  keywords: "contacto, teléfono de grúa, whatsapp grúa, solicitud de servicio, auxilio en carretera",
};

export default function Contact() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Same layout structure as Home but with contact content */}
      <div className="py-20 sm:py-24 lg:py-28">
        <div className="content-constrained">
          <h1 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Contáctanos
          </h1>

          <div className="grid gap-8 md:grid-cols-2 md:items-start">
            {/* Contact Form */}
            <Suspense fallback={<div className="py-8">Cargando...</div>}>
              <ContactForm />
            </Suspense>

            {/* Contact Info */}
            <div className="space-y-6">
              {/* WhatsApp (medio de contacto preferente) */}
              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 bg-green-100 text-green-600 rounded-md flex items-center justify-center dark:bg-green-900 dark:text-green-400">
                  <FaWhatsapp className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">WhatsApp</h3>
                  <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className="text-3xl font-bold text-gray-900 dark:text-white hover:text-red-600 dark:hover:text-red-400">
                    {company.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 bg-red-100 text-red-600 rounded-md flex items-center justify-center dark:bg-red-900 dark:text-red-400">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 002-2v10a2 2 0 002 2z"></path></svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">Correo electrónico</h3>
                  <p className="break-all text-gray-600 dark:text-gray-300">
                    <a href={`mailto:${company.email}`} className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-200">
                      {company.email}
                    </a>
                  </p>
                </div>
              </div>

              {/* Teléfono */}
              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 bg-red-100 text-red-600 rounded-md flex items-center justify-center dark:bg-red-900 dark:text-red-400">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2H5a2 2 0 01-2-2V5z"></path></svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">Teléfono</h3>
                  <a href={company.phoneHref} className="text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400">
                    {company.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Google Maps */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">Ubicación</h3>
                <div className="relative w-full h-64 overflow-hidden rounded-lg shadow">
                  <GoogleMapEmbed className="h-full w-full" />
                </div>
              </div>

              {/* Horario */}
              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 bg-red-100 text-red-600 rounded-md flex items-center justify-center dark:bg-red-900 dark:text-red-400">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3"></path></svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">Horario de atención</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {company.hoursLong}
                  </p>
                </div>
              </div>

              {/* Cobertura */}
              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 bg-red-100 text-red-600 rounded-md flex items-center justify-center dark:bg-red-900 dark:text-red-400">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z"></path></svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">Cobertura</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Cataluña, España e internacional — sin límite de distancia
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}