"use client";

import { motion } from "framer-motion";

const waLink = "https://wa.me/34631905702?text=Hola,%20quiero%20información%20sobre%20mi%20web";
const phoneLink = "tel:+34631905702";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.24),transparent_55%)]"
      />
      <div className="section-container relative z-10 text-center">
        <h2 className="font-display text-6xl uppercase leading-none tracking-wide sm:text-7xl">
          ¿LISTO PARA TENER TU WEB?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">
          Escríbenos ahora. En menos de 24 horas te contamos cómo podemos ayudarte.
        </p>
        <motion.a
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          href={waLink}
          target="_blank"
          rel="noreferrer"
          className="button-glow mt-8 inline-block rounded-full bg-electric px-10 py-5 text-xl font-bold text-black"
        >
          💬 Escribir al 631905702
        </motion.a>
        <p className="mt-5 text-white/80">
          O llámanos:{" "}
          <a href={phoneLink} className="font-semibold text-electric underline underline-offset-4">
            631905702
          </a>
        </p>
      </div>
    </section>
  );
}
