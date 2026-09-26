import { FaWhatsapp, FaMapMarkerAlt, FaTruckLoading } from "react-icons/fa";
import React from "react";
import { AnimatedFeatureSection } from "./AnimatedFeatureSection";
import type { Locale } from "../lib/i18n";

const es = {
  eyebrow: "El proceso",
  heading: "Cómo trabajamos",
  step1Title: "Nos escribes",
  step1Desc: "WhatsApp, 24/365",
  step2Title: "Localizamos tu posición",
  step2Desc: "Usamos GPS para llegar rápido",
  step3Title: "Vamos a ayudarte",
  step3Desc: "Servicio rápido y profesional",
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    eyebrow: "El procés",
    heading: "Com treballem",
    step1Title: "Ens escrius",
    step1Desc: "WhatsApp, 24/365",
    step2Title: "Localitzem la teva posició",
    step2Desc: "Fem servir el GPS per arribar ràpid",
    step3Title: "Anem a ajudar-te",
    step3Desc: "Servei ràpid i professional",
  },
};

const HowWeWork = ({ locale }: { locale: Locale }) => {
  const t = texts[locale];
  const steps = [
    {
      icon: <FaWhatsapp className="h-8 w-8 text-red-600 dark:text-red-400" />,
      badge: "bg-red-50 dark:bg-red-900/20",
      title: t.step1Title,
      desc: t.step1Desc,
    },
    {
      icon: <FaMapMarkerAlt className="h-8 w-8 text-green-600 dark:text-green-400" />,
      badge: "bg-green-50 dark:bg-green-900/20",
      title: t.step2Title,
      desc: t.step2Desc,
    },
    {
      icon: <FaTruckLoading className="h-8 w-8 text-orange-600 dark:text-orange-400" />,
      badge: "bg-orange-50 dark:bg-orange-900/20",
      title: t.step3Title,
      desc: t.step3Desc,
    },
  ];

  return (
    <section className="bg-white dark:bg-gray-800 py-16 border-t border-gray-200 dark:border-gray-700">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-red-600 dark:text-red-400 text-center mb-3">
          {t.eyebrow}
        </p>
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          {t.heading}
        </h2>
        <AnimatedFeatureSection variant="fade-up">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            {steps.map((step, index) => (
              <React.Fragment key={index}>
                <div className="animate-item flex flex-col items-center text-center hover:-translate-y-1 duration-300">
                  <div className={`flex-shrink-0 mb-4 flex h-20 w-20 items-center justify-center rounded-full ${step.badge}`}>
                    {step.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">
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
