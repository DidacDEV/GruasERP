'use client';

import { useState } from 'react';
import {
  FaTruckMoving,
  FaMapMarkerAlt,
  FaRoute,
  FaCalculator,
  FaWhatsapp,
  FaShieldAlt,
  FaMoneyBillWave,
  FaCheckCircle,
} from 'react-icons/fa';
import TransportQuoteForm from './TransportQuoteForm';
import { AnimatedFeatureSection } from '../components/AnimatedFeatureSection';
import { company, services } from '../lib/company';

type Tab = {
  id: string;
  label: string;
  icon: React.ReactNode;
  content: React.ReactNode;
};

// Pensado para añadir más pestañas de presupuesto (otros servicios) en el futuro.
const tabs: Tab[] = [
  {
    id: 'transporte-de-vehiculos',
    label: 'Transporte de vehículos',
    icon: <FaTruckMoving className="h-4 w-4" />,
    content: <TransportQuoteForm />,
  },
];

const steps = [
  {
    icon: FaMapMarkerAlt,
    title: '1. Indica las direcciones',
    description: 'Escribe dónde está el vehículo y a dónde lo quieres llevar. El autocompletado te ayuda a elegir la dirección exacta.',
  },
  {
    icon: FaRoute,
    title: '2. Calculamos la ruta',
    description: 'Obtenemos los kilómetros reales de la ruta al instante, sin necesidad de llamar.',
  },
  {
    icon: FaCalculator,
    title: '3. Ves el precio estimado',
    description: 'Te mostramos una estimación clara basada en el precio por kilómetro.',
  },
  {
    icon: FaWhatsapp,
    title: '4. Confirmamos contigo',
    description: 'Nos escribes por WhatsApp y cerramos los últimos detalles antes de salir.',
  },
];

const transportService = services.find((s) => s.slug === 'transporte-de-vehiculos');

const faqs = [
  {
    question: '¿El precio calculado es el precio final?',
    answer: 'No, es una estimación orientativa calculada a partir del precio por kilómetro. El importe final siempre se confirma contigo antes de iniciar el servicio.',
  },
  {
    question: '¿Qué vehículos podéis transportar?',
    answer: transportService
      ? `${transportService.includes.join('. ')}.`
      : 'Automóviles, 4x4, motos, quads, furgonetas, furgones y maquinaria.',
  },
  {
    question: '¿Hay límite de distancia?',
    answer: `No. Cobertura en ${company.coverage.areas.join(', ')} — ${company.coverage.note.toLowerCase()}.`,
  },
  {
    question: '¿Trabajáis con aseguradoras?',
    answer: 'Aceptamos servicios tramitados a través de tu compañía de seguros como una forma de pago más. También aceptamos ' + company.paymentMethods.join(', ').toLowerCase() + '.',
  },
];

export default function PresupuestosContent() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const active = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];

  return (
    <div>
      {/* Hero */}
      <div className="content-constrained pt-20 sm:pt-24 lg:pt-28 pb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white">
          Presupuesto de grúa y transporte de vehículos
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Calcula aquí una estimación para tu servicio. El precio final siempre se confirma contigo
          antes de realizar el trabajo.
        </p>
      </div>

      {/* Calculadora */}
      <div className="content-constrained pb-16">
        <div className="max-w-2xl mx-auto">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-700 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  tab.id === active.id
                    ? 'border-red-600 text-red-600 dark:text-red-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {active.content}
        </div>
      </div>

      {/* Cómo funciona */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <div className="content-constrained">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-10 text-center">
            Cómo funciona
          </h2>
          <AnimatedFeatureSection variant="fade-up">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div
                  key={step.title}
                  className="animate-item bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700/50 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-red-50 dark:bg-red-900/20 rounded-full">
                    <step.icon className="h-6 w-6 text-red-600 dark:text-red-400" />
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{step.description}</p>
                </div>
              ))}
            </div>
          </AnimatedFeatureSection>
        </div>
      </section>

      {/* Confianza y pagos */}
      <section className="py-16">
        <div className="content-constrained">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-10 text-center">
            Confianza de principio a fin
          </h2>
          <AnimatedFeatureSection variant="fade-up">
            <div className="grid gap-6 md:grid-cols-3">
              <div className="animate-item flex flex-col items-center text-center space-y-3 p-6">
                <div className="w-14 h-14 flex items-center justify-center bg-red-50 dark:bg-red-900/20 rounded-full">
                  <FaShieldAlt className="h-6 w-6 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Aceptamos pago por seguro</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Si tu servicio lo cubre tu seguro, lo aceptamos como forma de pago.
                </p>
              </div>

              <div className="animate-item flex flex-col items-center text-center space-y-3 p-6">
                <div className="w-14 h-14 flex items-center justify-center bg-red-50 dark:bg-red-900/20 rounded-full">
                  <FaMoneyBillWave className="h-6 w-6 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Varias formas de pago</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {company.paymentMethods.join(', ')}.
                </p>
              </div>

              <div className="animate-item flex flex-col items-center text-center space-y-3 p-6">
                <div className="w-14 h-14 flex items-center justify-center bg-red-50 dark:bg-red-900/20 rounded-full">
                  <FaCheckCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Sin sorpresas</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  El precio que ves aquí es orientativo: confirmamos el importe final contigo antes de empezar.
                </p>
              </div>
            </div>
          </AnimatedFeatureSection>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <div className="content-constrained">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-10 text-center">
            Preguntas frecuentes
          </h2>
          <AnimatedFeatureSection variant="fade-in">
            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="animate-item bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700/50 rounded-xl p-6 shadow-sm"
                >
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{faq.question}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{faq.answer}</p>
                </div>
              ))}
            </div>
          </AnimatedFeatureSection>
        </div>
      </section>

      {/* CTA final */}
      <section className="py-20 text-center">
        <div className="content-constrained">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            ¿Necesitas algo que no aparece aquí?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-xl mx-auto">
            Escríbenos por WhatsApp y te ayudamos a preparar el presupuesto que necesites.
          </p>
          <a
            href={company.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-8 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-all duration-200"
          >
            <FaWhatsapp className="h-5 w-5" /> Escríbenos: {company.phoneDisplay}
          </a>
        </div>
      </section>
    </div>
  );
}
