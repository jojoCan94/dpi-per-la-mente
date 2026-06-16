export default function AboutSection() {
  return (
    <section id="about" className="px-6 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#f2a900]">
            Il progetto
          </p>

          <h2 className="text-4xl font-bold text-[#113AB9] md:text-5xl">
            Proteggere la mente significa proteggere le persone.
          </h2>
        </div>

        <div className="space-y-6 text-lg leading-8 text-slate-700">
          <p>
            DPI per la mente nasce per portare attenzione concreta sul tema del
            benessere psicologico, della sicurezza emotiva e della prevenzione
            nei luoghi di lavoro.
          </p>

          <p>
            L’obiettivo è creare cultura, consapevolezza e strumenti utili per
            riconoscere i segnali di disagio e promuovere ambienti professionali
            più sani, sicuri e umani.
          </p>
        </div>
      </div>
    </section>
  );
}
