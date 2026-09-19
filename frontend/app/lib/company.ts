// Datos reales de la empresa, centralizados para no duplicarlos en cada componente.
// Fuente: docs/company_information.md (rellenado por el propietario).

export const company = {
  name: "Grúas Sánfer",
  slogan: "24/365, don't stop.",
  founder: "Jorge Sánchez Campo",
  phoneDisplay: "682 41 53 69",
  phoneHref: "tel:+34682415369",
  whatsappHref: "https://wa.me/34682415369",
  email: "gruassanfer@gmail.com",
  address: {
    street: "C/ Clot de la Llacuna 1/8",
    postalCode: "25240",
    city: "Linyola",
    province: "Lleida",
    country: "España",
  },
  hoursShort: "24/365",
  hoursLong: "24 horas, 365 días al año",
  coverage: {
    areas: ["Cataluña", "Toda España", "Internacional"],
    note: "Sin límite de distancia",
  },
  paymentMethods: ["Efectivo", "Bizum", "Transferencia instantánea", "Seguro"],
  legal: {
    fiscalName: "Jorge Sánchez Campo",
    taxId: "43541586-X",
  },
  domain: "https://gruassanfer.com",
} as const;

// Tarifas usadas por la calculadora de presupuestos.
// Provisional: el propietario todavía no ha confirmado el precio por km, ajustar aquí cuando lo haga.
export const pricing = {
  transportPricePerKm: 0.9, // €/km
} as const;

export type ServiceInfo = {
  slug: string;
  title: string;
  shortDescription: string;
  whenNeeded: string;
  includes: string[];
  image: string;
};

// Los 5 servicios reales ofrecidos actualmente (docs/company_information.md).
export const services: ServiceInfo[] = [
  {
    slug: "auxilio-en-carretera",
    title: "Auxilio en carretera",
    shortDescription: "Ayuda inmediata para vehículos averiados en la vía.",
    whenNeeded: "Cuando tu vehículo sufre una avería y no puede continuar la marcha por sus propios medios.",
    includes: [
      "Desplazamiento hasta tu ubicación",
      "Diagnóstico básico de la avería",
      "Solución en el lugar cuando es posible",
    ],
    image: "/images/asistenciaencarretera.jpg",
  },
  {
    slug: "arranque-de-bateria",
    title: "Arranque por batería descargada",
    shortDescription: "Ponemos en marcha tu vehículo cuando la batería se ha quedado sin carga.",
    whenNeeded: "Cuando giras la llave y el vehículo no arranca por falta de batería.",
    includes: [
      "Cables de arranque profesionales",
      "Comprobación del estado de la batería",
      "Puesta en marcha en el propio lugar",
    ],
    image: "/images/arranquebateria.jpg",
  },
  {
    slug: "cambio-de-ruedas",
    title: "Cambio de ruedas",
    shortDescription: "Sustitución de ruedas directamente en carretera.",
    whenNeeded: "Cuando sufres un pinchazo o una rueda dañada que impide seguir circulando.",
    includes: [
      "Sustitución de la rueda dañada",
      "Herramientas adecuadas para tu vehículo",
      "Revisión rápida antes de continuar viaje",
    ],
    image: "/images/cambirodes.jpg",
  },
  {
    slug: "transporte-de-vehiculos",
    title: "Transporte de vehículos",
    shortDescription: "Trasladamos tu vehículo desde donde se encuentra hasta el destino que necesites.",
    whenNeeded: "Cuando tu vehículo no puede o no debe circular y necesita ser trasladado a otro lugar.",
    includes: [
      "Carga, transporte y descarga",
      "Automóviles, 4x4, motos, quads, furgonetas, furgones y maquinaria",
      "Hasta 3 vehículos simultáneos (2 en plataforma + 1 en cuchara)",
      "Hasta 7 metros de longitud y 3.500 kg en orden de marcha",
      "Cabina pet friendly, con espacio para hasta 2 acompañantes además del conductor",
    ],
    image: "/images/transportedevehiculos.jpg",
  },
  {
    slug: "baja-de-vehiculos",
    title: "Baja de vehículos",
    shortDescription: "Tramitamos la baja de tu vehículo y su traslado al punto autorizado.",
    whenNeeded: "Cuando necesitas dar de baja un vehículo y trasladarlo a un centro de reciclaje o destrucción.",
    includes: [
      "Tramitación de la baja del vehículo",
      "Traslado al punto autorizado de reciclaje o destrucción",
      "Gestión completa del proceso",
    ],
    image: "/images/bajadel-vehiculo.jpg",
  },
];
