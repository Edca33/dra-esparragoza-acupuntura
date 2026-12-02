import { ClinicMap } from "./ClinicMap";
import { Pending } from "./Pending";
import { doctor, links } from "./content";

export function Location() {
  return (
    <section id="contacto" className="bg-cream-200 hairline-t scroll-mt-16 md:scroll-mt-20">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 px-5 sm:px-6 py-20 md:py-28 lg:pr-12 reveal">
          <div className="flex items-center gap-4 mb-6">
            <span className="w-8 h-px bg-wine" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-wine">Ubicación y horario</span>
          </div>
          <h2 className="font-display font-normal text-4xl md:text-5xl text-ink leading-tight mb-10">
            Te espero en <em className="italic text-sage-dark">{doctor.neighborhood}</em>
          </h2>

          <dl className="border-t border-ink/15">
            <div className="py-6 border-b border-ink/15">
              <dt className="text-xs uppercase tracking-[0.2em] text-ink-soft mb-2">Consultorio</dt>
              <dd className="text-ink text-lg leading-relaxed">
                {doctor.building}
                <br />
                {doctor.address}
                <br />
                {doctor.neighborhood}, {doctor.city}
              </dd>
              <dd className="mt-4 flex flex-wrap gap-3">
                <a
                  href={links.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 border border-wine px-4 text-xs font-medium uppercase tracking-widest text-wine hover:bg-wine hover:text-cream-100 transition-colors"
                >
                  <i className="ri-map-pin-line" aria-hidden="true" /> Cómo llegar
                </a>
                <a
                  href={links.waze}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 border border-ink/25 px-4 text-xs font-medium uppercase tracking-widest text-ink hover:border-ink transition-colors"
                >
                  Waze
                </a>
              </dd>
            </div>
            <div className="py-6 border-b border-ink/15">
              <dt className="text-xs uppercase tracking-[0.2em] text-ink-soft mb-2">Horario</dt>
              <dd className="text-ink text-lg">
                {doctor.schedule.length ? (
                  <ul className="space-y-1">
                    {doctor.schedule.map((s) => (
                      <li key={s.days} className="flex justify-between gap-6">
                        <span>{s.days}</span>
                        <span className="text-ink-soft">{s.hours}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <Pending>días y horas de atención</Pending>
                )}
                <p className="mt-2 text-sm text-ink-soft">Atención con cita previa.</p>
              </dd>
            </div>
            <div className="py-6 border-b border-ink/15">
              <dt className="text-xs uppercase tracking-[0.2em] text-ink-soft mb-2">WhatsApp</dt>
              <dd className="text-ink text-lg">{doctor.phoneLabel}</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7 h-[540px] sm:h-[560px] lg:h-auto lg:min-h-[640px]">
          <ClinicMap />
        </div>
      </div>
    </section>
  );
}
