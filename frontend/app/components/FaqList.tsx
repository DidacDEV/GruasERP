import type { Faq } from "../lib/company";

type Props = {
  faqs: Faq[];
};

// Preguntas frecuentes con el mismo aspecto en toda la web (portada, presupuestos y páginas de
// servicio). La clase "animate-item" solo sirve para que AnimatedFeatureSection las anime cuando la
// lista va dentro de una; fuera de ella no hace nada.
export default function FaqList({ faqs }: Props) {
  return (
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
  );
}
