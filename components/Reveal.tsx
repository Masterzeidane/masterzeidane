"use client";

import { motion, useReducedMotion } from "motion/react";

// Effect 4: a section fades in and rises 16 px the first time it scrolls into view.
// whileInView uses the browser's IntersectionObserver under the hood.
// once: true  -> it plays one time, then stays put (no replay when you scroll back).
// amount: 0.3 -> it starts when 30% of the section is on screen.

export function Reveal({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
