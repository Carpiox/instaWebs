"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const navItems = [
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Precios", href: "#precios" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "FAQ", href: "#faq" }
];

const waLink = "https://wa.me/34631905702?text=Hola,%20quiero%20información%20sobre%20mi%20web";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-black/35 backdrop-blur-xl">
      <div className="section-container flex h-20 items-center justify-between">
        <Link href="#hero" className="group flex items-center gap-2" aria-label="Ir al inicio de InstaWebs">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-electric/50 bg-electric/10 text-electric transition group-hover:shadow-neon">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M13.2 2 4 13.2h6.2L8.8 22 20 10.8h-6.1L13.2 2Z" />
            </svg>
          </span>
          <span className="font-display text-4xl leading-none tracking-wide">InstaWebs</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-white/85 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-electric">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-electric px-4 py-2 text-sm font-semibold text-black shadow-neon sm:inline-block"
          >
            WhatsApp
          </motion.a>

          <button
            type="button"
            aria-label="Abrir menú"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white lg:hidden"
            onClick={() => setOpen((prev) => !prev)}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-t border-white/10 bg-[#090909]/95 px-6 py-6 lg:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col gap-4 text-white/90">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-2 transition hover:bg-white/10 hover:text-electric"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="mt-2 rounded-full bg-electric px-4 py-3 text-center font-semibold text-black"
                onClick={() => setOpen(false)}
              >
                💬 Pedir presupuesto GRATIS
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
