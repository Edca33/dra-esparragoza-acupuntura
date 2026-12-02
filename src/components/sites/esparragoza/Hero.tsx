import { HeroObject } from "./HeroObject";
import { BookButton } from "./BookButton";
import { doctor } from "./content";

export function Hero() {
  return (
    <section className="relative lg:min-h-[calc(100dvh-5rem)] max-w-[1400px] mx-auto px-5 sm:px-6 pt-12 pb-16 md:py-24 flex flex-col justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col items-start reveal">
          <div className="flex items-center gap-4 mb-6 md:mb-8">
            <span className="w-8 h-px bg-ink" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">
              {doctor.neighborhood} · {doctor.city}
            </span>
          </div>

          <h1 className="font-display font-normal text-ink mb-6 md:mb-8">
            <span className="block text-[2.6rem] min-[360px]:text-5xl sm:text-6xl md:text-7xl xl:text-8xl leading-[0.95] tracking-tight">{doctor.name}</span>
            <span className="mt-4 md:mt-6 block text-lg min-[360px]:text-xl sm:text-2xl md:text-3xl leading-snug text-wine italic">
              {doctor.specialty}
            </span>
          </h1>

          <p className="text-lg md:text-xl text-ink-soft max-w-lg leading-relaxed mb-10 md:mb-12 font-light">
            Una consulta con tiempo para escucharte. Acupuntura y medicina tradicional china, con la mirada de una{" "}
            <span className="marker-highlight text-ink font-normal">médica titulada</span>, como apoyo para tu bienestar.
          </p>

          <BookButton className="w-full sm:w-auto" />
          <p className="mt-4 text-sm text-ink-soft">Te respondo por WhatsApp con la disponibilidad.</p>
        </div>

        <div className="lg:col-span-5 relative h-full flex justify-center lg:justify-end reveal reveal-d2">
          <div className="relative w-full max-w-[400px] h-72 sm:h-80 lg:h-auto lg:aspect-[3/4] bg-cream-200">
            <HeroObject />
            <div className="absolute inset-0 border border-ink/10 m-4 pointer-events-none" />
            <div className="absolute -right-6 bottom-12 hidden lg:block">
              <span className="vertical-text text-[10px] uppercase tracking-[0.3em] text-ink-soft">Acupuntura · MTC</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
