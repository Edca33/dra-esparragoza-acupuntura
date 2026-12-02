import { BookButton } from "./BookButton";
import { Pending } from "./Pending";
import { doctor } from "./content";

const steps = [
  {
    title: "Valoración",
    text: "Conversamos sobre lo que te trae, tu historia clínica, tus hábitos, tu descanso y tus emociones. Trae tus exámenes recientes.",
  },
  {
    title: "Diagnóstico",
    text: "Uno la valoración médica con la de la medicina tradicional china (pulso, lengua) para entender qué está pasando.",
  },
  {
    title: "Tratamiento",
    text: "Te explico el plan de tratamiento que te propongo: sesiones de acupuntura y recomendaciones según tu caso.",
  },
  {
    title: "Seguimiento",
    text: "Revisamos cómo respondes y ajustamos la frecuencia de las sesiones según tu caso.",
  },
];

export function Process() {
  return (
    <section id="consulta" className="max-w-[1400px] mx-auto px-5 sm:px-6 py-20 md:py-32 hairline-t scroll-mt-16 md:scroll-mt-20">
      <div className="text-center max-w-3xl mx-auto mb-14 md:mb-20 reveal">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink-soft mb-4 block">Tu primera consulta</span>
        <h2 className="font-display font-normal text-4xl md:text-5xl text-ink leading-tight">
          Cómo es la <em className="italic text-wine">primera consulta</em>
        </h2>
        <p className="mt-5 text-ink-soft font-light text-lg">
          Duración aproximada:{" "}
          {doctor.firstVisitDuration ? (
            <span className="text-ink font-normal">{doctor.firstVisitDuration}</span>
          ) : (
            <Pending>duración de la primera consulta</Pending>
          )}
        </p>
      </div>

      <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:border-t lg:border-ink/15 reveal reveal-d1">
        {steps.map((s, i) => (
          <li
            key={s.title}
            className={`border-t border-ink/15 lg:border-t-0 pt-6 lg:pt-8 ${
              i === 0 ? "lg:pr-8" : i === steps.length - 1 ? "lg:pl-8" : "lg:px-8"
            } ${i < steps.length - 1 ? "lg:border-r" : ""}`}
          >
            <span className="font-display text-4xl text-sage-dark/70 block mb-5 italic">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="text-lg font-medium text-ink mb-3 uppercase tracking-wide">{s.title}</h3>
            <p className="font-light text-ink-soft leading-relaxed">{s.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center reveal">
        <aside className="lg:col-span-7 bg-cream-200 border-l-2 border-sage-dark p-7 md:p-10">
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-sage-dark mb-3">
            <i className="ri-leaf-line text-base" aria-hidden="true" />
            Sobre las agujas
          </p>
          <p className="font-display text-2xl md:text-3xl text-ink leading-snug">
            Son muy finas, casi como un cabello. La mayoría de personas siente apenas una leve presión u hormigueo.
          </p>
          <p className="mt-4 text-ink-soft font-light">
            Durante la sesión siempre puedes decirme cómo te sientes y ajustamos.
          </p>
        </aside>
        <div className="lg:col-span-4 lg:col-start-9 flex flex-col items-start">
          <p className="font-display text-3xl text-ink mb-6">¿Empezamos?</p>
          <BookButton className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
