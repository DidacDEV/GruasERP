import { company } from "../lib/company";

const FinalCTA = () => {
  return (
    <section className="bg-red-600 text-white animate-fade-up delay-1050 py-16">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">
          ¿Necesitas ayuda ahora mismo?
        </h2>
        <p className="text-lg mb-8">
          Estamos disponibles {company.hoursShort} para asistirte en cualquier emergencia vial.
        </p>
        <a
          href={company.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-red-600 hover:bg-gray-100 hover:scale-105 font-semibold py-3 px-8 rounded-lg transition-colors duration-300 inline-block"
        >
          Escríbenos por WhatsApp
        </a>
      </div>
    </section>
  );
};

export default FinalCTA;