import { FaStar } from 'react-icons/fa';
import { API_URL } from '../lib/api';
import ReviewForm from './ReviewForm';

type Review = {
  id: number;
  author_name: string;
  rating: number;
  comment: string;
  created_at: string;
};

async function getPublishedReviews(): Promise<Review[]> {
  try {
    const res = await fetch(`${API_URL}/reviews`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    // El backend puede no estar disponible (p. ej. en un entorno sin API desplegada todavía).
    return [];
  }
}

const ReviewsCarousel = async () => {
  const reviews = await getPublishedReviews();

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 animate-fade-up delay-900">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Qué dicen nuestros clientes
        </h2>

        {reviews.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-10">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6"
              >
                <div className="flex gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      className={`h-4 w-4 ${star <= review.rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
                    />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4">&ldquo;{review.comment}&rdquo;</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{review.author_name}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-600 dark:text-gray-300 mb-10 max-w-xl mx-auto">
            Todavía no tenemos reseñas publicadas. Si confías en nosotros para tu próximo servicio,
            sé el primero en compartir tu experiencia.
          </p>
        )}

        <ReviewForm />
      </div>
    </section>
  );
};

export default ReviewsCarousel;
