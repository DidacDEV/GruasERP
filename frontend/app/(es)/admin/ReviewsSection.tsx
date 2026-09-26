'use client';

import { useEffect, useState } from 'react';
import { FaStar, FaTrash } from 'react-icons/fa';
import { useAdminApi } from './useAdminApi';

type Review = {
  id: number;
  author_name: string;
  rating: number;
  comment: string;
  is_published: boolean;
  created_at: string;
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' });
}

type Props = {
  authHeader: string;
  onUnauthorized: () => void;
};

export default function ReviewsSection({ authHeader, onUnauthorized }: Props) {
  const apiFetch = useAdminApi(authHeader, onUnauthorized);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await apiFetch('/admin/reviews');
      setReviews(await res.json());
    } catch {
      setError('No se pudieron cargar las reseñas. El backend parece estar apagado.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const togglePublished = async (review: Review) => {
    const res = await apiFetch(`/admin/reviews/${review.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_published: !review.is_published }),
    });
    if (res.ok) {
      const updated = await res.json();
      setReviews((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
    }
  };

  const deleteReview = async (review: Review) => {
    if (!confirm(`¿Eliminar la reseña de ${review.author_name}? Esta acción no se puede deshacer.`)) return;
    const res = await apiFetch(`/admin/reviews/${review.id}`, { method: 'DELETE' });
    if (res.ok) {
      setReviews((prev) => prev.filter((r) => r.id !== review.id));
    }
  };

  return (
    <section>
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">Reseñas ({reviews.length})</h2>
      {/* La portada se guarda en caché y se regenera cada 10 minutos (export const revalidate en
          app/(es)/page.tsx y app/ca/page.tsx): avisarlo evita pensar que publicar no ha funcionado. */}
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        Al publicar u ocultar una reseña, la portada tarda hasta 10 minutos en cambiar.
      </p>

      {isLoading && <p className="text-gray-500 dark:text-gray-400">Cargando...</p>}
      {error && <p className="text-red-600 dark:text-red-400 text-sm mb-4">{error}</p>}

      {!isLoading && reviews.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">Todavía no hay ninguna reseña.</p>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-4"
            >
              <div>
                <div className="flex gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      className={`h-4 w-4 ${star <= review.rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
                    />
                  ))}
                </div>
                <p className="text-gray-900 dark:text-white font-medium">{review.author_name}</p>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{review.comment}</p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{formatDate(review.created_at)}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full ${
                    review.is_published
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                      : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                  }`}
                >
                  {review.is_published ? 'Publicada' : 'Sin publicar'}
                </span>
                <button
                  onClick={() => togglePublished(review)}
                  className="text-sm font-medium text-red-600 dark:text-red-400 hover:underline"
                >
                  {review.is_published ? 'Ocultar' : 'Publicar'}
                </button>
                <button
                  onClick={() => deleteReview(review)}
                  title="Eliminar reseña"
                  className="text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                >
                  <FaTrash className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
