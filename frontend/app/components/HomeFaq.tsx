import { AnimatedFeatureSection } from "./AnimatedFeatureSection";
import FaqList from "./FaqList";
import { company, type Faq } from "../lib/company";

// Preguntas generales de la portada. Las respuestas salen solo de datos confirmados por el
// propietario (docs/company_information.md): sin tiempos de llegada ni aseguradoras concretas.
const faqs: Faq[] = [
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
    answer: `Lo más rápido es escribirnos por WhatsApp al ${company.phoneDisplay} con tu ubicación y lo que le pasa al vehículo. También puedes escribirnos a ${company.email}, usar el formulario de contacto o llamarnos.`,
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
];

export default function HomeFaq() {
  return (
    <section className="py-16">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-red-600 dark:text-red-400 text-center mb-3">
          Dudas
        </p>
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Preguntas frecuentes
        </h2>
        <AnimatedFeatureSection variant="fade-in">
          <FaqList faqs={faqs} />
        </AnimatedFeatureSection>
      </div>
    </section>
  );
}
