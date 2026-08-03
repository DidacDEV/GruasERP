import { company } from "../lib/company";

// Sin reseñas reales todavía (empresa de reciente creación).
// En cuanto existan opiniones de clientes, sustituir por el listado real.
const ReviewsCarousel = () => {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 animate-fade-up delay-900">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Qué dicen nuestros clientes
        </h2>
        <div className="max-w-xl mx-auto text-center bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-8">
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Todavía no tenemos reseñas publicadas. Si confías en nosotros para tu próximo servicio,
            sé el primero en compartir tu experiencia.
          </p>
          <a
            href={company.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
          >
            Contarnos tu experiencia
          </a>
        </div>
      </div>
    </section>
  );
};

export default ReviewsCarousel;
