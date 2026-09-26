import type { Metadata } from "next";
import HomeView from "../views/HomeView";
import { company } from "../lib/company";
import { pageAlternates } from "../lib/i18n";

// Igual que la portada en castellano: se regenera como mucho cada 10 minutos (ISR) con las reseñas.
export const revalidate = 600;

export const metadata: Metadata = {
  title: `Grua 24 hores a Lleida i auxili en carretera | ${company.name}`,
  description: `Grua 24 h des de Linyola (Lleida) a tot Espanya: auxili en carretera, arrencada de bateria, canvi de rodes i transport de vehicles. WhatsApp ${company.phoneDisplay}.`,
  alternates: pageAlternates("home", "ca"),
  keywords: "grua, auxili en carretera, transport de vehicles, canvi de rodes, arrencada de bateria, baixa de vehicles, Linyola, Lleida, Catalunya",
};

export default function Home() {
  return <HomeView locale="ca" />;
}
