"use client";

import { useState, type ReactNode } from "react";
import { Pending } from "./Pending";
import { doctor } from "./content";

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "¿Duele?",
    a: "Las agujas son muy finas y la mayoría de personas siente apenas una leve presión u hormigueo. Durante la sesión siempre puedes decirme cómo te sientes y ajustamos.",
  },
  {
    q: "¿Cuántas sesiones necesito?",
    a: "Depende de cada persona y de lo que estemos tratando. En la primera consulta te doy una estimación según tu caso y la vamos revisando con el seguimiento.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: doctor.price ?? <Pending>precio o rango de la consulta</Pending>,
  },
  {
    q: "¿Lo cubre la prepagada?",
    a: doctor.prepaid ?? <Pending>si recibe medicina prepagada o reembolso</Pending>,
  },
  {
    q: "¿Qué debo llevar?",
    a: "Exámenes recientes, la lista de medicamentos o suplementos que tomas y ropa cómoda. Si quieres, un registro breve de tu alimentación y descanso.",
  },
  {
    q: "¿Tiene contraindicaciones?",
    a: (
      <>
        Hay situaciones que requieren precaución o una valoración especial, como el embarazo, los trastornos de la
        coagulación o el uso de anticoagulantes, tener marcapasos o lesiones en la piel de la zona a tratar. Por eso en
        la primera consulta revisamos tu historia clínica antes de cualquier tratamiento.{" "}
        <Pending>confirmar este texto con la doctora</Pending>
      </>
    ),
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="preguntas" className="max-w-[1000px] mx-auto px-5 sm:px-6 py-20 md:py-32 scroll-mt-16 md:scroll-mt-20">
      <div className="flex items-center gap-4 mb-6 reveal">
        <span className="w-8 h-px bg-wine" aria-hidden="true" />
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-wine">Preguntas frecuentes</span>
      </div>
      <h2 className="font-display font-normal text-4xl md:text-5xl text-ink mb-10 md:mb-12 reveal">
        Resolvamos <em className="italic text-sage-dark">tus dudas</em>
      </h2>

      <div className="border-t border-ink/15 reveal reveal-d1">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="border-b border-ink/15" data-open={isOpen}>
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  id={`faq-btn-${i}`}
                  className="w-full min-h-16 py-5 flex justify-between items-center gap-6 text-left cursor-pointer"
                >
                  <span className="font-display text-xl md:text-2xl text-ink">{f.q}</span>
                  <i className="ri-add-line text-2xl text-wine accordion-icon shrink-0" aria-hidden="true" />
                </button>
              </h3>
              <div className="accordion-content" id={`faq-${i}`} role="region" aria-labelledby={`faq-btn-${i}`}>
                <div>
                  <p className="pb-6 pr-2 md:pr-12 font-light text-ink-soft text-lg leading-relaxed">{f.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
