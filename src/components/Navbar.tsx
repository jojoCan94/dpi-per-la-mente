import { useState } from "react";

const navItems = [
  { label: "Il progetto", href: "#about" },
  { label: "Perché nasce", href: "#why" },
  { label: "Dati", href: "#data" },
  { label: "A chi si rivolge", href: "#audience" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="fixed left-0 top-0 z-40 w-full border-b border-slate-200 bg-white/92 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 md:px-10">
        <a href="#" onClick={closeMenu} className="flex items-center gap-4">
          <img
            src="/dpi-mark.png"
            alt=""
            className="h-16 w-16 object-contain drop-shadow-[0_8px_18px_rgba(242,193,78,0.5)]"
          />

          <div className="leading-tight text-[#061220]">
            <p className="text-lg font-bold">DPI per la mente</p>
            <p className="text-sm font-semibold text-[#0b1f3a]/60">
              Difendi Prima l'Invisibile
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-semibold text-[#0b1f3a]/70 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              className="transition hover:text-[#0b1f3a]"
              href={item.href}
            >
              {item.label}
            </a>
          ))}

          <a
            className="rounded-full bg-[#0b1f3a] px-5 py-2 text-white transition hover:bg-[#f2c14e] hover:text-[#061220]"
            href="#participate"
          >
            Partecipa
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-[#0b1f3a] md:hidden"
          aria-expanded={isOpen}
          aria-label="Apri menu di navigazione"
        >
          Menu
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white px-6 pb-6 pt-2 md:hidden">
          <nav className="flex flex-col gap-2 text-[#0b1f3a]">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="rounded-2xl px-4 py-3 font-semibold text-[#0b1f3a]/75 transition hover:bg-slate-100 hover:text-[#0b1f3a]"
              >
                {item.label}
              </a>
            ))}

            <a
              href="#participate"
              onClick={closeMenu}
              className="mt-2 rounded-2xl bg-[#0b1f3a] px-4 py-3 text-center font-bold text-white"
            >
              Partecipa
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
