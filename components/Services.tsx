"use client";

import { motion, useInView } from "framer-motion";
import { type MouseEvent, useRef, useState } from "react";

const services = [
  {
    icon: "🎨",
    title: "Diseño único",
    description: "Nada de plantillas genéricas. Tu web refleja tu identidad."
  },
  {
    icon: "📱",
    title: "100% móvil",
    description: "El 80% de tus clientes te buscan desde el teléfono."
  },
  {
    icon: "🔍",
    title: "SEO incluido",
    description: "Optimizada para Google desde el primer día. Metadatos, velocidad, estructura."
  },
  {
    icon: "💬",
    title: "WhatsApp integrado",
    description: "Botón de contacto directo para que tus clientes te escriban al momento."
  },
  {
    icon: "📝",
    title: "Formulario de contacto",
    description: "Recibe consultas directamente en tu email."
  },
  {
    icon: "🛡️",
    title: "1 mes de soporte",
    description: "Cualquier duda o cambio pequeño, te ayudamos sin coste adicional."
  }
];

function TiltCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  const [transform, setTransform] = useState("perspective(1000px) rotateX(0deg) rotateY(0deg)");

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const card = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - card.left;
    const y = event.clientY - card.top;
    const rotateY = ((x / card.width) * 2 - 1) * 10;
    const rotateX = (((y / card.height) * 2 - 1) * -1) * 10;
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
  };

  const handleLeave = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg)");
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transform }}
      className="glass-card min-h-[220px] rounded-2xl p-6 transition duration-200 will-change-transform hover:border-electric/60 hover:shadow-neon"
    >
      <p className="text-3xl" aria-hidden="true">
        {icon}
      </p>
      <h3 className="mt-4 text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm text-white/75">{description}</p>
    </div>
  );
}

export default function Services() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section id="servicios" ref={ref} className="section-container py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <h2 className="section-title">¿QUÉ INCLUYE TU WEB?</h2>
      </motion.div>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: index * 0.08 }}
          >
            <TiltCard {...service} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
