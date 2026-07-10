import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nuestros Servicios - Gruas Sanfer",
  description: "Descubre nuestros servicios de grúa y asistencia en carretera: asistencia vehicular, servicios de grúa, traslado de vehículos, rescate y más.",
  keywords: "servicios de grúa, asistencia en carretera, traslado de vehículos, rescate vehicular, asistencia en accidentes, servicio de emergencia 24/7",
};

export default function Services() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Same layout structure as Home but with services content */}
      <div className="px-6 py-20 sm:py-24 lg:py-28">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Nuestros Servicios
          </h1>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Servicio 1: Asistencia en carretera */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-flex dark:bg-blue-900 dark:text-blue-400">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3"></path></svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Asistencia en carretera</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Servicio rápido de auxilio para vehículos en carretera: cambio de neumáticos, arranque, suministro de combustible y más.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Servicio 2: Servicios de grúa */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-flex dark:bg-blue-900 dark:text-blue-400">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M5 11h14"></path></svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Servicios de grúa</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Traslado seguro de vehículos con grúas especializadas para diferentes tipos y tamaños de automotores.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Servicio 3: Traslado de vehículos */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-flex rounded-flex dark:bg-blue-900 dark:text-blue-400">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l8-4m0 0 8 4m-8 4v8m-8-4h16"></path></svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Traslado de vehículos</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Traslado local e interestatal de autos, motocicletas, maquinaria ligera y otros vehículos.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Servicio 4: Rescate y recuperación */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-flex dark:bg-blue-900 dark:text-blue-400">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zm0 12c1.105 0 2 .895 2 2s-.895 2-2 2-2-.895-2-2 .895-2 2-2zm0-6c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2z"></path></svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Rescate y recuperación</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Servicios especializados de recuperación de vehículos en zanjas, precipicios o situaciones de difícil acceso.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Servicio 5: Asistencia en accidentes */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-flex dark:bg-blue-900 dark:text-blue-400">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4h-7.464c-.77 1.333-.192 3-1.732 3z"></path></svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Asistencia en accidentes</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Atención integral en caso de accidentes: remolque, limpieza de vía y coordinación con autoridades y seguros.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Servicio 6: Servicio de emergencia 24/7 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-flex dark:bg-blue-900 dark:text-blue-400">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3M12 8h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Servicio de emergencia 24/7</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Disponibilidad las 24 horas, los 7 días de la semana para atender emergencias viales en cualquier momento.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}