import type { IconType } from "react-icons";
import { FaCarBattery, FaRecycle, FaRoad, FaTruck } from "react-icons/fa";
import { GiCarWheel } from "react-icons/gi";

// Icono de cada servicio (por su slug de app/lib/company.ts), el mismo en toda la web para que un
// servicio se reconozca de un vistazo: portada, /servicios y la página de cada servicio. Antes era
// una lista repetida en cada componente que dependía del orden de `services`.
export const serviceIcons: Record<string, IconType> = {
  "auxilio-en-carretera": FaRoad,
  "arranque-de-bateria": FaCarBattery,
  "cambio-de-ruedas": GiCarWheel,
  "transporte-de-vehiculos": FaTruck,
  "baja-de-vehiculos": FaRecycle,
};
