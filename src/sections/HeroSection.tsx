import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0b1f3a] text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0b1f3a] via-[#102d52] to-[#061220]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-24 pt-32 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 text-sm font-semibold uppercase tracking-[0.35em] text-[#f2c14e]"
        >
          Sicurezza psicologica sul lavoro
        </motion.p>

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
          transition={{ delay: 0.2 }}
          className="mt-8 max-w-2xl text-lg leading-8 text-white/80 md:text-xl"
        >
          Un progetto dedicato alla prevenzione, alla consapevolezza e al
          benessere mentale nei contesti professionali.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a
            href="#about"
            className="rounded-full bg-[#f2c14e] px-7 py-3 font-semibold text-[#0b1f3a] transition hover:scale-105"
          >
            Scopri il progetto
          </a>

          <a
            href="#contact"
            className="rounded-full border border-white/30 px-7 py-3 font-semibold text-white transition hover:bg-white/10"
          >
            Contattaci
          </a>
        </motion.div>
      </div>
    </section>
  );
}