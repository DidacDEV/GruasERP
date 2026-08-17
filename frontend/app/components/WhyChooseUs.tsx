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
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          ¿Por qué elegirnos?
        </h2>
        <AnimatedFeatureSection variant="fade-up">
          <div className="grid gap-6 text-center sm:grid-cols-2 lg:grid-cols-3 place-items-center">
            {features.map((f, idx) => (
              <div key={idx} className="animate-item flex flex-col items-center space-y-3 hover:scale-110 transition-transform duration-300">
                <f.icon className="h-10 w-10 text-red-600 dark:text-red-400" />
                <p className="text-sm font-medium text-gray-900 dark:text-white">{f.label}</p>
              </div>
            ))}
          </div>
        </AnimatedFeatureSection>
      </div>
    </section>
  );
};

export default WhyChooseUs;