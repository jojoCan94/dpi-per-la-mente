import { useState } from "react";

const navItems = [
  { label: "Il progetto", href: "#about" },
  { label: "Perché nasce", href: "#why" },
  { label: "Pilastri", href: "#pillars" },
  { label: "A chi si rivolge", href: "#audience" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="fixed left-0 top-0 z-40 w-full border-b border-white/10 bg-[#061220]/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#" onClick={closeMenu} className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f2c14e] text-sm font-black text-[#061220]">
            DPI
          </div>

          <div className="leading-tight text-white">
            <p className="font-bold">DPI per la mente</p>
            <p className="text-xs text-white/55">
              Protezione mentale sul lavoro
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-semibold text-white/75 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              className="transition hover:text-white"
              href={item.href}
            >
              {item.label}
            </a>
          ))}

          <a
            className="rounded-full bg-white px-5 py-2 text-[#061220] transition hover:bg-[#f2c14e]"
            href="#participate"
          >
            Partecipa
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white md:hidden"
          aria-expanded={isOpen}
          aria-label="Apri menu di navigazione"
        >
          Menu
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-white/10 bg-[#061220] px-6 pb-6 pt-2 md:hidden">
          <nav className="flex flex-col gap-2 text-white">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="rounded-2xl px-4 py-3 font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}

            <a
              href="#participate"
              onClick={closeMenu}
              className="mt-2 rounded-2xl bg-[#f2c14e] px-4 py-3 text-center font-bold text-[#061220]"
            >
              Partecipa
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}