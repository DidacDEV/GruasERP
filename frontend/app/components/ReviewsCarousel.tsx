import { API_URL } from '../lib/api';
import type { Locale } from '../lib/i18n';
import ReviewForm from './ReviewForm';
import ReviewsCarouselClient from './ReviewsCarouselClient';
import { AnimatedFeatureSection } from './AnimatedFeatureSection';

const es = {
  eyebrow: "Opiniones",
  heading: "Qué dicen nuestros clientes",
  noReviews:
    "Todavía no tenemos reseñas publicadas. Si confías en nosotros para tu próximo servicio, sé el primero en compartir tu experiencia.",
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    eyebrow: "Opinions",
    heading: "Què diuen els nostres clients",
    noReviews:
      "Encara no tenim ressenyes publicades. Si confies en nosaltres per al teu proper servei, sigues el primer a compartir la teva experiència.",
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

// Las reseñas son las mismas en los dos idiomas: se enseñan tal como las escribió cada cliente.
const ReviewsCarousel = async ({ locale }: { locale: Locale }) => {
  const reviews = await getPublishedReviews();
  const t = texts[locale];

  return (
    // id="resenas": a esta sección lleva el enlace del mensaje "Pedir reseña por WhatsApp" de /admin
    // (company.reviewUrl). scroll-mt-16 deja el título por debajo de la barra de navegación fija.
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
            {reviews.length > 0 ? (
              <div className="mb-10">
                <ReviewsCarouselClient reviews={reviews} locale={locale} />
              </div>
            ) : (
              <p className="text-center text-gray-600 dark:text-gray-300 mb-10 max-w-xl mx-auto">{t.noReviews}</p>
            )}

            <ReviewForm locale={locale} />
          </div>
        </AnimatedFeatureSection>
      </div>
    </section>
  );
};

export default ReviewsCarousel;
