import { BookButton } from "./BookButton";
import { Pending } from "./Pending";
import { doctor, links, waLink } from "./content";

export function Footer() {
  return (
    <footer className="bg-ink text-cream-100 mt-auto">
      {/* Cierre */}
      <section aria-labelledby="cierre" className="max-w-[1400px] mx-auto px-5 sm:px-6 pt-20 md:pt-28 pb-16 md:pb-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 reveal">
          <div>
            <span className="text-sage-light text-base font-display italic mb-4 block">Da el primer paso</span>
            <h2 id="cierre" className="font-display font-normal text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight text-cream-200">
              Agenda tu <br />
              <em className="italic text-sun font-light">cita.</em>
            </h2>
            <p className="mt-6 max-w-md text-cream-100/75 font-light text-lg">
              Escríbeme por WhatsApp y te comparto la disponibilidad de la semana.
            </p>
          </div>
          <BookButton variant="light" className="w-full md:w-auto" />
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 pb-28 md:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-12 border-t border-cream-100/15 font-light text-cream-100/80 leading-relaxed">
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-cream-100 font-medium mb-4">Consultorio</h3>
            <a href={links.maps} target="_blank" rel="noopener noreferrer" className="hover:text-sun transition-colors">
              {doctor.building}
              <br />
              {doctor.address}
              <br />
              {doctor.neighborhood}, {doctor.city}
            </a>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-cream-100 font-medium mb-4">Contacto</h3>
            <ul className="space-y-1">
              <li>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-sun transition-colors">
                  WhatsApp {doctor.phoneLabel}
                </a>
              </li>
              <li>
                <a
                  href={doctor.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 hover:text-sun transition-colors"
                >
                  <i className="ri-instagram-line" aria-hidden="true" /> Instagram {doctor.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-cream-100 font-medium mb-4">Registro médico</h3>
            <p>{doctor.fullName ?? <Pending>nombre completo</Pending>}</p>
            <p className="mt-1">{doctor.medicalRegistry ?? <Pending>número de registro médico</Pending>}</p>
          </div>
        </div>

        <div className="border-t border-cream-100/15 pt-8 flex flex-col gap-4 text-sm text-cream-100/65">
          <p>
            <strong className="font-medium text-cream-100/85">Aviso:</strong> la información de este sitio no reemplaza una
            valoración médica personalizada. La acupuntura y la medicina tradicional china son un tratamiento
            complementario y no sustituyen el tratamiento médico convencional; no suspendas ningún medicamento sin
            indicación de tu médico tratante.
          </p>
          <p>
            © 2026 {doctor.name} · {doctor.city}, Colombia
          </p>
        </div>
      </div>
    </footer>
  );
}
