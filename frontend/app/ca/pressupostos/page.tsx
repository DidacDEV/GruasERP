import type { Metadata } from "next";
import BudgetView from "../../views/BudgetView";
import { pageAlternates } from "../../lib/i18n";

export const metadata: Metadata = {
  title: "Pressupost de grua i transport de vehicles",
  description: "Calcula al moment el preu orientatiu del transport del teu vehicle en grua segons els quilòmetres reals de la ruta. Des de Linyola (Lleida) a tot Espanya.",
  alternates: pageAlternates("budget", "ca"),
  keywords: "pressupost grua, pressupost transport de vehicles, preu per km, calculadora de pressupost",
};

export default function Pressupostos() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <BudgetView locale="ca" />
    </div>
  );
}
