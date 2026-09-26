import type { Metadata } from "next";
import AboutView from "../../views/AboutView";
import { pageAlternates } from "../../lib/i18n";

export const metadata: Metadata = {
  title: "Empresa familiar de grues a Linyola (Lleida)",
  description: "Grúas Sánfer és una empresa familiar de grua i assistència en carretera a Linyola (Lleida). Tractem cada vehicle com si fos la nostra joia més preuada.",
  alternates: pageAlternates("about", "ca"),
  keywords: "qui som, empresa de grues, Linyola, Lleida, filosofia, empresa familiar",
};

export default function QuiSom() {
  return <AboutView locale="ca" />;
}
