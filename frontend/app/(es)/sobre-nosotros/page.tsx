import type { Metadata } from "next";
import AboutView from "../../views/AboutView";
import { pageAlternates } from "../../lib/i18n";

export const metadata: Metadata = {
  title: "Empresa familiar de grúas en Linyola (Lleida)",
  description: "Grúas Sánfer es una empresa familiar de grúa y asistencia en carretera en Linyola (Lleida). Tratamos cada vehículo como si fuera nuestra joya más preciada.",
  alternates: pageAlternates("about", "es"),
  keywords: "sobre nosotros, empresa de grúas, Linyola, Lleida, filosofía empresarial, servicio familiar",
};

export default function AboutUs() {
  return <AboutView locale="es" />;
}
