import type { Metadata } from "next";
import { company } from "../../lib/company";
import { pageAlternates } from "../../lib/i18n";
import CookieSettingsButton from "../../components/CookieSettingsButton";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Cómo trata Grúas Sánfer los datos personales que nos facilitas al solicitar un servicio de grúa o contactar con nosotros.",
  alternates: pageAlternates("privacy", "es"),
  keywords: "política de privacidad, privacidad, datos personales, protección de datos, cookies, grúas sánfer",
};

// Información que exige el RGPD (arts. 13 y 14) y la LSSI-CE (art. 22.2, cookies). Describe lo que
// hace de verdad la aplicación (formularios, ERP de /admin, reseñas, buscador de direcciones,
// Google Analytics solo con consentimiento): si cambia algo de eso, hay que actualizar esta página.
// La versión en catalán está en app/ca/politica-de-privacitat/page.tsx: hay que cambiar las dos.
export default function PrivacyPolicy() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-900 py-12">
      <div className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Política de privacidad
        </h1>
        <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
          <p>
            En {company.name} tratamos tus datos personales con respeto y solo para lo necesario. Aquí
            te explicamos, conforme al Reglamento General de Protección de Datos (Reglamento (UE)
            2016/679, «RGPD») y a la Ley Orgánica 3/2018 de Protección de Datos Personales y garantía
            de los derechos digitales, qué datos tratamos, para qué, durante cuánto tiempo y cuáles son
            tus derechos.
          </p>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              1. Responsable del tratamiento
            </h2>
            <ul className="space-y-1">
              <li><strong>Responsable:</strong> {company.legal.fiscalName} ({company.name})</li>
              <li><strong>NIF:</strong> {company.legal.taxId}</li>
              <li>
                <strong>Domicilio:</strong> {company.address.street}, {company.address.postalCode}{" "}
                {company.address.city} ({company.address.province})
              </li>
              <li><strong>Correo electrónico:</strong> {company.email}</li>
              <li><strong>Teléfono:</strong> {company.phoneDisplay}</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              2. Qué datos tratamos
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                <strong>Cuando nos pides un servicio o un presupuesto</strong> (formulario de contacto,
                WhatsApp, correo o teléfono): nombre, correo electrónico, teléfono, tipo de vehículo,
                servicio que necesitas y la ubicación o las direcciones de recogida y entrega.
              </li>
              <li>
                <strong>Si contratas un servicio</strong>, además, los datos necesarios para prestarlo y
                facturarlo: DNI o NIF y dirección, datos del vehículo (matrícula, marca, modelo, color,
                kilómetros y, si interviene tu seguro, compañía, número de póliza y de expediente),
                fotografías del estado del vehículo, horarios del servicio, tu firma de conformidad y
                la forma de pago.
              </li>
              <li>
                <strong>Si nos dejas una reseña:</strong> tu nombre, la valoración y el comentario.
              </li>
              <li>
                <strong>Buscador de direcciones y calculadora de presupuestos:</strong> las direcciones
                que escribes, o tu ubicación si pulsas el botón de usar tu ubicación y lo permites en el
                navegador. Se usan solo para sugerirte direcciones y calcular rutas, y no las guardamos.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              3. Para qué los usamos y con qué base legal
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                Atender tu solicitud de servicio o de presupuesto y contactar contigo: aplicación de
                medidas precontractuales a petición tuya (art. 6.1.b RGPD).
              </li>
              <li>
                Prestar el servicio contratado y documentarlo (parte de trabajo, fotografías y firma):
                ejecución del contrato (art. 6.1.b RGPD).
              </li>
              <li>
                Tramitar el servicio con tu aseguradora, si lo pagas a través del seguro, o la baja del
                vehículo, si nos la encargas: ejecución del contrato (art. 6.1.b RGPD).
              </li>
              <li>
                Emitir facturas y cumplir las obligaciones contables y fiscales: obligación legal (art.
                6.1.c RGPD).
              </li>
              <li>
                Publicar tu reseña en la web: tu consentimiento (art. 6.1.a RGPD), que puedes retirar
                en cualquier momento.
              </li>
              <li>
                Obtener estadísticas de uso de la web con Google Analytics, solo si lo aceptas en el
                aviso de cookies: tu consentimiento (art. 6.1.a RGPD).
              </li>
            </ul>
            <p className="mt-4">
              Los datos que te pedimos como obligatorios en los formularios son necesarios para atender
              tu solicitud: sin ellos no podremos gestionarla. No tomamos decisiones automatizadas ni
              elaboramos perfiles con tus datos.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              4. Cuánto tiempo los conservamos
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                Solicitudes que no llegan a convertirse en un servicio: el tiempo necesario para
                atenderlas y hacer su seguimiento; después se eliminan.
              </li>
              <li>
                Servicios prestados y facturas: mientras dure la relación y, después, durante los plazos
                que exige la ley (por ejemplo, seis años para la documentación contable, según el
                artículo 30 del Código de Comercio).
              </li>
              <li>Reseñas: mientras estén publicadas o hasta que nos pidas que las borremos.</li>
              <li>Datos de analítica: el plazo que se indica en el apartado de cookies.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              5. A quién se comunican
            </h2>
            <p>
              No vendemos tus datos ni los cedemos con fines publicitarios. Solo los comunicamos cuando
              es necesario:
            </p>
            <ul className="list-disc list-inside space-y-2 mt-4">
              <li>A tu compañía aseguradora, si el servicio se paga a través de tu seguro.</li>
              <li>
                A la Dirección General de Tráfico y al centro autorizado de tratamiento que
                corresponda, si nos encargas la baja de un vehículo.
              </li>
              <li>A las administraciones públicas, como la Agencia Tributaria, cuando lo exija la ley.</li>
              <li>
                A los proveedores que nos prestan servicios técnicos, que actúan como encargados del
                tratamiento y siguen nuestras instrucciones: Render (Render Services, Inc.), que aloja
                la web, el servidor y la base de datos en su centro de datos de Fráncfort (Alemania,
                Unión Europea).
              </li>
              <li>
                A servicios de mapas basados en OpenStreetMap (Photon, de Komoot; Nominatim, de la
                Fundación OpenStreetMap; y OSRM), que reciben solo el texto de las direcciones o la
                ubicación para sugerirte direcciones y calcular rutas, nunca tus datos de contacto.
              </li>
            </ul>
            <p className="mt-4">
              Render es una empresa de Estados Unidos. Si llegara a tratar datos desde fuera del
              Espacio Económico Europeo (por ejemplo, para resolver una incidencia técnica), lo hará con
              las garantías que exige el RGPD: está adherida al Marco de Privacidad de Datos UE-EE. UU.,
              reconocido por la Comisión Europea, y aplica cláusulas contractuales tipo. Lo mismo vale
              para cualquier otro proveedor que tratara datos fuera del Espacio Económico Europeo. Si
              nos escribes por WhatsApp, tus mensajes se rigen además por las condiciones y la política
              de privacidad de WhatsApp.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              6. Tus derechos
            </h2>
            <p>
              Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, supresión,
              oposición, limitación del tratamiento y portabilidad, y retirar el consentimiento que
              hayas dado, escribiendo a {company.email} o por correo postal a la dirección del apartado
              1. Si tenemos dudas sobre tu identidad, podremos pedirte información adicional para
              confirmarla.
            </p>
            <p className="mt-2">
              Si consideras que no hemos tratado bien tus datos, puedes presentar una reclamación ante
              la Agencia Española de Protección de Datos (
              <a
                href="https://www.aepd.es"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-600 dark:text-red-400 underline hover:no-underline"
              >
                www.aepd.es
              </a>
              ).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              7. Seguridad
            </h2>
            <p>
              Aplicamos medidas técnicas y organizativas adecuadas para proteger tus datos frente a
              accesos no autorizados, pérdidas o alteraciones.
            </p>
          </section>

          {/* id="cookies": el aviso de cookies y el pie de página enlazan directamente aquí. */}
          <section id="cookies" className="scroll-mt-24">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              8. Cookies
            </h2>
            <p>
              Una cookie es un pequeño archivo que una web guarda en tu navegador. Esta web usa:
            </p>
            <ul className="list-disc list-inside space-y-2 mt-4">
              <li>
                <strong>Técnicas</strong> (no necesitan consentimiento): el almacenamiento local del
                navegador, para recordar tu elección sobre las cookies de analítica.
              </li>
              <li>
                <strong>De analítica, solo con tu consentimiento:</strong> Google Analytics 4 (Google
                Ireland Limited), para saber cómo se usa la web y mejorarla. Instala las cookies _ga y
                _ga_*, que duran 2 años. Cuando la analítica está activada, al entrar verás un aviso
                para aceptarla o rechazarla; si la rechazas o no respondes, no se carga ningún script de
                analítica.
              </li>
              <li>
                <strong>De terceros, por contenido incrustado:</strong> el mapa de las páginas de inicio
                y de contacto lo sirve Google Maps (Google Ireland Limited) y se carga con la página,
                porque nos interesa enseñarte dónde estamos (interés legítimo, art. 6.1.f RGPD). Al
                mostrarlo, tu navegador se conecta con Google, que recibe tu dirección IP y, si ya tienes
                cookies de Google (por ejemplo, porque has iniciado sesión en una cuenta de Google),
                también esas cookies, según su{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-600 dark:text-red-400 underline hover:no-underline"
                >
                  política de privacidad
                </a>
                . En nuestras comprobaciones (octubre de 2026), el mapa no instala cookies nuevas. Si no
                quieres que Google reciba sus cookies desde esta web, puedes bloquear las cookies de
                terceros en tu navegador.
              </li>
            </ul>
            <p className="mt-4">
              No usamos cookies publicitarias. Si has aceptado o rechazado las cookies en el aviso,
              puedes cambiar tu decisión cuando quieras con «Configurar cookies», en el pie de página o
              aquí mismo, o borrando los datos de navegación de esta web en tu navegador.
            </p>
            <CookieSettingsButton
              locale="es"
              className="mt-4 rounded-md border border-red-600 px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
            />
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              9. Cambios en esta política
            </h2>
            <p>
              Podemos actualizar esta política para adaptarla a cambios legales o del servicio. La
              versión vigente es siempre la publicada en esta página.
            </p>
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              Última actualización: 3 de octubre de 2026.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
