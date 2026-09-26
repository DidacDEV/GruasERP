import type { Metadata } from "next";
import ServicesView from "../../views/ServicesView";
import { pageAlternates } from "../../lib/i18n";

export const metadata: Metadata = {
  title: "Servicios de grúa y auxilio en carretera",
  description: "Auxilio en carretera, arranque de batería, cambio de ruedas, transporte y baja de vehículos. Grúa 24 horas, 365 días al año, en Lleida y toda España.",
  alternates: pageAlternates("services", "es"),
  keywords: "servicios de grúa, auxilio en carretera, transporte de vehículos, cambio de ruedas, arranque de batería, baja de vehículos",
};

export default function Services() {
  return <ServicesView locale="es" />;
}
