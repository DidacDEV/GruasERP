const FinalCTA = () => {
  return (
    <section className="bg-blue-600 text-white animate-fade-up delay-1050 py-12">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">
          ¿Necesitas ayuda ahora mismo?
        </h2>
        <p className="text-lg mb-8">
          Estamos disponibles 24/7 para asistirte en cualquier emergencia vial.
        </p>
        <a
          href="tel:697268822"
          className="bg-white text-blue-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors inline-block"
        >
          Llámanos ahora
        </a>
      </div>
    </section>
  );
};

export default FinalCTA;