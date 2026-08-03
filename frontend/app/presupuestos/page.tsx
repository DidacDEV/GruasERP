import type { Metadata } from "next";
import { Suspense } from "react";
import PresupuestosContent from "./PresupuestosContent";

export const metadata: Metadata = {
  title: "Presupuestos - Grúas Sánfer",
  description: "Calcula el presupuesto de transporte de tu vehículo por kilómetro recorrido. Servicio en Linyola (Lleida), Cataluña, España e internacional.",
  keywords: "presupuesto grúa, presupuesto transporte de vehículos, precio por km, calculadora de presupuesto",
};

export default function Presupuestos() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <Suspense fallback={<div className="py-8 text-center">Cargando...</div>}>
        <PresupuestosContent />
      </Suspense>
    </div>
  );
}
