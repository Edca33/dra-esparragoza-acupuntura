import { Pending } from "./Pending";
import { testimonials } from "./content";

export function Testimonials() {
  const items = testimonials.length ? testimonials.slice(0, 3) : null;

  return (
    <section id="testimonios" className="bg-cream-200 py-20 md:py-32 hairline-t hairline-b scroll-mt-16 md:scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6">
        <div className="flex items-center gap-4 mb-6 reveal">
          <span className="w-8 h-px bg-wine" aria-hidden="true" />
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-wine">Testimonios</span>
        </div>
        <h2 className="font-display font-normal text-4xl md:text-5xl text-ink leading-tight mb-12 md:mb-16 reveal">
          Lo que dicen <em className="italic text-sage-dark">mis pacientes</em>
        </h2>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 reveal reveal-d1">
          {(items ?? [0, 1, 2]).map((t, i) => (
            <li key={i} className="bg-cream-100 border border-ink/10 p-7 md:p-9 flex flex-col">
              <i className="ri-double-quotes-l text-3xl text-wine mb-5" aria-hidden="true" />
              {typeof t === "number" ? (
                <>
                  <p className="font-display text-xl text-ink-soft leading-snug flex-1">
                    <Pending>testimonio real con autorización</Pending>
                  </p>
                  <p className="mt-8 pt-5 border-t border-ink/10 text-sm text-ink-soft">
                    <Pending>nombre del paciente</Pending>
                  </p>
                </>
              ) : (
                <>
                  <blockquote className="font-display text-xl md:text-2xl text-ink leading-snug flex-1">“{t.quote}”</blockquote>
                  <p className="mt-8 pt-5 border-t border-ink/10 text-sm">
                    <span className="text-ink font-medium">{t.name}</span>
                    {t.detail && <span className="text-ink-soft"> · {t.detail}</span>}
                  </p>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
