"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { springs } from "@/lib/springs";

// Effect 4: when a section first scrolls into view, its parts come in one
// after another, each fading in and rising 16 px with the "soft" spring (260/24).
//
// RevealGroup is the section. It watches the screen with whileInView, which
// uses the browser's IntersectionObserver under the hood.
//   once: true  -> it plays one time, then stays put (no replay when you scroll back).
//   amount: 0.2 -> it starts when 20% of the section is on screen.
// When it starts, staggerChildren (0.08 s) starts each RevealItem 80 ms after
// the one before. The items never watch the screen themselves: they only have
// variants named "hidden" and "visible", and the group passes its state down.
//
// Reduced motion: the same components render, but every transition takes
// 0 seconds, so things are simply there. (globals.css also forces them visible,
// for the moment before JavaScript loads.)
//
// Why not render a plain <div> when reduced motion is on? The server can't know
// the visitor's setting, so it always renders the hidden version. If the browser
// then rendered something different, React would keep the server's hidden
// styles, and the content would stay invisible.

const instant = { duration: 0 };

function useVariants() {
  const reduce = useReducedMotion();
  const group: Variants = {
    hidden: {},
    visible: { transition: reduce ? instant : { staggerChildren: 0.08 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: reduce ? instant : springs.soft },
  };
  // Chips and small badges pop in instead: scale up from 0.9 with the "pop" spring.
  const pop: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: reduce ? instant : springs.pop },
  };
  return { group, item, pop };
}

type Props = { children: React.ReactNode; className?: string };

export function RevealGroup({ children, className }: Props) {
  const { group } = useVariants();
  return (
    <motion.div
      className={className}
      data-reveal=""
      variants={group}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, className }: Props) {
  const { item } = useVariants();
  return (
    <motion.div className={className} data-reveal="" variants={item}>
      {children}
    </motion.div>
  );
}

// A list item that pops in. Use inside a <ul> that sits in a RevealGroup.
export function RevealChip({ children, className }: Props) {
  const { pop } = useVariants();
  return (
    <motion.li className={className} data-reveal="" variants={pop}>
      {children}
    </motion.li>
  );
}
