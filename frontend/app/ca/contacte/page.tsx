import type { Metadata } from "next";
import ContactView from "../../views/ContactView";
import { company } from "../../lib/company";
import { pageAlternates } from "../../lib/i18n";

export const metadata: Metadata = {
  title: "Contacte: demana la teva grua 24 hores per WhatsApp",
  description: `Demana la teva grua o auxili en carretera per WhatsApp o telèfon (${company.phoneDisplay}), correu o formulari. Atenem 24 hores, 365 dies l'any, des de Linyola (Lleida).`,
  alternates: pageAlternates("contact", "ca"),
  keywords: "contacte, telèfon de grua, whatsapp grua, sol·licitud de servei, auxili en carretera",
};

export default function Contacte() {
  return <ContactView locale="ca" />;
}
