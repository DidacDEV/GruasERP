import type { Metadata } from "next";
import HomeView from "../views/HomeView";
import { company } from "../lib/company";
import { pageAlternates } from "../lib/i18n";

// La portada se guarda ya hecha y se regenera como mucho cada 10 minutos (ISR), en vez de
// generarse en cada visita: así carga al instante y no depende de que el backend responda. Lo único
// que cambia es la lista de reseñas (ReviewsCarousel.tsx), que por eso tarda hasta 10 minutos en
// reflejar lo que se publica en /admin. Tiene que ser un número escrito tal cual (no 10 * 60).
export const revalidate = 600;

// La portada está en el mismo segmento que el layout, así que su plantilla de título
// ("%s | Grúas Sánfer") no se le aplica: aquí el título se escribe completo, marca incluida.
export const metadata: Metadata = {
  title: `Grúa 24 horas en Lleida y auxilio en carretera | ${company.name}`,
  description: `Grúa 24h desde Linyola (Lleida) a toda España: auxilio en carretera, arranque de batería, cambio de ruedas y transporte de vehículos. WhatsApp ${company.phoneDisplay}.`,
  alternates: pageAlternates("home", "es"),
  keywords: "grúa, auxilio en carretera, transporte de vehículos, cambio de ruedas, arranque de batería, baja de vehículos, Linyola, Lleida, Cataluña",
};

export default function Home() {
  return <HomeView locale="es" />;
}
