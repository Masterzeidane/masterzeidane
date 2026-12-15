"use client";

import { motion, useReducedMotion } from "motion/react";
import { fade, springs } from "@/lib/springs";

// The hero's subtitle and buttons arrive just after the headline: each fades
// in, clears from a 2 px blur and rises 16 px, starting after `delay` seconds.
// The headline's words take about 0.4 s, so these start at 0.35 s and 0.45 s
// and the three parts read as one sequence.
//
// Reduced motion: no delay and no movement; they're simply there.

type Props = { children: React.ReactNode; delay: number; className?: string };

export function HeroFade({ children, delay, className }: Props) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      data-reveal=""
      initial={{ opacity: 0, transform: "translateY(16px)", filter: "blur(2px)" }}
      animate={{ opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }}
      transition={
        reduce
          ? { duration: 0 }
          : {
              default: { ...springs.soft, delay },
              opacity: { ...fade, delay },
              filter: { ...fade, delay },
            }
      }
    >
      {children}
    </motion.div>
  );
}
