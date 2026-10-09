import { AnimatedFeatureSection } from "./AnimatedFeatureSection";
import FaqList from "./FaqList";
import { company, type Faq } from "../lib/company";
import type { Locale } from "../lib/i18n";

// Preguntas generales de la portada. Las respuestas salen solo de datos confirmados por el
// propietario (docs/company_information.md): sin tiempos de llegada ni aseguradoras concretas.
const faqs: Record<Locale, Faq[]> = {
  es: [
    {
      question: "¿Trabajáis las 24 horas, también en festivos?",
      answer: "Sí. El servicio está disponible las 24 horas del día, los 365 días del año, festivos incluidos.",
    },
    {
      question: "¿Hasta dónde llegáis?",
      answer: `Salimos desde ${company.address.city} (${company.address.province}) y no tenemos límite de distancia: toda la provincia de Lleida, el resto de Cataluña, toda España e incluso el extranjero.`,
    },
    {
      question: "¿Cómo pido una grúa?",
      answer: `Escríbenos por WhatsApp al ${company.phoneDisplay} con tu ubicación y lo que le pasa al vehículo, o rellena el formulario de contacto: los dos le llegan al momento al móvil del conductor. También puedes escribirnos a ${company.email} o llamarnos.`,
    },
    {
      question: "¿Cuánto cuesta?",
      answer:
        "Depende del servicio y de los kilómetros. Para un transporte, la calculadora de presupuestos te da un precio orientativo al momento. El precio final siempre lo confirmamos contigo antes de empezar.",
    },
    {
      question: "¿Cómo se paga?",
      answer: "En efectivo, por Bizum, con transferencia instantánea o a través de tu compañía de seguros.",
    },
    {
      question: "¿Puedo ir en la grúa con mi vehículo?",
      answer: "Sí. En la cabina caben hasta 2 acompañantes además del conductor, y es apta para mascotas.",
    },
    {
      question: "¿Qué vehículos podéis llevar?",
      answer:
        "Automóviles, 4x4, motos, quads, furgonetas, furgones y maquinaria, de hasta 7 metros de longitud y 3.500 kg en orden de marcha. Podemos llevar hasta 3 vehículos a la vez.",
    },
  ],
  ca: [
    {
      question: "Treballeu les 24 hores, també els festius?",
      answer: "Sí. El servei està disponible les 24 hores del dia, els 365 dies de l'any, festius inclosos.",
    },
    {
      question: "Fins on arribeu?",
      answer: `Sortim des de ${company.address.city} (${company.address.province}) i no tenim límit de distància: tota la província de Lleida, la resta de Catalunya, tot Espanya i fins i tot l'estranger.`,
    },
    {
      question: "Com demano una grua?",
      answer: `Escriu-nos per WhatsApp al ${company.phoneDisplay} amb la teva ubicació i què li passa al vehicle, o omple el formulari de contacte: tots dos arriben a l'instant al mòbil del conductor. També ens pots escriure a ${company.email} o trucar-nos.`,
    },
    {
      question: "Quant costa?",
      answer:
        "Depèn del servei i dels quilòmetres. Per a un transport, la calculadora de pressupostos et dona un preu orientatiu al moment. El preu final sempre el confirmem amb tu abans de començar.",
    },
    {
      question: "Com es paga?",
      answer: "En efectiu, per Bizum, amb transferència instantània o a través de la teva companyia d'assegurances.",
    },
    {
      question: "Puc anar a la grua amb el meu vehicle?",
      answer: "Sí. A la cabina hi caben fins a 2 acompanyants a més del conductor, i és apta per a mascotes.",
    },
    {
      question: "Quins vehicles podeu portar?",
      answer:
        "Automòbils, 4x4, motos, quads, furgonetes, furgons i maquinària, de fins a 7 metres de llargada i 3.500 kg en ordre de marxa. Podem portar fins a 3 vehicles alhora.",
    },
  ],
};

const headings: Record<Locale, { eyebrow: string; heading: string }> = {
  es: { eyebrow: "Dudas", heading: "Preguntas frecuentes" },
  ca: { eyebrow: "Dubtes", heading: "Preguntes freqüents" },
};

export default function HomeFaq({ locale }: { locale: Locale }) {
  return (
    <section className="py-16">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-red-600 dark:text-red-400 text-center mb-3">
          {headings[locale].eyebrow}
        </p>
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          {headings[locale].heading}
        </h2>
        <AnimatedFeatureSection variant="fade-in">
          <FaqList faqs={faqs[locale]} />
        </AnimatedFeatureSection>
      </div>
    </section>
  );
}
