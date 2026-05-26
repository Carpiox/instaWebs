"use client";

import { animate, motion, useInView, useMotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type CounterItem = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
};

const counters: CounterItem[] = [
  { value: 5, label: "Días de entrega" },
  { value: 0, suffix: "€", label: "Sin pago por adelantado" },
  { value: 100, suffix: "%", label: "Satisfacción garantizada" },
  { value: 2, label: "Rondas de revisión incluidas" }
];

function Counter({ value, suffix = "", prefix = "", label }: CounterItem) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const motionValue = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) {
      return;
    }
    const controls = animate(motionValue, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.round(latest))
    });
    return controls.stop;
  }, [inView, motionValue, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="glass-card rounded-2xl p-6 text-center"
    >
      <p className="font-display text-6xl leading-none text-electric sm:text-7xl">
        {prefix}
        {display}
        {suffix}
      </p>
      <p className="mt-3 text-sm text-white/80 sm:text-base">{label}</p>
    </motion.div>
  );
}

export default function Counters() {
  return (
    <section id="social-proof" className="section-container py-20 sm:py-24">
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {counters.map((item) => (
          <Counter key={item.label} {...item} />
        ))}
      </div>
    </section>
  );
}
