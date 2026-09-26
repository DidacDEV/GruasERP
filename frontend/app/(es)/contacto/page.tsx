import type { Metadata } from "next";
import ContactView from "../../views/ContactView";
import { company } from "../../lib/company";
import { pageAlternates } from "../../lib/i18n";

export const metadata: Metadata = {
  title: "Contacto: pide tu grúa 24 horas por WhatsApp",
  description: `Pide tu grúa o auxilio en carretera por WhatsApp o teléfono (${company.phoneDisplay}), correo o formulario. Atendemos 24 horas, 365 días al año, desde Linyola (Lleida).`,
  alternates: pageAlternates("contact", "es"),
  keywords: "contacto, teléfono de grúa, whatsapp grúa, solicitud de servicio, auxilio en carretera",
};

export default function Contact() {
  return <ContactView locale="es" />;
}
