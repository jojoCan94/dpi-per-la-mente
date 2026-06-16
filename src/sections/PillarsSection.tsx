const pillars = [
  {
    title: "Identità",
    text: "Riconoscere il valore della persona oltre il ruolo professionale.",
  },
  {
    title: "Cultura",
    text: "Diffondere consapevolezza sul benessere mentale nei contesti aziendali.",
  },
  {
    title: "Appartenenza",
    text: "Costruire ambienti in cui le persone possano sentirsi ascoltate.",
  },
  {
    title: "Benessere",
    text: "Promuovere prevenzione, equilibrio e sicurezza psicologica.",
  },
];

export default function PillarsSection() {
  return (
    <section id="pillars" className="bg-white px-6 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#f2a900]">
            I pilastri
          </p>

          <h2 className="text-4xl font-bold text-[#113AB9] md:text-5xl">
            Le basi di una nuova cultura della prevenzione.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-3xl border border-slate-200 bg-[#f7f8fb] p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <h3 className="mb-4 text-2xl font-bold text-[#113AB9]">
                {pillar.title}
              </h3>

              <p className="leading-7 text-slate-600">{pillar.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
