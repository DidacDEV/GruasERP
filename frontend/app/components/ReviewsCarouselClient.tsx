'use client';

import { useEffect, useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaStar } from 'react-icons/fa';
import type { Locale } from '../lib/i18n';

const es = {
  previous: "Reseña anterior",
  next: "Reseña siguiente",
  goTo: "Ir a la reseña",
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    previous: "Ressenya anterior",
    next: "Ressenya següent",
    goTo: "Ves a la ressenya",
  },
};

type Review = {
  id: number;
  author_name: string;
  rating: number;
  comment: string;
  created_at: string;
};

const AUTOPLAY_INTERVAL_MS = 6000;

export default function ReviewsCarouselClient({ reviews, locale }: { reviews: Review[]; locale: Locale }) {
  const t = texts[locale];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const showControls = reviews.length > 1;

  // Avanza automáticamente cada pocos segundos; se detiene si el usuario interactúa con el carrusel.
  useEffect(() => {
    if (isPaused || !showControls) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused, showControls, reviews.length]);

  const goToPrevious = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  return (
    <div
      className="relative max-w-3xl mx-auto"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="overflow-hidden rounded-lg">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {reviews.map((review) => (
            <div key={review.id} className="w-full shrink-0 px-1">
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 min-h-[180px] flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar
                        key={star}
                        className={`h-4 w-4 ${star <= review.rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">&ldquo;{review.comment}&rdquo;</p>
                </div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{review.author_name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showControls && (
        <>
          <button
            type="button"
            onClick={goToPrevious}
            aria-label={t.previous}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 hidden sm:flex items-center justify-center h-9 w-9 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 shadow"
          >
            <FaChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label={t.next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 hidden sm:flex items-center justify-center h-9 w-9 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 shadow"
          >
            <FaChevronRight className="h-4 w-4" />
          </button>

          <div className="flex justify-center gap-2 mt-4">
            {reviews.map((review, index) => (
              <button
                key={review.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`${t.goTo} ${index + 1}`}
                aria-current={index === activeIndex}
                className={`h-2 rounded-full transition-all ${
                  index === activeIndex ? 'w-6 bg-red-600' : 'w-2 bg-gray-300 dark:bg-gray-600'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
