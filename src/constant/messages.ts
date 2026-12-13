export interface MessageData {
  title: string;
  place?: string;
  link?: string;
  time?: string;
  ubication?: string;
  messages: string;
  img: string;
  extra?: string;
}

export const TICKET_PRICES_USD = {
  adult: 85,
  child: 41,
} as const;

const formatARS = (value: number) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);

export const formatTicketPrices = (officialDollarRate?: number): string => {
  const hasValidRate =
    typeof officialDollarRate === "number" &&
    Number.isFinite(officialDollarRate) &&
    officialDollarRate > 0;
  const adultPrice = hasValidRate
    ? ` (${formatARS(TICKET_PRICES_USD.adult * officialDollarRate)})`
    : "";
  const childPrice = hasValidRate
    ? ` (${formatARS(TICKET_PRICES_USD.child * officialDollarRate)})`
    : "";

  return `Adultos: USD ${TICKET_PRICES_USD.adult} por persona${adultPrice}\nMenores de 5 años: USD ${TICKET_PRICES_USD.child} por persona${childPrice}`;
};

export const messageInfo: MessageData[] = [
  {
    title: "Ubicación",
    place: "Durigutti Family Winemakers",
    time: "12:00 hs (les pedimos puntualidad)",
    link: "https://www.google.com/maps/place/DURIGUTTI+FAMILY+WINEMAKERS+-+FINCA+VICTORIA/@-33.0229921,-68.9635513,14.67z/data=!4m15!1m8!3m7!1s0x967dde2af3b78de9:0x8e2df87a4c9429a5!2sPasaje+de+la+Reta,+Las+Compuertas,+Mendoza!3b1!8m2!3d-33.0282475!4d-68.9539118!16s%2Fg%2F11w9zvpdcm!3m5!1s0x967de10137082a85:0x4abcf52abd37db52!8m2!3d-33.0243561!4d-68.9514284!16s%2Fg%2F11h7vqk52m?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
    ubication: "Pasaje de la Reta s/n, M5549 Las Compuertas, Mendoza",
    messages: "",
    img: "rings.webp",
  },
  {
    title: "Vestimenta",
    place: "Formal",
    messages:
      "Les pedimos que vistan en gama de blanco y/o negro. Por el terreno donde se realizará la ceremonia, les recomendamos evitar tacos finos.",
    img: "suit.webp",
  },
  {
    title: "Tarjeta",
    messages:
      "Tiempo para confirmar y realizar el pago de la tarjeta: 27 de Mayo 2027. \nPuede abonarse en dólares o en pesos argentinos, al valor del dólar del día del pago.",
    img: "tickets.webp",
    extra: "JA.BODA.27",
  },
  {
    title: "Regalo",
    place: "",
    messages:
      "Si desean acompañarnos también con un aporte, pueden hacerlo a este alias: ",
    img: "gif.webp",
    extra: "JA.REGALO.27",
  },
];
