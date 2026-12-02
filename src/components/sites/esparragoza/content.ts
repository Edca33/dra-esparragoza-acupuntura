/**
 * Datos de la Dra. Esparragoza. Todo lo que está en `null` se muestra en la página como
 * [PENDIENTE: …] hasta que se complete aquí. No inventar datos médicos ni testimonios.
 */
const waNumber = "573202746236";

export const doctor = {
  name: "Dra. Esparragoza",
  /** Nombre completo como aparece en el registro médico. */
  fullName: null as string | null,
  specialty: "Médica especialista en acupuntura y medicina tradicional china",
  city: "Bogotá",
  neighborhood: "Usaquén",
  building: "Edificio Zentai",
  address: "Carrera 23 # 124-87",
  phoneLabel: "+57 320 274 6236",
  phoneE164: "+573202746236",
  instagram: "https://instagram.com/dra.esparragoza",
  instagramHandle: "@dra.esparragoza",
  /** Ej.: "RM 12345 / Tarjeta profesional …" */
  medicalRegistry: null as string | null,
  /** Ej.: ["Médica cirujana — Universidad …", "Especialización en Medicina Tradicional China — …"] */
  education: [] as string[],
  /** Ej.: 10 */
  yearsExperience: null as number | null,
  /** Ej.: [{ days: "Lunes a viernes", hours: "8:00 a. m. – 6:00 p. m." }] */
  schedule: [] as { days: string; hours: string }[],
  /** Ej.: "60 minutos" */
  firstVisitDuration: null as string | null,
  /** Ej.: "$180.000 la primera consulta" */
  price: null as string | null,
  /** Ej.: "Sí, con reembolso de …" o "No, la consulta es particular" */
  prepaid: null as string | null,
  /** Ruta de la foto profesional en /public (idealmente .webp vertical), ej. "/fotos/doctora.webp". */
  photo: null as string | null,
};

/** Testimonios reales, con autorización escrita del paciente. Vacío = se muestran marcadores. */
export const testimonials: { quote: string; name: string; detail?: string }[] = [];

export const coords = { lat: 4.7049826, lng: -74.0531535 };

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://draesparragoza.com";

export const fullAddress = `${doctor.address}, ${doctor.building}, ${doctor.neighborhood}, ${doctor.city}`;

export const links = {
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${coords.lat},${coords.lng}`,
  waze: `https://waze.com/ul?ll=${coords.lat},${coords.lng}&navigate=yes`,
};

export const BOOKING_MESSAGE = "Hola Dra. Esparragoza, quiero agendar una cita";

/** Enlace de WhatsApp con un mensaje ya escrito. */
export const waLink = (text = BOOKING_MESSAGE) => `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
