// Datos reales de la empresa, centralizados para no duplicarlos en cada componente.
// Fuente: docs/company_information.md (rellenado por el propietario).

// Dominio de la web (en funcionamiento desde el 2026-09-25). Las URLs canónicas, el sitemap, el
// robots.txt, las vistas previas al compartir y los datos estructurados salen de aquí.
const domain = "https://gruassanfer.es";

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
  domain,
  // Dónde se pide la reseña a los clientes (botón "Pedir reseña por WhatsApp" de /admin). De
  // momento, el formulario de reseñas de la portada. Cuando exista la ficha de Google, poner aquí
  // su enlace para escribir una reseña: las reseñas de Google son las que cuentan para salir en Maps.
  reviewUrl: `${domain}/#resenas`,
} as const;

// Tarifas usadas por la calculadora de presupuestos.
// Provisional: el propietario todavía no ha confirmado el precio por km, ajustar aquí cuando lo haga.
export const pricing = {
  transportPricePerKm: 0.9, // €/km
} as const;

export type Faq = {
  question: string;
  answer: string;
};

export type TownGroup = {
  comarca: string;
  towns: string[];
};

// Poblaciones que se nombran en la portada (CoverageArea.tsx), agrupadas por comarca. Jorge trabaja
// en cualquier sitio y dejó elegir la lista (2026-09-25): las capitales de comarca de Lleida y sus
// pueblos más grandes, más los cercanos de Aragón. No conviene alargarla mucho: Google trata las
// listas largas de pueblos como relleno de palabras clave (spam) y puede bajar la página.
export const townGroups: TownGroup[] = [
  {
    comarca: "Pla d'Urgell",
    towns: ["Linyola", "Mollerussa", "Bellvís", "Golmés", "Bell-lloc d'Urgell", "Torregrossa", "el Palau d'Anglesola", "Ivars d'Urgell", "Vila-sana", "Miralcamp"],
  },
  {
    comarca: "Segrià",
    towns: ["Lleida", "Alcarràs", "Almacelles", "Alpicat", "Torrefarrera", "Rosselló", "Alguaire", "Almenar", "Aitona", "Seròs"],
  },
  { comarca: "Noguera", towns: ["Balaguer", "Artesa de Segre", "Ponts", "Térmens", "Albesa", "Bellcaire d'Urgell", "Vallfogona de Balaguer"] },
  { comarca: "Urgell", towns: ["Tàrrega", "Bellpuig", "Agramunt", "Verdú", "Castellserà", "Anglesola"] },
  { comarca: "Garrigues", towns: ["Les Borges Blanques", "Juneda", "Arbeca", "Castelldans"] },
  { comarca: "Segarra", towns: ["Cervera", "Guissona", "Torà"] },
  { comarca: "Solsonès", towns: ["Solsona"] },
  { comarca: "Alt Urgell", towns: ["La Seu d'Urgell", "Oliana"] },
  { comarca: "Pallars Jussà", towns: ["Tremp", "La Pobla de Segur"] },
  { comarca: "Pallars Sobirà", towns: ["Sort", "Esterri d'Àneu"] },
  { comarca: "Alta Ribagorça", towns: ["El Pont de Suert"] },
  { comarca: "Val d'Aran", towns: ["Vielha"] },
  { comarca: "Cerdanya", towns: ["Puigcerdà", "Bellver de Cerdanya"] },
  { comarca: "Aragón", towns: ["Fraga", "Binéfar", "Monzón", "Tamarite de Litera", "Mequinenza", "Altorricón"] },
];

export type ServiceInfo = {
  slug: string;
  title: string;
  shortDescription: string;
  whenNeeded: string;
  includes: string[];
  image: string;
  // Contenido de la página propia del servicio (/servicios/[slug]). Todo sale de
  // docs/company_information.md: si cambia algo del servicio, hay que cambiarlo también aquí.
  seoTitle: string; // <title> sin la marca: el layout añade " | Grúas Sánfer"
  seoDescription: string; // descripción para Google, 120-160 caracteres
  heading: string; // h1 de la página
  intro: string[]; // párrafos de presentación
  faqs: Faq[];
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
    seoTitle: "Auxilio en carretera 24 horas en Lleida",
    seoDescription:
      "¿Avería en carretera? Vamos a donde estés las 24 horas, los 365 días del año, desde Linyola a toda la provincia de Lleida, Cataluña y el resto de España.",
    heading: "Auxilio en carretera 24 horas en Lleida",
    intro: [
      "Si tu vehículo se ha averiado y no puede seguir la marcha, escríbenos por WhatsApp con tu ubicación y vamos a donde estés, a cualquier hora del día o de la noche, festivos incluidos.",
      "Si la avería se puede resolver en el sitio, lo hacemos allí mismo. Si no, cargamos tu vehículo en la grúa y lo llevamos al taller o al lugar que nos indiques, sin límite de distancia.",
    ],
    faqs: [
      {
        question: "¿A qué horas podéis venir?",
        answer: "A cualquier hora: el servicio está disponible las 24 horas del día, los 365 días del año, festivos incluidos.",
      },
      {
        question: "¿Qué pasa si la avería no se puede arreglar en el momento?",
        answer: "Cargamos tu vehículo en la grúa y lo trasladamos al taller o al destino que prefieras.",
      },
      {
        question: "¿Cuál es la forma más rápida de avisaros?",
        answer: `Por WhatsApp, al ${company.phoneDisplay}: mándanos tu ubicación y cuéntanos brevemente qué le pasa al vehículo.`,
      },
    ],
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
    seoTitle: "Arranque de batería 24 horas en Lleida",
    seoDescription:
      "¿Tu vehículo no arranca por la batería? Vamos a donde esté y lo ponemos en marcha con cables profesionales. Servicio 24 horas desde Linyola (Lleida).",
    heading: "Arranque por batería descargada en Lleida",
    intro: [
      "Giras la llave y el vehículo no responde: la batería descargada es una de las averías más habituales, sobre todo con el frío o después de varios días sin usar el coche.",
      "Vamos a donde lo tengas, comprobamos el estado de la batería y lo ponemos en marcha allí mismo con cables de arranque profesionales. Si aun así no arranca, podemos llevarlo con la grúa al taller que elijas.",
    ],
    faqs: [
      {
        question: "¿Tengo que llevar el vehículo a algún sitio?",
        answer: "No. Vamos nosotros a donde esté: en la calle, en el trabajo o en plena carretera.",
      },
      {
        question: "¿Y si después de arrancarlo sigue fallando?",
        answer: "Si no arranca o la batería no aguanta, podemos trasladarlo con la grúa al taller que prefieras.",
      },
      {
        question: "¿Atendéis de noche y en festivos?",
        answer: "Sí, las 24 horas del día, los 365 días del año.",
      },
    ],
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
    seoTitle: "Cambio de ruedas en carretera en Lleida",
    seoDescription:
      "¿Pinchazo o rueda dañada? Te cambiamos la rueda en el sitio para que puedas seguir tu viaje. Asistencia en carretera 24 horas desde Linyola (Lleida).",
    heading: "Cambio de ruedas en carretera en Lleida",
    intro: [
      "Un pinchazo o una rueda dañada pueden dejarte parado en el peor momento. Acudimos a tu ubicación y sustituimos la rueda allí mismo, con las herramientas adecuadas para tu vehículo.",
      "Antes de que sigas el viaje hacemos una revisión rápida. Y si la rueda no se puede cambiar en el sitio, trasladamos tu vehículo con la grúa al taller que elijas.",
    ],
    faqs: [
      {
        question: "¿Cambiáis la rueda en plena carretera?",
        answer: "Sí: acudimos a donde estés y la cambiamos en el propio lugar siempre que se pueda hacer con seguridad.",
      },
      {
        question: "¿Qué pasa si no se puede cambiar allí?",
        answer: "Cargamos el vehículo en la grúa y lo llevamos al taller o al destino que nos digas.",
      },
      {
        question: "¿Cuándo estáis disponibles?",
        answer: "Las 24 horas del día, los 365 días del año.",
      },
    ],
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
    seoTitle: "Transporte de vehículos en grúa desde Lleida",
    seoDescription:
      "Trasladamos coches, 4x4, motos, furgonetas y maquinaria a cualquier punto de España o del extranjero. Hasta 3 vehículos a la vez. Calcula tu presupuesto.",
    heading: "Transporte de vehículos en grúa desde Lleida",
    intro: [
      "Llevamos tu vehículo desde donde está hasta el destino que necesites y nos encargamos de todo: la carga, el transporte y la descarga.",
      "Nuestra grúa tiene plataforma de dos pisos y cuchara de remolque, así que puede llevar hasta 3 vehículos a la vez: dos sobre la plataforma y un tercero en la cuchara. Admitimos automóviles, 4x4, motocicletas, quads, furgonetas, furgones y maquinaria de hasta 7 metros de longitud y 3.500 kg en orden de marcha.",
      "No hay límite de distancia: trabajamos en Cataluña, en toda España y fuera de ella. Y si quieres acompañar a tu vehículo, en la cabina caben hasta 2 acompañantes además del conductor, también con mascota.",
    ],
    faqs: [
      {
        question: "¿Cuánto cuesta transportar un vehículo?",
        answer:
          "Depende de los kilómetros de la ruta. En la página de presupuestos puedes calcular al momento un precio orientativo; el importe final siempre lo confirmamos contigo antes de empezar.",
      },
      {
        question: "¿Podéis llevar varios vehículos a la vez?",
        answer: "Sí, hasta 3: dos en la plataforma de dos pisos y uno más en la cuchara de remolque.",
      },
      {
        question: "¿Qué tamaño y peso máximos admitís?",
        answer: "Vehículos de hasta 7 metros de longitud y 3.500 kg en orden de marcha.",
      },
      {
        question: "¿Puedo viajar con mi vehículo?",
        answer: "Sí. En la cabina caben hasta 2 acompañantes además del conductor, y es apta para mascotas.",
      },
      {
        question: "¿Hacéis traslados fuera de España?",
        answer: "Sí. Trabajamos sin límite de distancia: Cataluña, toda España e internacional.",
      },
    ],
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
    seoTitle: "Baja de vehículos y traslado al desguace",
    seoDescription:
      "Tramitamos la baja de tu vehículo y lo llevamos en grúa a un centro autorizado de reciclaje o destrucción, aunque no pueda circular. Desde Linyola (Lleida).",
    heading: "Baja de vehículos en Lleida",
    intro: [
      "Si tu vehículo ha llegado al final de su vida útil, nos encargamos de todo: tramitamos su baja y lo trasladamos con nuestra grúa hasta un punto autorizado de reciclaje o destrucción.",
      "Te ahorras gestiones y desplazamientos: recogemos el vehículo donde esté, aunque ya no pueda circular.",
    ],
    faqs: [
      {
        question: "¿Qué incluye el servicio?",
        answer:
          "La tramitación de la baja del vehículo y su traslado al punto autorizado de reciclaje o destrucción: nos ocupamos de todo el proceso.",
      },
      {
        question: "¿Tengo que llevar yo el vehículo?",
        answer: "No. Lo recogemos con la grúa donde esté, aunque no pueda circular.",
      },
      {
        question: "¿Qué documentación necesito?",
        answer: "Escríbenos por WhatsApp y te indicamos qué hace falta en tu caso.",
      },
    ],
  },
];
