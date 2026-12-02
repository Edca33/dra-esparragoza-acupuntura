import { waLink } from "./content";

/** Botón flotante de WhatsApp, visible siempre (sobre todo en móvil). */
export function WhatsAppFloat() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agenda tu cita por WhatsApp"
      className="group fixed bottom-5 right-5 md:bottom-6 md:right-6 z-50 flex h-14 items-center gap-2 rounded-full bg-[#25D366] pl-4 pr-5 text-white shadow-[0_10px_30px_-8px_rgba(38,31,28,0.5)] hover:bg-[#1ebe5d] transition-colors"
    >
      <i className="ri-whatsapp-line text-2xl" aria-hidden="true" />
      <span className="text-sm font-medium">Agenda tu cita</span>
    </a>
  );
}
