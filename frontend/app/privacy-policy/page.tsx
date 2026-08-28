import type { Metadata } from "next";
import { company } from "../lib/company";

export const metadata: Metadata = {
  title: "Política de Privacidad - Grúas Sánfer",
  description: "Política de privacidad de Grúas Sánfer: protegemos su información personal y respetamos su privacidad.",
  keywords: "política de privacidad, privacidad, datos personales, protección de datos, grúas sánfer",
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-900 py-12">
      <div className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Política de Privacidad
        </h1>
        <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              1. Información que recopilamos
            </h2>
            <p>
              En Grúas Sánfer, respetamos su privacidad y estamos comprometidos
              a proteger su información personal. Esta política de privacidad
              describe cómo recopilamos, usamos, divulgamos y protegemos su
              información cuando utiliza nuestros servicios.
            </p>
            <p>
              Recopilamos información personal que nos proporciona directamente,
              como su nombre, dirección de correo electrónico, número de
              teléfono y la ubicación del vehículo cuando solicita nuestros
              servicios de asistencia en carretera. El pago del servicio se
              realiza en persona (efectivo, Bizum, transferencia o a través de
              su seguro) y no se procesa ni se recoge ningún dato de pago a
              través de esta web.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              2. Cómo usamos su información
            </h2>
            <p>
              Utilizamos su información para:
            </p>
            <ul className="list-disc list-inside space-y-2 mt-4">
              <li>Proveer y mantener nuestros servicios de asistencia en carretera</li>
              <li>Gestionar y hacer seguimiento del servicio solicitado</li>
              <li>Comunicarnos con usted sobre solicitudes de servicio</li>
              <li>Mejorar nuestros servicios y desarrollar nuevas funcionalidades</li>
              <li>Cumplir con obligaciones legales y regulatorias (por ejemplo, la facturación)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              3. Compartición de información
            </h2>
            <p>
              No vendemos, alquilamos ni compartimos su información personal
              con terceros para fines de marketing. Solo la compartimos cuando
              es estrictamente necesario para prestar el servicio o cumplir con
              la ley:
            </p>
            <ul className="list-disc list-inside space-y-2 mt-4">
              <li>Con su compañía aseguradora, únicamente cuando el servicio se tramita a través de un seguro</li>
              <li>Con proveedores técnicos que nos ayudan a operar esta web (por ejemplo, alojamiento)</li>
              <li>Con autoridades legales cuando sea requerido por ley</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              4. Seguridad de sus datos
            </h2>
            <p>
              Implementamos medidas de seguridad técnicas y organizativas
              adecuadas para proteger su información personal contra acceso
              no autorizado, alteración, divulgación o destrucción.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              5. Cookies
            </h2>
            <p>
              Nuestro sitio web solo utiliza cookies de análisis (Google Analytics) para entender
              cómo se usa la web y mejorarla, y únicamente si usted da su consentimiento expreso
              en el aviso que se muestra al entrar. Si rechaza las cookies, o simplemente no
              responde al aviso, no se carga ningún script de analítica ni se instala ninguna
              cookie. Puede cambiar su decisión en cualquier momento borrando los datos de
              navegación de este sitio en la configuración de su navegador.
            </p>
            <p className="mt-2">
              No utilizamos cookies publicitarias ni de seguimiento de terceros.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              6. Sus derechos
            </h2>
            <p>
              Dependiendo de su jurisdicción, usted puede tener ciertos derechos
              respecto a su información personal, incluyendo el derecho de
              acceder, corregir, eliminar o restringir el uso de sus datos.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              7. Cambios a esta política
            </h2>
            <p>
              Nos reservamos el derecho de actualizar esta política de privacidad
              en cualquier momento. Le notificaremos cualquier cambio significativo
              mediante la publicación de la política actualizada en nuestro sitio web.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              8. Contacto
            </h2>
            <p>
              Si tiene preguntas sobre esta política de privacidad, contáctenos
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