import type { Metadata } from "next";
import Link from "next/link";
import { company, companyTexts, servicesCa } from "../../lib/company";
import { pageAlternates, pagePaths } from "../../lib/i18n";

export const metadata: Metadata = {
  title: "Avís legal",
  description: "Dades identificatives del titular de Grúas Sánfer i condicions d'ús del web i dels seus serveis de grua i assistència en carretera a Linyola (Lleida).",
  alternates: pageAlternates("legalNotice", "ca"),
  keywords: "avís legal, dades del titular, condicions d'ús, grúas sánfer",
};

// Traducció al català de l'avís legal (app/(es)/aviso-legal/page.tsx, art. 10 de la LSSI-CE). Si
// canvia alguna cosa en castellà, s'ha de canviar també aquí.
export default function AvisLegal() {
  const siteHost = new URL(company.domain).host;
  const serviceNames = servicesCa.map((service) => service.title.toLowerCase());
  const serviceList = `${serviceNames.slice(0, -1).join(", ")} i ${serviceNames[serviceNames.length - 1]}`;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-900 py-12">
      <div className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Avís legal
        </h1>
        <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              1. Dades identificatives
            </h2>
            <p>
              En compliment de l&apos;article 10 de la Llei 34/2002, d&apos;11 de juliol, de serveis de la
              societat de la informació i de comerç electrònic (LSSI-CE), aquestes són les dades del
              titular d&apos;aquest lloc web:
            </p>
            <ul className="mt-4 space-y-1">
              <li><strong>Titular:</strong> {company.legal.fiscalName}</li>
              <li><strong>Nom comercial:</strong> {company.name}</li>
              <li><strong>NIF:</strong> {company.legal.taxId}</li>
              <li>
                <strong>Domicili:</strong> {company.address.street}, {company.address.postalCode}{" "}
                {company.address.city} ({company.address.province}), {companyTexts.ca.country}
              </li>
              <li><strong>Correu electrònic:</strong> {company.email}</li>
              <li><strong>Telèfon i WhatsApp:</strong> {company.phoneDisplay}</li>
              <li><strong>Activitat:</strong> serveis de grua, auxili en carretera i transport de vehicles</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              2. Objecte i condicions d&apos;ús
            </h2>
            <p>
              Aquest avís legal regula l&apos;ús del lloc web {siteHost} (d&apos;ara endavant, «el web»). En
              navegar-hi acceptes aquestes condicions. Et comprometes a fer un ús adequat del web i dels
              seus continguts, a no utilitzar-los per a activitats il·lícites i a no enviar informació
              falsa a través dels seus formularis.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              3. Serveis
            </h2>
            <p>
              {company.name} presta serveis de {serviceList}, disponibles {companyTexts.ca.hoursLong}. La
              prestació concreta de cada servei pot dependre de la disponibilitat i de la ubicació.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              4. Sol·licitud de serveis, pressupostos i pagament
            </h2>
            <p>
              Pots sol·licitar els nostres serveis per WhatsApp, correu electrònic, telèfon o des dels
              formularis del web. Els preus depenen del tipus de servei i de la distància recorreguda.
              El preu que mostra la calculadora de pressupostos és orientatiu: l&apos;import final es
              confirma sempre amb tu abans de començar el servei.
            </p>
            <p className="mt-2">
              Acceptem el pagament en efectiu, Bizum, transferència instantània o a través de la teva
              companyia asseguradora.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              5. Responsabilitat
            </h2>
            <p>
              Treballem per atendre cada avís com més aviat millor, però no podem garantir temps
              d&apos;arribada concrets, ja que depenen de factors aliens com el trànsit, la meteorologia o
              causes de força major.
            </p>
            <p className="mt-2">
              La informació del web té caràcter general i es pot actualitzar sense avís previ. En la
              mesura que ho permeti la llei, {company.name} no respon dels danys indirectes derivats de
              l&apos;ús del web o de la impossibilitat d&apos;accedir-hi, ni dels continguts de llocs de tercers
              als quals s&apos;arribi des dels seus enllaços (per exemple, WhatsApp o Google Maps).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              6. Propietat intel·lectual i industrial
            </h2>
            <p>
              Els textos, les imatges, els logotips, el disseny i el codi d&apos;aquest web pertanyen a{" "}
              {company.name} o als seus llicenciadors. No es permet reproduir-los, distribuir-los ni
              transformar-los sense autorització expressa per escrit.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              7. Protecció de dades i galetes
            </h2>
            <p>
              Com tractem les teves dades personals i quines galetes fa servir el web s&apos;explica a la{" "}
              <Link href={pagePaths.privacy.ca} className="text-red-600 dark:text-red-400 underline hover:no-underline">
                política de privacitat
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              8. Legislació aplicable i jurisdicció
            </h2>
            <p>
              Aquest avís legal es regeix per la legislació espanyola. Per a qualsevol controvèrsia, les
              parts se sotmeten als jutjats i tribunals de {company.address.province}, llevat que la llei
              estableixi un altre fur; en particular, si ets consumidor, en seran competents els del teu
              domicili.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              9. Modificacions
            </h2>
            <p>
              Podem modificar aquest avís legal per adaptar-lo a canvis legals o del servei. La versió
              vigent és sempre la publicada en aquesta pàgina.
            </p>
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              Última actualització: 26 de setembre de 2026.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
