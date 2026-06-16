type FontOption = {
  label: string;
  value: string;
};

const fonts: FontOption[] = [
  {
    label: "Inter",
    value: "'Inter', sans-serif",
  },
  {
    label: "Manrope",
    value: "'Manrope', sans-serif",
  },
  {
    label: "Space Grotesk",
    value: "'Space Grotesk', sans-serif",
  },
  {
    label: "Montserrat",
    value: "'Montserrat', sans-serif",
  },
  {
    label: "Nunito Sans",
    value: "'Nunito Sans', sans-serif",
  },
  {
    label: "Lora",
    value: "'Lora', serif",
  },
];

export default function FontSwitcher() {
  function handleChange(fontFamily: string) {
    document.documentElement.style.setProperty("--site-font", fontFamily);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 rounded-2xl border border-white/20 bg-[#081B5F]/90 p-4 text-white shadow-2xl backdrop-blur">
      <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
        Font test
      </label>

      <select
        onChange={(event) => handleChange(event.target.value)}
        className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-[#081B5F] outline-none"
        defaultValue="'Inter', sans-serif"
      >
        {fonts.map((font) => (
          <option key={font.label} value={font.value}>
            {font.label}
          </option>
        ))}
      </select>
    </div>
  );
}
