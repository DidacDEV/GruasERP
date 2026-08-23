import { MdAccessTime, MdFavorite, MdPlace, MdChat, MdHandshake, MdPayments } from "react-icons/md";
import { AnimatedFeatureSection } from "./AnimatedFeatureSection";

const WhyChooseUs = () => {
  const features = [
    { icon: MdAccessTime, label: "Disponibilidad 24/365" },
    { icon: MdFavorite, label: "Cuidamos tu vehículo como propio" },
    { icon: MdPlace, label: "Cobertura sin límites" },
    { icon: MdChat, label: "Respuesta directa por WhatsApp" },
    { icon: MdHandshake, label: "Trato cercano y familiar" },
    { icon: MdPayments, label: "Efectivo, Bizum o transferencia" },
  ];

  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-16">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-red-600 dark:text-red-400 text-center mb-3">
          La diferencia
        </p>
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          ¿Por qué elegirnos?
        </h2>
        <AnimatedFeatureSection variant="fade-up">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, idx) => (
              <div
                key={idx}
                className="animate-item flex items-center gap-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-red-50 dark:bg-red-900/20">
                  <f.icon className="h-6 w-6 text-red-600 dark:text-red-400" />
                </div>
                <p className="text-sm font-medium text-gray-900 dark:text-white text-left">{f.label}</p>
              </div>
            ))}
          </div>
        </AnimatedFeatureSection>
      </div>
    </section>
  );
};

export default WhyChooseUs;