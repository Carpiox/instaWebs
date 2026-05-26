"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    name: "Herbolario Bosque Encantado",
    category: "Tienda / Herbolario",
    description: "Web para herbolario local en Cieza, Murcia",
    url: "https://herbolario-bosque-encantado-cieza.netlify.app/",
    real: true
  },
  {
    name: "Próximamente",
    category: "Tu negocio aquí",
    description: "🔒 Este hueco puede ser para tu empresa",
    url: "#",
    real: false
  },
  {
    name: "Próximamente",
    category: "Tu negocio aquí",
    description: "🔒 Estamos preparando nuevos lanzamientos",
    url: "#",
    real: false
  }
];

export default function Portfolio() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section id="portfolio" ref={ref} className="section-container py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <h2 className="section-title">WEBS QUE HEMOS CREADO</h2>
        <p className="section-subtitle">Cada proyecto, hecho a medida para su negocio</p>
      </motion.div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={`${project.name}-${index}`}
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: index * 0.1 }}
            className="glass-card rounded-2xl p-4"
          >
            <div className="overflow-hidden rounded-xl border border-white/20 bg-black/40">
              <div className="flex items-center gap-2 border-b border-white/15 px-3 py-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                <span className="ml-3 text-xs text-white/65">
                  {project.real ? "preview.cliente.es" : "proximamente.instawebs.es"}
                </span>
              </div>
              <div className="h-56 bg-[#081116]">
                {project.real ? (
                  <iframe
                    src={project.url}
                    title={`Vista previa de ${project.name}`}
                    className="h-full w-full"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(0,229,255,0.15),transparent_40%),#090909] text-center text-white/70">
                    <span className="text-5xl" aria-hidden="true">
                      🔒
                    </span>
                    <p className="mt-3 font-display text-3xl text-electric">Tu negocio aquí</p>
                  </div>
                )}
              </div>
            </div>

            <div className="px-1 pb-2 pt-4">
              <span className="rounded-full border border-electric/40 bg-electric/10 px-3 py-1 text-xs uppercase tracking-wide text-electric">
                {project.category}
              </span>
              <h3 className="mt-3 text-xl font-semibold text-white">{project.name}</h3>
              <p className="mt-2 text-sm text-white/75">{project.description}</p>
              {project.real && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-block text-sm font-semibold text-electric transition hover:text-white"
                >
                  Ver web →
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
