import type { Metadata } from "next";
import { company } from "../../lib/company";
import { pageAlternates } from "../../lib/i18n";
import CookieSettingsButton from "../../components/CookieSettingsButton";

export const metadata: Metadata = {
  title: "Política de privacitat",
  description: "Com tracta Grúas Sánfer les dades personals que ens facilites quan sol·licites un servei de grua o contactes amb nosaltres.",
  alternates: pageAlternates("privacy", "ca"),
  keywords: "política de privacitat, privacitat, dades personals, protecció de dades, galetes, grúas sánfer",
};

// Traducció al català de la política de privacitat (app/(es)/politica-de-privacidad/page.tsx: RGPD,
// arts. 13 i 14, i LSSI-CE, art. 22.2). Si canvia alguna cosa en castellà, s'ha de canviar també aquí.
export default function PoliticaDePrivacitat() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-900 py-12">
      <div className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Política de privacitat
        </h1>
        <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
          <p>
            A {company.name} tractem les teves dades personals amb respecte i només per al que és
            necessari. Aquí t&apos;expliquem, d&apos;acord amb el Reglament general de protecció de dades
            (Reglament (UE) 2016/679, «RGPD») i la Llei orgànica 3/2018 de protecció de dades personals i
            garantia dels drets digitals, quines dades tractem, per a què, durant quant de temps i quins
            són els teus drets.
          </p>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              1. Responsable del tractament
            </h2>
            <ul className="space-y-1">
              <li><strong>Responsable:</strong> {company.legal.fiscalName} ({company.name})</li>
              <li><strong>NIF:</strong> {company.legal.taxId}</li>
              <li>
                <strong>Domicili:</strong> {company.address.street}, {company.address.postalCode}{" "}
                {company.address.city} ({company.address.province})
              </li>
              <li><strong>Correu electrònic:</strong> {company.email}</li>
              <li><strong>Telèfon:</strong> {company.phoneDisplay}</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              2. Quines dades tractem
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                <strong>Quan ens demanes un servei o un pressupost</strong> (formulari de contacte,
                WhatsApp, correu o telèfon): nom, correu electrònic, telèfon, tipus de vehicle, servei
                que necessites i la ubicació o les adreces de recollida i entrega.
              </li>
              <li>
                <strong>Si contractes un servei</strong>, a més, les dades necessàries per prestar-lo i
                facturar-lo: DNI o NIF i adreça, dades del vehicle (matrícula, marca, model, color,
                quilòmetres i, si hi intervé la teva assegurança, companyia, número de pòlissa i
                d&apos;expedient), fotografies de l&apos;estat del vehicle, horaris del servei, la teva signatura
                de conformitat i la forma de pagament.
              </li>
              <li>
                <strong>Si ens deixes una ressenya:</strong> el teu nom, la valoració i el comentari.
              </li>
              <li>
                <strong>Cercador d&apos;adreces i calculadora de pressupostos:</strong> les adreces que
                escrius, o la teva ubicació si prems el botó de fer servir la teva ubicació i ho permets al
                navegador. Només es fan servir per suggerir-te adreces i calcular rutes, i no les desem.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              3. Per a què les fem servir i amb quina base legal
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                Atendre la teva sol·licitud de servei o de pressupost i contactar amb tu: aplicació de
                mesures precontractuals a petició teva (art. 6.1.b RGPD).
              </li>
              <li>
                Prestar el servei contractat i documentar-lo (part de treball, fotografies i signatura):
                execució del contracte (art. 6.1.b RGPD).
              </li>
              <li>
                Tramitar el servei amb la teva asseguradora, si el pagues a través de l&apos;assegurança, o
                la baixa del vehicle, si ens l&apos;encarregues: execució del contracte (art. 6.1.b RGPD).
              </li>
              <li>
                Emetre factures i complir les obligacions comptables i fiscals: obligació legal (art.
                6.1.c RGPD).
              </li>
              <li>
                Publicar la teva ressenya al web: el teu consentiment (art. 6.1.a RGPD), que pots retirar
                en qualsevol moment.
              </li>
              <li>
                Obtenir estadístiques d&apos;ús del web amb Google Analytics, només si ho acceptes a l&apos;avís
                de galetes: el teu consentiment (art. 6.1.a RGPD).
              </li>
            </ul>
            <p className="mt-4">
              Les dades que et demanem com a obligatòries als formularis són necessàries per atendre la
              teva sol·licitud: sense elles no la podrem gestionar. No prenem decisions automatitzades ni
              elaborem perfils amb les teves dades.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              4. Quant de temps les conservem
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                Sol·licituds que no arriben a convertir-se en un servei: el temps necessari per atendre-les
                i fer-ne el seguiment; després s&apos;eliminen.
              </li>
              <li>
                Serveis prestats i factures: mentre duri la relació i, després, durant els terminis que
                exigeix la llei (per exemple, sis anys per a la documentació comptable, segons l&apos;article
                30 del Codi de comerç).
              </li>
              <li>Ressenyes: mentre estiguin publicades o fins que ens demanis que les esborrem.</li>
              <li>Dades d&apos;analítica: el termini que s&apos;indica a l&apos;apartat de galetes.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              5. A qui es comuniquen
            </h2>
            <p>
              No venem les teves dades ni les cedim amb finalitats publicitàries. Només les comuniquem
              quan és necessari:
            </p>
            <ul className="list-disc list-inside space-y-2 mt-4">
              <li>A la teva companyia asseguradora, si el servei es paga a través de l&apos;assegurança.</li>
              <li>
                A la Direcció General de Trànsit i al centre autoritzat de tractament que correspongui, si
                ens encarregues la baixa d&apos;un vehicle.
              </li>
              <li>A les administracions públiques, com l&apos;Agència Tributària, quan ho exigeixi la llei.</li>
              <li>
                Als proveïdors que ens presten serveis tècnics, que actuen com a encarregats del tractament
                i segueixen les nostres instruccions: Render (Render Services, Inc.), que allotja el web,
                el servidor i la base de dades al seu centre de dades de Frankfurt (Alemanya, Unió
                Europea).
              </li>
              <li>
                A serveis de mapes basats en OpenStreetMap (Photon, de Komoot; Nominatim, de la Fundació
                OpenStreetMap; i OSRM), que reben només el text de les adreces o la ubicació per
                suggerir-te adreces i calcular rutes, mai les teves dades de contacte.
              </li>
            </ul>
            <p className="mt-4">
              Render és una empresa dels Estats Units. Si arribés a tractar dades des de fora de l&apos;Espai
              Econòmic Europeu (per exemple, per resoldre una incidència tècnica), ho farà amb les
              garanties que exigeix l&apos;RGPD: està adherida al Marc de Privacitat de Dades UE-EUA,
              reconegut per la Comissió Europea, i aplica clàusules contractuals tipus. El mateix val per a
              qualsevol altre proveïdor que tractés dades fora de l&apos;Espai Econòmic Europeu. Si ens
              escrius per WhatsApp, els teus missatges es regeixen, a més, per les condicions i la política
              de privacitat de WhatsApp.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              6. Els teus drets
            </h2>
            <p>
              Pots exercir en qualsevol moment els teus drets d&apos;accés, rectificació, supressió,
              oposició, limitació del tractament i portabilitat, i retirar el consentiment que hagis
              donat, escrivint a {company.email} o per correu postal a l&apos;adreça de l&apos;apartat 1. Si
              tenim dubtes sobre la teva identitat, et podrem demanar informació addicional per
              confirmar-la.
            </p>
            <p className="mt-2">
              Si consideres que no hem tractat bé les teves dades, pots presentar una reclamació davant
              l&apos;Agència Espanyola de Protecció de Dades (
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
              7. Seguretat
            </h2>
            <p>
              Apliquem mesures tècniques i organitzatives adequades per protegir les teves dades davant
              d&apos;accessos no autoritzats, pèrdues o alteracions.
            </p>
          </section>

          {/* id="cookies": l'avís de galetes i el peu de pàgina enllacen directament aquí. */}
          <section id="cookies" className="scroll-mt-24">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              8. Galetes
            </h2>
            <p>
              Una galeta (cookie) és un petit fitxer que un web desa al teu navegador. Aquest web fa
              servir:
            </p>
            <ul className="list-disc list-inside space-y-2 mt-4">
              <li>
                <strong>Tècniques</strong> (no necessiten consentiment): l&apos;emmagatzematge local del
                navegador, per recordar la teva elecció sobre les galetes d&apos;analítica.
              </li>
              <li>
                <strong>D&apos;analítica, només amb el teu consentiment:</strong> Google Analytics 4 (Google
                Ireland Limited), per saber com s&apos;utilitza el web i millorar-lo. Instal·la les galetes
                _ga i _ga_*, que duren 2 anys. Quan l&apos;analítica està activada, en entrar veuràs un avís
                per acceptar-la o rebutjar-la; si la rebutges o no hi respons, no es carrega cap script
                d&apos;analítica.
              </li>
              <li>
                <strong>De tercers, per contingut incrustat:</strong> el mapa de les pàgines d&apos;inici i
                de contacte el serveix Google Maps (Google Ireland Limited) i es carrega amb la pàgina,
                perquè ens interessa ensenyar-te on som (interès legítim, art. 6.1.f RGPD). En
                mostrar-lo, el teu navegador es connecta amb Google, que rep la teva adreça IP i, si ja
                tens galetes de Google (per exemple, perquè has iniciat la sessió en un compte de Google),
                també aquestes galetes, segons la seva{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-600 dark:text-red-400 underline hover:no-underline"
                >
                  política de privacitat
                </a>
                . En les nostres comprovacions (octubre de 2026), el mapa no instal·la galetes noves. Si no
                vols que Google rebi les seves galetes des d&apos;aquest web, pots bloquejar les galetes de
                tercers al teu navegador.
              </li>
            </ul>
            <p className="mt-4">
              No fem servir galetes publicitàries. Si has acceptat o rebutjat les galetes a l&apos;avís,
              pots canviar la teva decisió quan vulguis amb «Configura les galetes», al peu de pàgina o
              aquí mateix, o esborrant les dades de navegació d&apos;aquest web al teu navegador.
            </p>
            <CookieSettingsButton
              locale="ca"
              className="mt-4 rounded-md border border-red-600 px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
            />
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              9. Canvis en aquesta política
            </h2>
            <p>
              Podem actualitzar aquesta política per adaptar-la a canvis legals o del servei. La versió
              vigent és sempre la publicada en aquesta pàgina.
            </p>
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              Última actualització: 3 d&apos;octubre de 2026.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
