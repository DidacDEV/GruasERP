'use client';

import { useRef } from "react";

const ReviewsCarousel = () => {
  const reviews = [
    {
      name: "Juan Pérez",
      rating: 5,
      text: '"Servicio rápido y profesional. Me ayudaron en menos de 30 minutos."',
    },
    {
      name: "María López",
      rating: 5,
      text: '"Trato amable y precios justos. Volveré a llamar si lo necesito."',
    },
    {
      name: "Carlos Ruiz",
      rating: 4,
      text: '"Buena atención, aunque tuve que esperar un poco más de lo esperado."',
    },
  ];

  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scrollLeft = () => {
    const el = scrollRef.current;
    if (el) {
      el.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    const el = scrollRef.current;
    if (el) {
      el.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 animate-fade-up delay-900">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Qué dicen nuestros clientes
        </h2>
        <div className="relative">
          <div
            ref={scrollRef}
            className="overflow-x-hidden pb-4"
          >
            <div className="flex space-x-4 snap-x snap-mandatory">
              {reviews.map((r, idx) => (
                <div
                  key={idx}
                  className="flex-shrink-0 w-[300px] shrink-0 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 snap-center hover:-translate-y-1 hover:shadow-md duration-300"
                >
                  <div className="flex items-center mb-3">
                    {/* Avatar placeholder */}
                    <div className="h-10 w-10 bg-gray-300 rounded-full mr-3"></div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {r.name}
                      </h3>
                      <div className="flex space-x-1 text-amber-400">
                        {Array.from({ length: 5 }, (_, i) =>
                          i < r.rating ? (
                            <span key={i}>★</span>
                          ) : (
                            <span key={i}>☆</span>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 italic">
                    {r.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
          {/* Scroll indicators */}
          <div className="mt-4 flex justify-center space-x-2">
            {[...Array(reviews.length)].map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 ${
                  i === 0 ? "bg-red-600" : "bg-red-200"
                } rounded-full`}
              />
            ))}
          </div>
          {/* Arrow buttons */}
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-gray-800/80 hover:bg-white/90 dark:hover:bg-gray-800/90 rounded-full p-2 shadow-lg z-10"
            aria-label="Scroll left"
          >
            <svg className="h-5 w-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-gray-800/80 hover:bg-white/90 dark:hover:bg-gray-800/90 rounded-full p-2 shadow-lg z-10"
            aria-label="Scroll right"
          >
            <svg className="h-5 w-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ReviewsCarousel;