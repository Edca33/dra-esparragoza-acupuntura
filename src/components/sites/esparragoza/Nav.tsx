"use client";

import { useState } from "react";
import { doctor, waLink } from "./content";

const links = [
  { label: "Tratamientos", href: "#tratamientos" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Consulta", href: "#consulta" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label="Principal" className="fixed top-0 left-0 w-full z-50 bg-cream-100/95 backdrop-blur-md hairline-b">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 h-16 md:h-20 flex justify-between items-center gap-4">
        <a href="#top" className="font-display text-xl tracking-wide text-ink whitespace-nowrap">
          {doctor.name}
          <span className="text-wine">.</span>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-xs font-medium uppercase tracking-[0.2em] text-ink-soft hover:text-wine transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex min-h-11 items-center gap-2 bg-wine text-cream-100 px-5 hover:bg-ink transition-colors duration-300"
          >
            <span className="text-xs font-medium uppercase tracking-widest">Agenda tu cita</span>
            <i className="ri-arrow-right-up-line text-sm" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="lg:hidden w-11 h-11 flex items-center justify-center text-ink text-2xl cursor-pointer"
          >
            <i className={open ? "ri-close-line" : "ri-menu-line"} aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && (
        <div id="menu-movil" className="lg:hidden bg-cream-100 hairline-t px-5 pb-6">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href} className="hairline-b">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center font-display text-2xl text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-5 flex min-h-12 items-center justify-center gap-2 bg-wine text-cream-100 text-sm font-medium uppercase tracking-widest"
          >
            <i className="ri-whatsapp-line text-lg" aria-hidden="true" />
            Agenda tu cita
          </a>
        </div>
      )}
    </nav>
  );
}
