import type { Metadata } from "next";
import BudgetView from "../../views/BudgetView";
import { pageAlternates } from "../../lib/i18n";

export const metadata: Metadata = {
  title: "Presupuesto de grúa y transporte de vehículos",
  description: "Calcula al momento el precio orientativo del transporte de tu vehículo en grúa según los kilómetros reales de la ruta. Desde Linyola (Lleida) a toda España.",
  alternates: pageAlternates("budget", "es"),
  keywords: "presupuesto grúa, presupuesto transporte de vehículos, precio por km, calculadora de presupuesto",
};

export default function Presupuestos() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <BudgetView locale="es" />
    </div>
  );
}
