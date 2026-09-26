import type { Metadata } from "next";
import Link from "next/link";
import { company, companyTexts, services } from "../../lib/company";
import { pageAlternates, pagePaths } from "../../lib/i18n";

export const metadata: Metadata = {
  title: "Aviso legal",
  description: "Datos identificativos del titular de Grúas Sánfer y condiciones de uso de la web y de sus servicios de grúa y asistencia en carretera en Linyola (Lleida).",
  alternates: pageAlternates("legalNotice", "es"),
  keywords: "aviso legal, datos del titular, condiciones de uso, grúas sánfer",
};

// Aviso legal exigido por el art. 10 de la LSSI-CE a cualquier web de una actividad económica.
// La versión en catalán está en app/ca/avis-legal/page.tsx: si cambia algo aquí, hay que cambiarlo también allí.
// Sustituye a la antigua página de "Términos y condiciones" (/terms-conditions redirige aquí), cuyo
// contenido se conserva en los apartados 3 a 6.
export default function LegalNotice() {
  const siteHost = new URL(company.domain).host;
  const serviceNames = services.map((service) => service.title.toLowerCase());
  const serviceList = `${serviceNames.slice(0, -1).join(", ")} y ${serviceNames[serviceNames.length - 1]}`;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-900 py-12">
      <div className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Aviso legal
        </h1>
        <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              1. Datos identificativos
            </h2>
            <p>
              En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de servicios de la
              sociedad de la información y de comercio electrónico (LSSI-CE), estos son los datos del
              titular de este sitio web:
            </p>
            <ul className="mt-4 space-y-1">
              <li><strong>Titular:</strong> {company.legal.fiscalName}</li>
              <li><strong>Nombre comercial:</strong> {company.name}</li>
              <li><strong>NIF:</strong> {company.legal.taxId}</li>
              <li>
                <strong>Domicilio:</strong> {company.address.street}, {company.address.postalCode}{" "}
                {company.address.city} ({company.address.province}), {companyTexts.es.country}
              </li>
              <li><strong>Correo electrónico:</strong> {company.email}</li>
              <li><strong>Teléfono y WhatsApp:</strong> {company.phoneDisplay}</li>
              <li><strong>Actividad:</strong> servicios de grúa, auxilio en carretera y transporte de vehículos</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              2. Objeto y condiciones de uso
            </h2>
            <p>
              Este aviso legal regula el uso del sitio web {siteHost} (en adelante, «la web»). Al
              navegar por ella aceptas estas condiciones. Te comprometes a hacer un uso adecuado de la
              web y de sus contenidos, a no utilizarlos para actividades ilícitas y a no enviar
              información falsa a través de sus formularios.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              3. Servicios
            </h2>
            <p>
              {company.name} presta servicios de {serviceList}, disponibles {companyTexts.es.hoursLong}. La
              prestación concreta de cada servicio puede depender de la disponibilidad y de la
              ubicación.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              4. Solicitud de servicios, presupuestos y pago
            </h2>
            <p>
              Puedes solicitar nuestros servicios por WhatsApp, correo electrónico, teléfono o desde
              los formularios de la web. Los precios dependen del tipo de servicio y de la distancia
              recorrida. El precio que muestra la calculadora de presupuestos es orientativo: el
              importe final se confirma siempre contigo antes de empezar el servicio.
            </p>
            <p className="mt-2">
              Aceptamos pago en efectivo, Bizum, transferencia instantánea o a través de tu compañía
              aseguradora.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              5. Responsabilidad
            </h2>
            <p>
              Trabajamos para atender cada aviso lo antes posible, pero no podemos garantizar tiempos
              de llegada concretos, ya que dependen de factores ajenos como el tráfico, la
              meteorología o causas de fuerza mayor.
            </p>
            <p className="mt-2">
              La información de la web tiene carácter general y puede actualizarse sin previo aviso.
              En la medida en que lo permita la ley, {company.name} no responde de los daños indirectos
              derivados del uso de la web o de la imposibilidad de acceder a ella, ni de los
              contenidos de sitios de terceros a los que se llegue desde sus enlaces (por ejemplo,
              WhatsApp o Google Maps).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              6. Propiedad intelectual e industrial
            </h2>
            <p>
              Los textos, imágenes, logotipos, diseño y código de esta web pertenecen a {company.name}{" "}
              o a sus licenciantes. No está permitido reproducirlos, distribuirlos ni transformarlos
              sin autorización expresa por escrito.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              7. Protección de datos y cookies
            </h2>
            <p>
              Cómo tratamos tus datos personales y qué cookies usa la web se explica en la{" "}
              <Link href={pagePaths.privacy.es} className="text-red-600 dark:text-red-400 underline hover:no-underline">
                política de privacidad
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              8. Legislación aplicable y jurisdicción
            </h2>
            <p>
              Este aviso legal se rige por la legislación española. Para cualquier controversia, las
              partes se someten a los juzgados y tribunales de {company.address.province}, salvo que la
              ley establezca otro fuero; en particular, si eres consumidor, serán competentes los de tu
              domicilio.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              9. Modificaciones
            </h2>
            <p>
              Podemos modificar este aviso legal para adaptarlo a cambios legales o del servicio. La
              versión vigente es siempre la publicada en esta página.
            </p>
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              Última actualización: 23 de septiembre de 2026.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
