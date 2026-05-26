"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const waLink = "https://wa.me/34631905702?text=Hola,%20quiero%20información%20sobre%20mi%20web";
const phoneLink = "tel:+34631905702";

const plans = [
  {
    name: "BÁSICA",
    price: "299€",
    featured: false,
    cta: "Empezar con Básica",
    items: [
      "Landing page de 1 página",
      "Diseño profesional a medida",
      "SEO básico (metadatos, velocidad)",
      "Formulario de contacto",
      "Botón WhatsApp integrado",
      "Adaptada a móvil y tablet",
      "Entrega en 5 días",
      "1 mes de soporte incluido"
    ]
  },
  {
    name: "PROFESIONAL",
    price: "499€",
    featured: true,
    cta: "Quiero la Profesional",
    items: [
      "Web completa de hasta 5 páginas",
      "Todo lo del plan Básica",
      "Blog o sección de noticias",
      "Galería de fotos y vídeos",
      "Google Maps integrado",
      "Google Analytics integrado",
      "3 meses de soporte incluido"
    ]
  },
  {
    name: "PREMIUM",
    price: "899€",
    featured: false,
    cta: "Ir a por el Premium",
    items: [
      "Web de hasta 10 páginas",
      "Todo lo del plan Profesional",
      "Tienda online (hasta 20 productos)",
      "Panel de administración",
      "Base de datos de clientes/leads",
      "Integración newsletter (Mailchimp)",
      "6 meses de soporte incluido"
    ]
  }
];

export default function Pricing() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section id="precios" ref={ref} className="section-container py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <h2 className="section-title">PRECIOS CLAROS, SIN SORPRESAS</h2>
        <p className="section-subtitle">Webs profesionales al precio de un móvil de gama media</p>
      </motion.div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {plans.map((plan, index) => (
          <motion.article
            key={plan.name}
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={[
              "relative rounded-2xl p-6",
              plan.featured ? "plan-border-animated bg-[#080f11] shadow-neonStrong lg:-translate-y-4" : "glass-card"
            ].join(" ")}
          >
            {plan.featured && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-electric px-4 py-1 text-xs font-bold text-black">
                ⭐ MÁS POPULAR
              </span>
            )}
            <h3 className="font-display text-4xl tracking-wide text-white">{plan.name}</h3>
            <p className="mt-2 text-5xl font-bold text-electric">{plan.price}</p>

            <ul className="mt-6 space-y-3 text-sm text-white/85">
              {plan.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1 text-electric">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className={[
                "mt-8 block rounded-full px-5 py-3 text-center font-semibold transition",
                plan.featured
                  ? "bg-electric text-black shadow-neon"
                  : "border border-electric/60 bg-electric/10 text-electric hover:bg-electric hover:text-black"
              ].join(" ")}
            >
              {plan.cta}
            </motion.a>
          </motion.article>
        ))}
      </div>

      <p className="mt-8 text-center text-sm text-white/70">
        Los precios no incluyen dominio y hosting (~50-80€/año). Te ayudamos a contratarlo sin complicaciones.
      </p>

      <div className="mt-8 rounded-2xl border border-electric/35 bg-electric/10 p-6 text-center">
        <p className="text-lg text-white">
          ¿No sabes cuál elegir? Te asesoramos gratis por WhatsApp 👉{" "}
          <a href={phoneLink} className="font-semibold text-electric underline underline-offset-4">
            631905702
          </a>
        </p>
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          href={waLink}
          target="_blank"
          rel="noreferrer"
          className="button-glow mt-4 inline-block rounded-full bg-electric px-8 py-3 font-bold text-black"
        >
          💬 Abrir WhatsApp ahora
        </motion.a>
      </div>
    </section>
  );
}
