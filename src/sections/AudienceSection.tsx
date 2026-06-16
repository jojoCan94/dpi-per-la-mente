const audiences = [
  {
    title: "Aziende",
    text: "Per organizzazioni che vogliono promuovere una cultura del benessere, della prevenzione e della sicurezza psicologica.",
  },
  {
    title: "Professionisti",
    text: "Per chi vive ogni giorno responsabilità, pressione, relazioni complesse e decisioni che richiedono lucidità.",
  },
  {
    title: "Comunità e territori",
    text: "Per creare momenti di confronto, sensibilizzazione e crescita condivisa attorno al tema della salute mentale.",
  },
];

export default function AudienceSection() {
  return (
    <section id="audience" className="bg-[#f7f8fb] px-6 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#f2a900]">
            A chi si rivolge
          </p>

          <h2 className="text-4xl font-bold text-[#113AB9] md:text-5xl">
            Un progetto pensato per chi vive, guida e costruisce ambienti di
            lavoro.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {audiences.map((audience) => (
            <article
              key={audience.title}
              className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-6 h-12 w-12 rounded-2xl bg-[#113AB9]" />

              <h3 className="mb-4 text-2xl font-bold text-[#113AB9]">
                {audience.title}
              </h3>

              <p className="leading-7 text-slate-600">{audience.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
