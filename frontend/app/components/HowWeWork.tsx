import { FaWhatsapp, FaMapMarkerAlt, FaTruckLoading } from "react-icons/fa";
import React from "react";
import { AnimatedFeatureSection } from "./AnimatedFeatureSection";

const HowWeWork = () => {
  const steps = [
    {
      icon: <FaWhatsapp className="h-10 w-10 text-red-600 dark:text-red-400" />,
      title: "Nos escribes",
      desc: "WhatsApp, 24/365",
    },
    {
      icon: <FaMapMarkerAlt className="h-10 w-10 text-green-600 dark:text-green-400" />,
      title: "Localizamos tu posición",
      desc: "Usamos GPS para llegar rápido",
    },
    {
      icon: <FaTruckLoading className="h-10 w-10 text-orange-600 dark:text-orange-400" />,
      title: "Vamos a ayudarte",
      desc: "Servicio rápido y profesional",
    },
  ];

  return (
    <section className="bg-white dark:bg-gray-800 py-16 border-t border-gray-200 dark:border-gray-700">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Cómo trabajamos
        </h2>
        <AnimatedFeatureSection variant="fade-up">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            {steps.map((step, index) => (
              <React.Fragment key={index}>
                <div className="animate-item flex flex-col items-center text-center hover:-translate-y-1 hover:scale-105 duration-300">
                  <div className="flex-shrink-0 mb-4">{step.icon}</div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">{step.desc}</p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className="h-8 w-0.5 sm:h-0.5 sm:w-8 bg-gray-300 dark:bg-gray-600"></div>
                )}
              </React.Fragment>
            ))}
          </div>
        </AnimatedFeatureSection>
      </div>
    </section>
  );
};

export default HowWeWork;