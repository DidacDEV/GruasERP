import type { Metadata } from "next";
import { Suspense } from "react";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contacto - Gruas Sanfer",
  description: "Contáctanos para servicios de grúa y asistencia en carretera. Estamos disponibles 24/7 para emergencias vehiculares.",
  keywords: "contacto, teléfono de grúa, solicitud de servicio, emergencia vehicular, asistencia en carretera",
};

export default function Contact() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Same layout structure as Home but with contact content */}
      <div className="px-6 py-20 sm:py-24 lg:py-28">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Contáctanos
          </h1>

          <div className="gap-8 md:grid-cols-2">
            {/* Contact Form */}
            <Suspense fallback={<div className="py-8">Cargando...</div>}>
              <ContactForm />
            </Suspense>

            {/* Contact Info */}
            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-md flex items-center justify-center dark:bg-blue-900 dark:text-blue-400">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2H5a2 2 0 01-2-2V5z"></path></svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">Teléfono</h3>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">697268822</p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 bg-green-100 text-green-600 rounded-md flex items-center justify-center dark:bg-green-900 dark:text-green-400">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-3z"></path></svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">WhatsApp</h3>
                  <a href="https://wa.me/34697268822" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200">
                    +34 697 268 822
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-md flex items-center justify-center dark:bg-blue-900 dark:text-blue-400">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2v10a2 2 0 002 2z"></path></svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">Correo electrónico</h3>
                  <p className="break-all text-gray-600 dark:text-gray-300">
                    <a href="mailto:didacheredia14@gmail.com" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200">
                      didacheredia14@gmail.com
                    </a>
                  </p>
                </div>
              </div>

              {/* Google Maps */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">Ubicación</h3>
                <div className="relative w-full h-64 overflow-hidden rounded-lg shadow">
                  <iframe
                    width="100%"
                    height="100%"
                    frameBorder={0}
                    style={{ border: 0 }}
                    src="https://www.google.com/maps/embed/v1/place?key=AIzaSyD4iE2xVZkLJKLq91nnwt-j4g9iwoiRI6U&q=Linyola,+Lleida,+Spain"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>

              {/* Horario */}
              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-md flex items-center justify-center dark:bg-blue-900 dark:text-blue-400">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3"></path></svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">Horario de atención</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    24 horas, 7 días a la semana
                  </p>
                </div>
              </div>

              {/* Cobertura */}
              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-md flex items-center justify-center dark:bg-blue-900 dark:text-blue-400">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z"></path></svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">Cobertura</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Hasta 80 km desde nuestra base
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