import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre Nosotros - Gruas Sanfer",
  description: "Conoce más sobre nuestra empresa de servicios de grúa y asistencia en carretera. Nuestra misión, valores y compromiso con la comunidad.",
  keywords: "sobre nosotros, empresa de grúas, historia de la compañía, misión empresarial, valores corporativos",
};

export default function AboutUs() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <div className="px-6 py-20 sm:py-24 lg:py-28">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Sobre Nosotros
          </h1>

          <div className="space-y-12">
            {/* Mission Statement */}
            <div className="space-y-8">
              <h2 className="text-2xl font-semibold text-center text-gray-900 dark:text-white">
                Nuestra Misión
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 text-center max-w-3xl mx-auto">
                Brindar servicios de grúa y asistencia en carretera confiables, rápidos y profesionales,
                garantizando la seguridad y tranquilidad de nuestros clientes en momentos de necesidad.
              </p>
            </div>

            {/* Company Info */}
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Quienes Somos
                </h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Somos una empresa familiar dedicada al servicio de grúas y asistencia en carretera,
                  operando con pasión y compromiso desde hace varios años en nuestra comunidad.
                </p>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Nuestro enfoque se basa en la atención personalizada, la profesionalidad y el uso
                  de equipos modernos para garantizar un servicio de calidad en cada intervención.
                </p>
              </div>

              <div className="space-y-4 text-sm text-gray-500 dark:text-gray-400">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Datos de la Empresa
                </h2>
                <div className="space-y-2">
                  <p><span className="font-medium text-gray-700 dark:text-gray-200">Fundada:</span> 2020</p>
                  <p><span className="font-medium text-gray-700 dark:text-gray-200">Ubicación:</span> Centro de la ciudad</p>
                  <p><span className="font-medium text-gray-700 dark:text-gray-200">Flota:</span> 1 grúa equipada</p>
                  <p><span className="font-medium text-gray-700 dark:text-gray-200">Cobertura:</span> Radio de 50 km</p>
                  <p><span className="font-medium text-gray-700 dark:text-gray-200">Disponibilidad:</span> 24/7</p>
                </div>
              </div>
            </div>

            {/* Values Section */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-center text-gray-900 dark:text-white">
                Nuestros Valores
              </h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="h-10 w-10 mx-auto mb-3 bg-blue-100 text-blue-600 rounded-full dark:bg-blue-900 dark:text-blue-400">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0018 0z"></path></svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Confianza</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Construimos relaciones duraderas basada en la honestidad y transparencia.
                  </p>
                </div>

                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="h-10 w-10 mx-auto mb-3 bg-blue-100 text-blue-600 rounded-full dark:bg-blue-900 dark:text-blue-400">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.207 8.207l-.847.847M12 3v8.586m5.793 2.293l-.847.847M5 12H4a1 1 0 01-1-1V4a1 1 0 011-1h14a1 1 0 011 1v6a1 1 0 01-1 1h-1"></path></svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Profesionalismo</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Equipo capacitado y certificado para manejar cualquier situación con expertise.
                  </p>
                </div>

                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="h-10 w-10 mx-auto mb-3 bg-blue-100 text-blue-600 rounded-full dark:bg-blue-900 dark:text-blue-400">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Rapidez</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Respuesta inmediata para minimizar el tiempo de espera en emergencias.
                  </p>
                </div>

                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="h-10 w-10 mx-auto mb-3 bg-blue-100 text-blue-600 rounded-full dark:bg-blue-900 dark:text-blue-400">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zm0 12c1.105 0 2 .895-2 2s.895-2 2 2 2-.895 2-2-.895-2-2-2zm0-6c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2z"></path></svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Seguridad</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Prioritizamos la seguridad tanto de nuestro equipo como de los clientes y sus vehículos.
                  </p>
                </div>

                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="h-10 w-10 mx-auto mb-3 bg-blue-100 text-blue-600 rounded-full dark:bg-blue-900 dark:text-blue-400">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 22s8-4 8-10V5l-8-3-8 3h7z"></path></svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Compromiso</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Nos comprometemos a estar ahí cuando más nos necesiten, sin excepciones.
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