"use client";

import { motion } from "framer-motion";

const waLink = "https://wa.me/34631905702?text=Hola,%20quiero%20información%20sobre%20mi%20web";

const lineOne = "TU WEB LISTA";
const lineTwo = "EN 5 DÍAS.";

const container = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03
    }
  }
};

const charAnimation = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

function AnimatedLine({ text, className }: { text: string; className?: string }) {
  return (
    <motion.span variants={container} initial="hidden" animate="visible" className={className}>
      {text.split("").map((char, index) => (
        <motion.span key={`${char}-${index}`} variants={charAnimation} className="inline-block">
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="particles-bg" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />

      <div className="section-container relative z-10 grid items-center gap-14 py-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <p className="inline-flex rounded-full border border-electric/40 bg-electric/10 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-electric">
            ⚡ DISEÑO WEB PARA PYMES ESPAÑOLAS
          </p>

          <h1 className="font-display text-6xl uppercase leading-[0.95] tracking-wide sm:text-7xl lg:text-8xl">
            <span className="block">
              <AnimatedLine text={lineOne} />
            </span>
            <span className="block text-electric drop-shadow-[0_0_20px_rgba(0,229,255,0.7)]">
              <AnimatedLine text={lineTwo} />
            </span>
          </h1>

          <p className="max-w-xl text-lg text-white/80">
            Diseñamos tu página web, te la enseñamos por WhatsApp y tú decides. Sin compromiso. Sin pago por
            adelantado.
          </p>

          <div className="flex flex-col items-start gap-4 sm:flex-row">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className="button-glow rounded-full bg-electric px-7 py-4 text-base font-bold text-black"
            >
              💬 Pedir presupuesto GRATIS
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              href="#portfolio"
              className="rounded-full border border-white/25 px-7 py-4 text-base font-medium text-white transition hover:border-electric hover:text-electric"
            >
              Ver nuestro trabajo ↓
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="floating-browser relative"
        >
          <div className="mx-auto max-w-xl overflow-hidden rounded-2xl border border-white/25 bg-[#0f0f0f]/95 shadow-[0_0_60px_rgba(0,229,255,0.22)]">
            <div className="flex items-center gap-3 border-b border-white/15 px-4 py-3">
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>
              <div className="rounded-full bg-white/10 px-4 py-1 text-xs text-white/70">tuempresa.es</div>
            </div>

            <div className="relative h-72 bg-gradient-to-br from-[#0d3f47] via-[#081a26] to-[#0a0a0a] p-6 sm:h-80">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,229,255,0.45),transparent_42%),radial-gradient(circle_at_80%_75%,rgba(255,255,255,0.15),transparent_40%)]" />
              <div className="relative z-10 space-y-5">
                <div className="h-5 w-32 rounded bg-electric/70" />
                <div className="h-4 w-64 rounded bg-white/45" />
                <div className="grid grid-cols-2 gap-4 pt-6">
                  <div className="h-28 rounded-xl border border-white/20 bg-white/10" />
                  <div className="h-28 rounded-xl border border-electric/35 bg-electric/10" />
                  <div className="h-24 rounded-xl border border-white/20 bg-white/10" />
                  <div className="h-24 rounded-xl border border-white/20 bg-white/10" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        href="#social-proof"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center text-sm text-white/70"
      >
        <span className="block">Scroll</span>
        <span className="mt-1 block text-electric">↓</span>
      </motion.a>
    </section>
  );
}
