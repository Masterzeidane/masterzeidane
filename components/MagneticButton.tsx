"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { useCanHover } from "@/lib/useCanHover";

// Effect 2: the button leans toward the cursor, then springs back.
//
// x and y are motion values: they change without re-rendering React.
// useSpring follows them with a simulated spring instead of a fixed-duration
// tween, so the button overshoots a little and settles when you let go.

const PULL_RADIUS = 80; // how far outside the button the pull starts, in px
const STRENGTH = 0.3; // 0.3 = the button moves 30% of the way to the cursor
const MAX_SHIFT = 10; // never move more than 10 px, so the two buttons can't overlap
const SPRING = { stiffness: 150, damping: 15, mass: 0.1 };

function clamp(value: number): number {
  return Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, value));
}

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  download?: boolean;
};

export function MagneticButton({ href, children, variant = "secondary", download }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduceMotion = useReducedMotion();
  const canHover = useCanHover();
  const enabled = canHover && !reduceMotion;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);

  useEffect(() => {
    if (!enabled) return;

    function onPointerMove(event: PointerEvent) {
      const el = ref.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      const centerX = box.left + box.width / 2;
      const centerY = box.top + box.height / 2;
      const dx = event.clientX - centerX;
      const dy = event.clientY - centerY;

      // Is the cursor within 80 px of the button's edge?
      const near =
        Math.abs(dx) < box.width / 2 + PULL_RADIUS &&
        Math.abs(dy) < box.height / 2 + PULL_RADIUS;

      // Setting the target. The spring does the moving.
      // clamp keeps the shift between -10 and 10 px. Without it, a cursor on
      // one button pulled the other button 30 px sideways, on top of it.
      x.set(near ? clamp(dx * STRENGTH) : 0);
      y.set(near ? clamp(dy * STRENGTH) : 0);
    }

    function reset() {
      x.set(0);
      y.set(0);
    }

    window.addEventListener("pointermove", onPointerMove);
    document.addEventListener("pointerleave", reset);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", reset);
    };
  }, [enabled, x, y]);

  return (
    <motion.a
      ref={ref}
      href={href}
      download={download}
      className={`btn btn-${variant}`}
      style={enabled ? { x: springX, y: springY } : undefined}
    >
      {children}
    </motion.a>
  );
}
