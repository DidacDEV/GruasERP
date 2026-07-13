import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Términos y Condiciones - Gruas Sanfer",
  description: "Términos y condiciones de uso de los servicios de Gruas Sanfer. Asistencia en carretera 24/7.",
  keywords: "términos y condiciones, términos de servicio, uso del sitio, gruas sanfer",
};

export default function TermsAndConditions() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-900 py-12">
      <div className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Términos y Condiciones
        </h1>
        <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              1. Aceptación de los términos
            </h2>
            <p>
              Al acceder o utilizar el sitio web y los servicios de Gruas Sanfer,
              usted acepta quedar vinculado por estos Términos y Condiciones.
              Si no está de acuerdo con alguno de estos términos, por favor no
              utilice nuestros servicios.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              2. Descripción de los servicios
            </h2>
            <p>
              Gruas Sanfer proporciona servicios de asistencia en carretera,
              incluyendo pero no limitados a: remolque, arranque de batería,
              cambio de neumáticos, apertura de vehículos y transporte de
              vehículos. Los servicios específicos pueden variar según
              disponibilidad y ubicación.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              3. Solicitud y pago de servicios
            </h2>
            <p>
              Puede solicitar nuestros servicios a través de nuestro sitio web,
              aplicación móvil o por teléfono. Los pagos se procesan de manera
              segura mediante tarjetas de crédito/débito u otros métodos de
              pago aceptados. Se aplicarán tarifas según el tipo de servicio
              solicitado y la distancia recorrida.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              4. Responsabilidades y limitaciones
            </h2>
            <p>
              Gruas Sanfer se esfuerza por proporcionar servicios oportunos y
              profesionales, pero no garantiza tiempos de respuesta específicos
              debido a factores externos como condiciones climáticas, tráfico
              o fuerza mayor.
            </p>
            <p>
              Nosotros no somos responsables por daños indirectos, incidentales
              o consequenciales derivados del uso o imposibilidad de usar
              nuestros servicios.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              5. Propiedad intelectual
            </h2>
            <p>
              Todos los derechos de propiedad intelectual relacionados con
              nuestro sitio web, logos, diseños, texto, gráficos y software
              pertenecen a Gruas Sanfer o sus licenciantes. Está prohibido
              reproducir, distribuir o crear obras derivadas sin permiso
              expreso por escrito.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              6. Ley aplicable y jurisdicción
            </h2>
            <p>
              Estos Términos y Condiciones se regirán e interpretarán de acuerdo
              con las leyes de Chile. Cualquier disputa relacionada con estos
              términos estará sujeta a la jurisdicción exclusiva de los tribunales
              competentes de Chile.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              7. Modificaciones a los términos
            </h2>
            <p>
              Nos reservamos el derecho de modificar estos Términos y Condiciones
              en cualquier momento. Le notificaremos cualquier cambio significativo
              mediante la publicación de los términos actualizados en nuestro sitio
              web. El uso continuado de nuestros servicios después de dichos cambios
              constituye su aceptación de los términos modificados.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              8. Contacto
            </h2>
            <p>
              Si tiene preguntas sobre estos Términos y Condiciones, contáctenos
              en:
            </p>
            <p className="mt-2">
              <strong>Gruas Sanfer</strong><br />
              Email: legal@gruassaufer.com<br />
              Teléfono: +56 9 7268 8222
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}