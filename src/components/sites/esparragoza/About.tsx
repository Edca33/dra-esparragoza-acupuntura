import Image from "next/image";
import { Botanical } from "./Botanical";
import { Pending } from "./Pending";
import { doctor } from "./content";

export function About() {
  return (
    <section id="sobre-mi" className="max-w-[1400px] mx-auto px-5 sm:px-6 py-20 md:py-32 scroll-mt-16 md:scroll-mt-20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
        <div className="md:col-span-5 reveal">
          <div className="relative w-full aspect-[4/5] overflow-hidden bg-cream-200 flex items-center justify-center">
            {doctor.photo ? (
              <Image
                src={doctor.photo}
                alt={`${doctor.name}, médica especialista en acupuntura, en su consultorio en Bogotá`}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover object-top"
              />
            ) : (
              <>
                <Botanical className="w-1/2 h-3/4 text-sage-dark opacity-50 -scale-x-100" />
                <p className="absolute bottom-8 left-8 right-8 text-center">
                  <Pending>foto profesional de la doctora</Pending>
                </p>
              </>
            )}
            <div className="absolute inset-0 border border-ink/10 m-4 pointer-events-none" />
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7 flex flex-col justify-center reveal reveal-d1">
          <span className="inline-flex items-center gap-2 self-start bg-wine text-cream-100 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.2em] mb-6">
            <i className="ri-stethoscope-line" aria-hidden="true" />
            Médica titulada
          </span>
          <h2 className="font-display font-normal text-4xl md:text-5xl lg:text-6xl text-ink leading-[1.1] mb-8">
            Una médica que <br />
            <em className="italic text-wine">escucha.</em>
          </h2>

          <div className="space-y-6 text-ink-soft font-light text-lg md:text-xl leading-relaxed">
            <p>
              Soy médica y me especialicé en acupuntura y medicina tradicional china. Creo en una medicina que entiende
              que el cuerpo, las emociones, la forma en que comes y el espacio en el que vives están conectados.
            </p>
            <p>
              Mi formación médica me permite valorarte con criterio clínico e integrar la acupuntura de forma segura con
              el tratamiento que ya llevas.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 border-t border-ink/15">
            <div className="py-5 border-b border-ink/15">
              <dt className="text-xs uppercase tracking-[0.2em] text-ink-soft mb-2">Nombre completo</dt>
              <dd className="text-ink">{doctor.fullName ?? <Pending>nombre completo</Pending>}</dd>
            </div>
            <div className="py-5 border-b border-ink/15">
              <dt className="text-xs uppercase tracking-[0.2em] text-ink-soft mb-2">Registro médico</dt>
              <dd className="text-ink">{doctor.medicalRegistry ?? <Pending>número de registro médico</Pending>}</dd>
            </div>
            <div className="py-5 border-b border-ink/15 sm:col-span-2">
              <dt className="text-xs uppercase tracking-[0.2em] text-ink-soft mb-2">Formación</dt>
              <dd className="text-ink">
                {doctor.education.length ? (
                  <ul className="space-y-1">
                    {doctor.education.map((e) => (
                      <li key={e}>{e}</li>
                    ))}
                  </ul>
                ) : (
                  <Pending>universidad, especialización en MTC y certificaciones</Pending>
                )}
              </dd>
            </div>
            <div className="py-5 border-b border-ink/15 sm:col-span-2">
              <dt className="text-xs uppercase tracking-[0.2em] text-ink-soft mb-2">Experiencia</dt>
              <dd className="text-ink">
                {doctor.yearsExperience ? (
                  <span className="font-display text-3xl">{doctor.yearsExperience} años</span>
                ) : (
                  <Pending>años de experiencia</Pending>
                )}
              </dd>
            </div>
          </dl>

          <a
            href={doctor.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-11 items-center gap-2 self-start text-sm text-ink-soft hover:text-wine transition-colors"
          >
            <i className="ri-instagram-line text-lg" aria-hidden="true" />
            {doctor.instagramHandle}
          </a>
        </div>
      </div>
    </section>
  );
}
