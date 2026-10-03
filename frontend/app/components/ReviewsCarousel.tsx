import { FaGoogle } from 'react-icons/fa';
import { API_URL } from '../lib/api';
import { company } from '../lib/company';
import type { Locale } from '../lib/i18n';
import ReviewsCarouselClient from './ReviewsCarouselClient';
import { AnimatedFeatureSection } from './AnimatedFeatureSection';

// El texto se dirige a cualquier cliente, no solo a los contentos: Google prohíbe pedir reseñas
// solo a quien ha quedado satisfecho (docs/seo.md, "Paso 2. Reseñas").
const es = {
  eyebrow: "Opiniones",
  heading: "Qué dicen nuestros clientes",
  googleIntro:
    "¿Ya has contado con nosotros? Cuéntanos qué tal en Google: tu opinión ayuda a otros conductores de la zona a encontrarnos.",
  googleButton: "Déjanos tu reseña en Google",
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    eyebrow: "Opinions",
    heading: "Què diuen els nostres clients",
    googleIntro:
      "Ja has comptat amb nosaltres? Explica'ns com ha anat a Google: la teva opinió ajuda altres conductors de la zona a trobar-nos.",
    googleButton: "Deixa'ns la teva ressenya a Google",
  },
};

type Review = {
  id: number;
  author_name: string;
  rating: number;
  comment: string;
  created_at: string;
};

// La portada se regenera cada 10 minutos (export const revalidate en app/(es)/page.tsx y
// app/ca/page.tsx), y esta petición es la que la hace depender del backend. Con un límite de tiempo,
// un backend lento o caído no deja la regeneración (ni el `npm run build`) esperando: pasado este
// tiempo sale sin reseñas.
const REVIEWS_TIMEOUT_MS = 3000;

async function getPublishedReviews(): Promise<Review[]> {
  try {
    // Sin `cache: 'no-store'`: esa opción obligaba a generar la portada en cada visita.
    const res = await fetch(`${API_URL}/reviews`, {
      signal: AbortSignal.timeout(REVIEWS_TIMEOUT_MS),
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    // El backend puede no estar disponible (p. ej. en un entorno sin API desplegada todavía).
    return [];
  }
}

// Desde el 2026-10-03, las reseñas se piden en la ficha de Google (company.reviewUrl) en vez de con un
// formulario de la web: las de la web no cuentan para salir en Google Maps. El carrusel solo sale si
// hay reseñas de la web publicadas en /admin. Son las mismas en los dos idiomas: se enseñan tal como
// las escribió cada cliente.
const ReviewsCarousel = async ({ locale }: { locale: Locale }) => {
  const reviews = await getPublishedReviews();
  const t = texts[locale];

  return (
    // id="resenas": hasta el 2026-10-03, el mensaje de "Pedir reseña por WhatsApp" de /admin llevaba
    // aquí; se mantiene para que esos enlaces sigan funcionando. scroll-mt-16 deja el título por debajo
    // de la barra de navegación fija.
    <section id="resenas" className="py-16 scroll-mt-16 bg-gray-50 dark:bg-gray-900">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-red-600 dark:text-red-400 text-center mb-3">
          {t.eyebrow}
        </p>
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          {t.heading}
        </h2>

        <AnimatedFeatureSection variant="fade-up">
          <div className="animate-item">
            {reviews.length > 0 && (
              <div className="mb-10">
                <ReviewsCarouselClient reviews={reviews} locale={locale} />
              </div>
            )}

            <div className="max-w-xl mx-auto text-center">
              <p className="text-gray-600 dark:text-gray-300 mb-6">{t.googleIntro}</p>
              <a
                href={company.reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400"
              >
                <FaGoogle className="h-5 w-5" />
                {t.googleButton}
              </a>
            </div>
          </div>
        </AnimatedFeatureSection>
      </div>
    </section>
  );
};

export default ReviewsCarousel;
