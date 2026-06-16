import { motion } from "framer-motion";
import { FiBarChart2, FiEdit3 } from "react-icons/fi";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#113AB9] text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-[#113AB9] via-[#0F3197] to-[#081B5F]" />

      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl gap-12 px-6 pb-24 pt-32 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl"
          >
            DPI per la mente
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-8 max-w-2xl text-lg leading-8 text-white/80 md:text-xl"
          >
            Un progetto nato per osservare il benessere mentale nel lavoro,
            raccogliere dati anonimi e costruire strumenti di consapevolezza
            che aiutino a riconoscere prima i segnali invisibili del disagio.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#participate"
              className="inline-flex items-center gap-3 rounded-full bg-[#f2c14e] px-7 py-3 font-semibold text-[#081B5F] transition hover:-translate-y-0.5 hover:bg-[#ffd36b]"
            >
              <FiEdit3 aria-hidden="true" />
              Compila il form
            </a>

            <a
              href="#data"
              className="inline-flex items-center gap-3 rounded-full border border-white/30 px-7 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              <FiBarChart2 aria-hidden="true" />
              Guarda i dati
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
