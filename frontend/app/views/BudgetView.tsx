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
import TransportQuoteForm from '../components/TransportQuoteForm';
import { AnimatedFeatureSection } from '../components/AnimatedFeatureSection';
import FaqList from '../components/FaqList';
import { company, companyTexts, getServices, pricing, type Faq } from '../lib/company';
import { formatNumber, type Locale } from '../lib/i18n';

// Página "Presupuestos" (/presupuestos y /ca/pressupostos): la calculadora y cómo funciona.

const es = {
  heading: 'Presupuesto de grúa y transporte de vehículos',
  intro:
    'Calcula aquí una estimación para tu servicio. El precio final siempre se confirma contigo antes de realizar el trabajo.',
  howItWorks: 'Cómo funciona',
  steps: [
    {
      title: '1. Indica las direcciones',
      description:
        'Escribe dónde está el vehículo y a dónde lo quieres llevar. El autocompletado te ayuda a elegir la dirección exacta.',
    },
    {
      title: '2. Calculamos la ruta',
      description: `Obtenemos al instante los kilómetros reales del recorrido de la grúa, que sale de ${company.address.city} y vuelve allí.`,
    },
    {
      title: '3. Ves el precio estimado',
      description: 'Te mostramos el precio y cada tramo del recorrido: sin cargar y con tu vehículo cargado.',
    },
    {
      title: '4. Confirmamos contigo',
      description: 'Nos escribes por WhatsApp y cerramos los últimos detalles antes de salir.',
    },
  ],
  trust: 'Confianza de principio a fin',
  insuranceTitle: 'Aceptamos pago por seguro',
  insuranceText: 'Si tu servicio lo cubre tu seguro, lo aceptamos como forma de pago.',
  paymentTitle: 'Varias formas de pago',
  noSurprisesTitle: 'Sin sorpresas',
  noSurprisesText:
    'El precio que ves aquí es orientativo: confirmamos el importe final contigo antes de empezar.',
  faqsHeading: 'Preguntas frecuentes',
  howPriceQuestion: '¿Cómo se calcula el precio?',
  howPriceAnswer: (emptyPrice: string, loadedPrice: string) =>
    `La grúa sale de ${company.address.city}, va a recoger tu vehículo, lo lleva a la entrega y vuelve a ${company.address.city}. Los kilómetros sin cargar (hasta la recogida y la vuelta desde la entrega) cuestan ${emptyPrice} €/km, y los kilómetros con tu vehículo cargado, ${loadedPrice} €/km.`,
  finalPriceQuestion: '¿El precio calculado es el precio final?',
  finalPriceAnswer:
    'No, es una estimación orientativa. El importe final siempre se confirma contigo antes de iniciar el servicio.',
  vehiclesQuestion: '¿Qué vehículos podéis transportar?',
  distanceQuestion: '¿Hay límite de distancia?',
  distanceAnswer: (areas: string, note: string) => `No. Cobertura en ${areas} — ${note}.`,
  insuranceQuestion: '¿Trabajáis con aseguradoras?',
  insuranceAnswer:
    'Aceptamos servicios tramitados a través de tu compañía de seguros como una forma de pago más. También aceptamos efectivo, Bizum y transferencia instantánea.',
  needSomethingElse: '¿Necesitas algo que no aparece aquí?',
  needSomethingElseText: 'Escríbenos por WhatsApp y te ayudamos a preparar el presupuesto que necesites.',
  writeUs: 'Escríbenos',
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    heading: 'Pressupost de grua i transport de vehicles',
    intro:
      "Calcula aquí una estimació per al teu servei. El preu final sempre es confirma amb tu abans de fer la feina.",
    howItWorks: 'Com funciona',
    steps: [
      {
        title: '1. Indica les adreces',
        description:
          "Escriu on és el vehicle i on el vols portar. L'autocompletat t'ajuda a triar l'adreça exacta.",
      },
      {
        title: '2. Calculem la ruta',
        description: `Obtenim a l'instant els quilòmetres reals del recorregut de la grua, que surt de ${company.address.city} i hi torna.`,
      },
      {
        title: '3. Veus el preu estimat',
        description: 'Et mostrem el preu i cada tram del recorregut: sense carregar i amb el teu vehicle carregat.',
      },
      {
        title: '4. Ho confirmem amb tu',
        description: 'Ens escrius per WhatsApp i tanquem els últims detalls abans de sortir.',
      },
    ],
    trust: 'Confiança de principi a fi',
    insuranceTitle: "Acceptem el pagament per l'assegurança",
    insuranceText: "Si el teu servei el cobreix l'assegurança, l'acceptem com a forma de pagament.",
    paymentTitle: 'Diverses formes de pagament',
    noSurprisesTitle: 'Sense sorpreses',
    noSurprisesText:
      "El preu que veus aquí és orientatiu: confirmem l'import final amb tu abans de començar.",
    faqsHeading: 'Preguntes freqüents',
    howPriceQuestion: 'Com es calcula el preu?',
    howPriceAnswer: (emptyPrice: string, loadedPrice: string) =>
      `La grua surt de ${company.address.city}, va a recollir el teu vehicle, el porta a l'entrega i torna a ${company.address.city}. Els quilòmetres sense carregar (fins a la recollida i la tornada des de l'entrega) costen ${emptyPrice} €/km, i els quilòmetres amb el teu vehicle carregat, ${loadedPrice} €/km.`,
    finalPriceQuestion: 'El preu calculat és el preu final?',
    finalPriceAnswer:
      "No, és una estimació orientativa. L'import final sempre es confirma amb tu abans de començar el servei.",
    vehiclesQuestion: 'Quins vehicles podeu transportar?',
    distanceQuestion: 'Hi ha límit de distància?',
    distanceAnswer: (areas: string, note: string) => `No. Cobertura a ${areas} — ${note}.`,
    insuranceQuestion: 'Treballeu amb asseguradores?',
    insuranceAnswer:
      "Acceptem serveis tramitats a través de la teva companyia d'assegurances com una forma de pagament més. També acceptem efectiu, Bizum i transferència instantània.",
    needSomethingElse: 'Necessites alguna cosa que no apareix aquí?',
    needSomethingElseText: "Escriu-nos per WhatsApp i t'ajudem a preparar el pressupost que necessitis.",
    writeUs: 'Escriu-nos',
  },
};

const stepIcons = [FaMapMarkerAlt, FaRoute, FaCalculator, FaWhatsapp];

export default function BudgetView({ locale }: { locale: Locale }) {
  const t = texts[locale];
  const { coverageAreas, coverageNote, paymentMethods } = companyTexts[locale];
  const transportService = getServices(locale).find((s) => s.id === 'transporte-de-vehiculos');

  const faqs: Faq[] = [
    {
      question: t.howPriceQuestion,
      answer: t.howPriceAnswer(
        formatNumber(pricing.emptyPricePerKm, locale, 2),
        formatNumber(pricing.loadedPricePerKm, locale, 2)
      ),
    },
    { question: t.finalPriceQuestion, answer: t.finalPriceAnswer },
    { question: t.vehiclesQuestion, answer: transportService ? `${transportService.includes.join('. ')}.` : '' },
    { question: t.distanceQuestion, answer: t.distanceAnswer(coverageAreas.join(', '), coverageNote.toLowerCase()) },
    { question: t.insuranceQuestion, answer: t.insuranceAnswer },
  ];

  // Pensado para añadir más pestañas de presupuesto (otros servicios) en el futuro.
  const tabs = [
    {
      id: 'transporte-de-vehiculos',
      label: transportService?.title ?? '',
      icon: <FaTruckMoving className="h-4 w-4" />,
      content: <TransportQuoteForm locale={locale} />,
    },
  ];
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const active = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];

  return (
    <div>
      {/* Hero */}
      <div className="content-constrained pt-20 sm:pt-24 lg:pt-28 pb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white">{t.heading}</h1>
        <p className="text-center text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">{t.intro}</p>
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
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-10 text-center">{t.howItWorks}</h2>
          <AnimatedFeatureSection variant="fade-up">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {t.steps.map((step, index) => {
                const StepIcon = stepIcons[index];
                return (
                  <div
                    key={step.title}
                    className="animate-item bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700/50 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-red-50 dark:bg-red-900/20 rounded-full">
                      <StepIcon className="h-6 w-6 text-red-600 dark:text-red-400" />
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{step.description}</p>
                  </div>
                );
              })}
            </div>
          </AnimatedFeatureSection>
        </div>
      </section>

      {/* Confianza y pagos */}
      <section className="py-16">
        <div className="content-constrained">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-10 text-center">{t.trust}</h2>
          <AnimatedFeatureSection variant="fade-up">
            <div className="grid gap-6 md:grid-cols-3">
              <div className="animate-item flex flex-col items-center text-center space-y-3 p-6">
                <div className="w-14 h-14 flex items-center justify-center bg-red-50 dark:bg-red-900/20 rounded-full">
                  <FaShieldAlt className="h-6 w-6 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{t.insuranceTitle}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{t.insuranceText}</p>
              </div>

              <div className="animate-item flex flex-col items-center text-center space-y-3 p-6">
                <div className="w-14 h-14 flex items-center justify-center bg-red-50 dark:bg-red-900/20 rounded-full">
                  <FaMoneyBillWave className="h-6 w-6 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{t.paymentTitle}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{paymentMethods.join(', ')}.</p>
              </div>

              <div className="animate-item flex flex-col items-center text-center space-y-3 p-6">
                <div className="w-14 h-14 flex items-center justify-center bg-red-50 dark:bg-red-900/20 rounded-full">
                  <FaCheckCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{t.noSurprisesTitle}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{t.noSurprisesText}</p>
              </div>
            </div>
          </AnimatedFeatureSection>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <div className="content-constrained">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-10 text-center">{t.faqsHeading}</h2>
          <AnimatedFeatureSection variant="fade-in">
            <FaqList faqs={faqs} />
          </AnimatedFeatureSection>
        </div>
      </section>

      {/* CTA final */}
      <section className="py-20 text-center">
        <div className="content-constrained">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t.needSomethingElse}</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-xl mx-auto">{t.needSomethingElseText}</p>
          <a
            href={company.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-8 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-all duration-200"
          >
            <FaWhatsapp className="h-5 w-5" /> {t.writeUs}: {company.phoneDisplay}
          </a>
        </div>
      </section>
    </div>
  );
}
