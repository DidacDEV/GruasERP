import type { Metadata } from "next";
import ServicesView from "../../views/ServicesView";
import { pageAlternates } from "../../lib/i18n";

export const metadata: Metadata = {
  title: "Serveis de grua i auxili en carretera",
  description: "Auxili en carretera, arrencada de bateria, canvi de rodes, transport i baixa de vehicles. Grua 24 hores, 365 dies l'any, a Lleida i a tot Espanya.",
  alternates: pageAlternates("services", "ca"),
  keywords: "serveis de grua, auxili en carretera, transport de vehicles, canvi de rodes, arrencada de bateria, baixa de vehicles",
};

export default function Services() {
  return <ServicesView locale="ca" />;
}
