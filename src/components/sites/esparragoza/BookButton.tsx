import { waLink } from "./content";

/** Botón principal "Agenda tu cita" (abre WhatsApp con el mensaje predefinido). */
export function BookButton({ variant = "wine", className = "" }: { variant?: "wine" | "light"; className?: string }) {
  const wine = variant === "wine";
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex min-h-12 items-center justify-center overflow-hidden px-8 py-4 ${
        wine ? "bg-wine text-cream-100" : "bg-cream-100 text-wine"
      } ${className}`}
    >
      <span
        className={`absolute inset-0 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0 ${
          wine ? "bg-ink" : "bg-sun"
        }`}
        aria-hidden="true"
      />
      <span className="relative flex items-center gap-3 text-sm font-medium uppercase tracking-widest">
        <i className="ri-whatsapp-line text-lg" aria-hidden="true" />
        Agenda tu cita
      </span>
    </a>
  );
}
