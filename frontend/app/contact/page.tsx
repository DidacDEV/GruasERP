import type { Metadata } from "next";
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
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Contáctanos
          </h1>

          <div className="gap-8 md:grid-cols-2">
            {/* Contact Form */}
            <ContactForm />


            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-md flex items-center justify-center dark:bg-blue-900 dark:text-blue-400">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">Ubicación</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Centro de la ciudad<br/>
                    Radio de cobertura: 50 km
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-md flex items-center justify-center dark:bg-blue-900 dark:text-blue-400">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2H5a2 2 0 01-2-2V5z"></path></svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">Horario de atención</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    24 horas, 7 días a la semana<br/>
                    Servicio de emergencia siempre disponible
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-md flex items-center justify-center dark:bg-blue-900 dark:text-blue-400">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.476 5.754 18 7.5 18s3.332.476 3 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.213.476 3 1.253v13C15.754 18.476 14.168 18 12.5 18s-1.252.476-1 1.253"></path></svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">Teléfono de emergencia</h3>
                  <p className="text-gray-600 dark:text-gray-300 font-mono">
                    +56 9 8765 4321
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