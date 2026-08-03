import { MdAccessTime, MdFavorite, MdPlace, MdFlashOn } from "react-icons/md";

const TrustBar = () => {
  return (
    <section className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-center">
          {/* 24/365 */}
          <div className="flex flex-col items-center space-y-3 hover:scale-105 transition-transform duration-300">
            <MdAccessTime className="h-8 w-8 text-red-600 dark:text-red-400" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">24/365</h3>
            <p className="text-gray-600 dark:text-gray-300">Disponibles siempre</p>
          </div>
          {/* Cuidado */}
          <div className="flex flex-col items-center space-y-3 hover:scale-105 transition-transform duration-300">
            <MdFavorite className="h-8 w-8 text-amber-400" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Trato cercano</h3>
            <p className="text-gray-600 dark:text-gray-300">Tu vehículo, nuestra joya</p>
          </div>
          {/* Cobertura */}
          <div className="flex flex-col items-center space-y-3 hover:scale-105 transition-transform duration-300">
            <MdPlace className="h-8 w-8 text-green-600 dark:text-green-400" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Cobertura total</h3>
            <p className="text-gray-600 dark:text-gray-300">Cataluña, España e internacional</p>
          </div>
          {/* Respuesta rápida */}
          <div className="flex flex-col items-center space-y-3 hover:scale-105 transition-transform duration-300">
            <MdFlashOn className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Respuesta rápida</h3>
            <p className="text-gray-600 dark:text-gray-300">Llegamos pronto</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBar;