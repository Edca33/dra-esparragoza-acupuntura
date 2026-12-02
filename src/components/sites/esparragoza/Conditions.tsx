const conditions = [
  {
    icon: "ri-body-scan-line",
    title: "Dolor crónico y de espalda",
    text: "Apoyo en el manejo del dolor de espalda, cuello, hombros y articulaciones.",
  },
  {
    icon: "ri-brain-line",
    title: "Migraña y dolor de cabeza",
    text: "Puede ayudar a disminuir la frecuencia e intensidad de los episodios.",
  },
  {
    icon: "ri-mental-health-line",
    title: "Estrés y ansiedad",
    text: "Un espacio para bajar la tensión y acompañar tu equilibrio emocional.",
  },
  {
    icon: "ri-moon-clear-line",
    title: "Insomnio",
    text: "Apoyo para conciliar el sueño y descansar mejor.",
  },
  {
    icon: "ri-restaurant-2-line",
    title: "Problemas digestivos",
    text: "Acompañamiento en colon irritable, reflujo, inflamación y digestión lenta.",
  },
  {
    icon: "ri-seedling-line",
    title: "Apoyo en fertilidad",
    text: "Tratamiento complementario, de la mano de tu ginecólogo o especialista.",
  },
];

export function Conditions() {
  return (
    <section id="tratamientos" className="bg-cream-200 py-20 md:py-32 hairline-t hairline-b scroll-mt-16 md:scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-12 md:mb-16">
          <div className="lg:col-span-6 reveal">
            <div className="flex items-center gap-4 mb-6">
              <span className="w-8 h-px bg-wine" aria-hidden="true" />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-wine">Qué trata</span>
            </div>
            <h2 className="font-display font-normal text-4xl md:text-6xl text-ink leading-[1.05]">
              ¿En qué te puede <em className="italic text-sage-dark">ayudar</em> la acupuntura?
            </h2>
          </div>
          <p className="lg:col-span-5 lg:col-start-8 self-end text-ink-soft font-light text-lg leading-relaxed reveal reveal-d1">
            Motivos frecuentes de consulta. La acupuntura y la medicina tradicional china son un tratamiento
            complementario: no reemplazan el tratamiento médico que ya tengas.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-ink/15 reveal reveal-d1">
          {conditions.map((c, i) => (
            <li key={c.title} className="border-r border-b border-ink/15 p-7 md:p-10 bg-cream-100/40 hover:bg-cream-100 transition-colors">
              <div className="flex items-start justify-between mb-8 md:mb-10">
                <i className={`${c.icon} text-3xl text-wine`} aria-hidden="true" />
                <span className="font-display italic text-sage-dark">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="font-display font-normal text-2xl md:text-3xl text-ink mb-3">{c.title}</h3>
              <p className="text-ink-soft font-light leading-relaxed">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
