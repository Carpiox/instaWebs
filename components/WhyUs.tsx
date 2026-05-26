"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    title: "Sin riesgo real",
    icon: "🛡️",
    description:
      "Hacemos la web completa ANTES de que pagues. Te la enseñamos por WhatsApp. Si no te convence al 100%, no pagas nada. Así de simple."
  },
  {
    title: "Comunicación directa",
    icon: "💬",
    description:
      "Nada de tickets, formularios o esperar 48h. Todo el proceso por WhatsApp. Rápido, cómodo, en tu idioma."
  },
  {
    title: "Precio justo para pymes",
    icon: "€",
    description:
      "Somos dos profesionales, sin la estructura de una gran agencia. Sin intermediarios. El precio que ves es el precio que pagas."
  }
];

export default function WhyUs() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section ref={ref} className="section-container py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <h2 className="section-title">¿POR QUÉ INSTAWEBS?</h2>
      </motion.div>

      <div className="mt-12 space-y-7">
        {features.map((feature, index) => (
          <motion.article
            key={feature.title}
            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: index * 0.12 }}
            className={[
              "glass-card grid items-center gap-5 rounded-2xl p-6 sm:p-8 lg:grid-cols-[100px_1fr]",
              index % 2 === 1 ? "lg:grid-cols-[1fr_100px] lg:text-right" : ""
            ].join(" ")}
          >
            <div
              className={[
                "flex h-20 w-20 items-center justify-center rounded-2xl bg-electric/15 text-4xl text-electric",
                index % 2 === 1 ? "lg:order-2 lg:justify-self-end" : ""
              ].join(" ")}
              aria-hidden="true"
            >
              {feature.icon}
            </div>
            <div className={index % 2 === 1 ? "lg:order-1" : ""}>
              <h3 className="text-2xl font-semibold text-white">{feature.title}</h3>
              <p className="mt-2 text-white/75">{feature.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
