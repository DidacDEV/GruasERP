import type { Metadata } from "next";
import { Suspense } from "react";
import PresupuestosContent from "./PresupuestosContent";

export const metadata: Metadata = {
  title: "Presupuesto de grúa y transporte de vehículos",
  description: "Calcula al momento el precio orientativo del transporte de tu vehículo en grúa según los kilómetros reales de la ruta. Desde Linyola (Lleida) a toda España.",
  alternates: { canonical: "/presupuestos" },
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
