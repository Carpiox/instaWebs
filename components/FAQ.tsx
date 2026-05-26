"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const faqs = [
  {
    q: "¿Tengo que pagar algo antes de ver la web?",
    a: "No. Nosotros hacemos la web completa y te la enseñamos por WhatsApp. Solo pagas si te gusta el resultado."
  },
  {
    q: "¿Qué necesito para empezar?",
    a: "Solo contarnos qué hace tu negocio. Si tienes logo y fotos, genial. Si no, te orientamos para conseguirlos o trabajamos con lo que tengas."
  },
  {
    q: "¿El precio incluye dominio y hosting?",
    a: "No están incluidos, pero son baratos (~50-80€/año) y te ayudamos a contratarlos sin complicaciones."
  },
  {
    q: "¿Puedo pedir cambios después de verla?",
    a: "Sí, incluimos hasta 2 rondas de revisiones sin coste adicional."
  },
  {
    q: "¿En qué zonas de España trabajáis?",
    a: "En toda España. Trabajamos 100% online. Da igual si estás en Murcia, Madrid, Barcelona o Canarias."
  },
  {
    q: "¿Cuánto tarda el proceso completo?",
    a: "El diseño está listo en 5 días. La publicación final depende de cuándo nos confirmes, pero suele ser cuestión de horas."
  },
  {
    q: "¿Qué pasa después de los meses de soporte?",
    a: "Puedes contratar soporte mensual por 29€/mes, o gestionar tu web de forma independiente. Te enseñamos lo básico."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section id="faq" ref={ref} className="section-container py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <h2 className="section-title">PREGUNTAS FRECUENTES</h2>
      </motion.div>

      <div className="mt-10 space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <motion.article
              key={faq.q}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="glass-card overflow-hidden rounded-xl"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <h3 className="text-lg font-semibold text-white">{faq.q}</h3>
                <span className="text-2xl text-electric">{isOpen ? "−" : "+"}</span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                  >
                    <p className="border-t border-white/10 px-5 pb-5 pt-4 text-white/78">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
