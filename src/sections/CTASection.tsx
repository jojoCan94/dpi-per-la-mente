export default function CTASection() {
  return (
    <section
      id="participate"
      className="relative overflow-hidden bg-[#f2c14e] px-6 py-24 text-[#081B5F] md:px-10"
    >
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/30 blur-3xl" />
      <div className="absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-white/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div>
          <p className="mb-4 text-sm font-black uppercase tracking-[0.25em] text-[#081B5F]/60">
            Partecipa
          </p>

          <h2 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">
            Vuoi partecipare o ricevere maggiori informazioni?
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#081B5F]/75">
            Compila il form dedicato per entrare in contatto con il progetto DPI
            per la mente. Questa sezione sarà collegata al modulo definitivo
            quando saranno approvati contenuti, finalità e privacy.
          </p>
        </div>

        <div className="rounded-[2rem] bg-[#081B5F] p-8 text-white shadow-2xl">
          <h3 className="text-2xl font-bold">Form in arrivo</h3>

          <p className="mt-4 leading-7 text-white/70">
            Qui potremo integrare un form per raccogliere richieste,
            partecipazioni, contatti o iscrizioni agli eventi.
          </p>

          <a
            href="mailto:info@example.com"
            className="mt-8 inline-flex rounded-full bg-white px-6 py-3 font-semibold text-[#081B5F] transition hover:bg-[#f2c14e]"
          >
            Contattaci
          </a>
        </div>
      </div>
    </section>
  );
}
