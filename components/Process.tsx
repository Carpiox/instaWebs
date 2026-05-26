"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    icon: "📞",
    title: "Nos contactas por WhatsApp",
    description: "Cuéntanos qué hace tu negocio. Sin formularios, sin reuniones largas."
  },
  {
    icon: "📁",
    title: "Nos mandas tu info",
    description: "Logo, fotos, texto. Si no tienes, te ayudamos a conseguirlo."
  },
  {
    icon: "⚡",
    title: "En 5 días, web lista",
    description: "Trabajamos rápido sin sacrificar calidad."
  },
  {
    icon: "✅",
    title: "Te la enseñamos y decides",
    description: "Fotos y vídeo por WhatsApp. Si te gusta, la publicamos. Si no, sin coste."
  }
];

export default function Process() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  return (
    <section id="proceso" ref={ref} className="section-container py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <h2 className="section-title">ASÍ DE FÁCIL</h2>
        <p className="section-subtitle">4 pasos para tener tu web online</p>
      </motion.div>

      <div className="relative mt-14">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-10 hidden h-[2px] w-[74%] -translate-x-1/2 border-t border-dashed border-electric/45 lg:block"
        />
        <div className="grid gap-6 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.article
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: index * 0.14 }}
              className="glass-card relative rounded-2xl p-6"
            >
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-electric font-bold text-black">
                {index + 1}
              </div>
              <p className="text-3xl" aria-hidden="true">
                {step.icon}
              </p>
              <h3 className="mt-3 text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-sm text-white/75">{step.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
