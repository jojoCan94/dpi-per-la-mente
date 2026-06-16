export default function Footer() {
  return (
    <footer id="contact" className="bg-[#081B5F] px-6 py-12 text-white md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold">DPI per la mente</h2>
          <p className="mt-2 text-white/60">
            Sicurezza, cultura e benessere nei luoghi di lavoro.
          </p>
        </div>

        <a
          href="mailto:info@example.com"
          className="rounded-full bg-white px-6 py-3 font-semibold text-[#081B5F]"
        >
          Contattaci
        </a>
      </div>
    </footer>
  );
}
