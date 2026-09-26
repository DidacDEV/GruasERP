import { FaWhatsapp, FaPhone } from "react-icons/fa";
import { company } from "../lib/company";
import type { Locale } from "../lib/i18n";
import { AnimatedFeatureSection } from "./AnimatedFeatureSection";

const es = {
  heading: "¿Necesitas una grúa ahora mismo?",
  description: `Estamos disponibles ${company.hoursShort} para asistirte en cualquier emergencia vial.`,
  whatsapp: "Escríbenos por WhatsApp",
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    heading: "Necessites una grua ara mateix?",
    description: `Som disponibles ${company.hoursShort} per ajudar-te en qualsevol emergència a la carretera.`,
    whatsapp: "Escriu-nos per WhatsApp",
  },
};

const FinalCTA = ({ locale }: { locale: Locale }) => {
  const t = texts[locale];

  return (
    <section className="bg-red-600 text-white py-16">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <AnimatedFeatureSection variant="fade-up">
          <div className="animate-item">
            <h2 className="font-display text-3xl font-bold mb-6">{t.heading}</h2>
            <p className="text-lg mb-8">{t.description}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={company.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-red-600 hover:bg-gray-100 hover:scale-105 font-semibold py-3 px-8 rounded-lg transition-all duration-300"
              >
                <FaWhatsapp className="h-5 w-5" />
                {t.whatsapp}
              </a>
              <a
                href={company.phoneHref}
                className="inline-flex items-center justify-center gap-2 border border-white/70 hover:border-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300"
              >
                <FaPhone className="h-4 w-4" />
                {company.phoneDisplay}
              </a>
            </div>
          </div>
        </AnimatedFeatureSection>
      </div>
    </section>
  );
};

export default FinalCTA;
