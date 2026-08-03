import type { Metadata } from "next";
import { company } from "../lib/company";

export const metadata: Metadata = {
  title: "Términos y Condiciones - Grúas Sánfer",
  description: "Términos y condiciones de uso de los servicios de Grúas Sánfer. Auxilio en carretera 24/365.",
  keywords: "términos y condiciones, términos de servicio, uso del sitio, grúas sánfer",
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
              Al acceder o utilizar el sitio web y los servicios de Grúas Sánfer,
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
              Grúas Sánfer proporciona servicios de auxilio en carretera,
              incluyendo pero no limitados a: arranque de batería,
              cambio de ruedas, transporte de vehículos y baja de
              vehículos. Los servicios específicos pueden variar según
              disponibilidad y ubicación.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              3. Solicitud y pago de servicios
            </h2>
            <p>
              Puede solicitar nuestros servicios a través de WhatsApp, correo
              electrónico, el formulario de nuestro sitio web o por teléfono.
              Aceptamos pago en efectivo, Bizum, transferencia instantánea o a
              través de su compañía aseguradora. Se aplicarán tarifas según el
              tipo de servicio solicitado y la distancia recorrida.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              4. Responsabilidades y limitaciones
            </h2>
            <p>
              Grúas Sánfer se esfuerza por proporcionar servicios oportunos y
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
              pertenecen a Grúas Sánfer o sus licenciantes. Está prohibido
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
              con las leyes de España. Cualquier disputa relacionada con estos
              términos estará sujeta a la jurisdicción exclusiva de los tribunales
              competentes de Lleida, España.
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
              <strong>{company.legal.fiscalName}</strong> ({company.name})<br />
              NIF: {company.legal.taxId}<br />
              Domicilio: {company.address.street}, {company.address.postalCode} {company.address.city} ({company.address.province})<br />
              Email: {company.email}<br />
              Teléfono: {company.phoneDisplay}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}