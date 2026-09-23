import { FaWhatsapp, FaPhone } from "react-icons/fa";
import { company } from "../lib/company";
import { AnimatedFeatureSection } from "./AnimatedFeatureSection";

const FinalCTA = () => {
  return (
    <section className="bg-red-600 text-white py-16">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <AnimatedFeatureSection variant="fade-up">
          <div className="animate-item">
            <h2 className="font-display text-3xl font-bold mb-6">
              ¿Necesitas una grúa ahora mismo?
            </h2>
            <p className="text-lg mb-8">
              Estamos disponibles {company.hoursShort} para asistirte en cualquier emergencia vial.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={company.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-red-600 hover:bg-gray-100 hover:scale-105 font-semibold py-3 px-8 rounded-lg transition-all duration-300"
              >
                <FaWhatsapp className="h-5 w-5" />
                Escríbenos por WhatsApp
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