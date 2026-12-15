"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { useCanHover } from "@/lib/useCanHover";
import { pressScale, springs } from "@/lib/springs";

// Effect 2: the button leans toward the cursor, then springs back.
//
// x and y are motion values: they change without re-rendering React.
// While the cursor is near, every pointer move animates x and y toward it with
// the "follow" spring (900/50): quick and with no visible lag. When the cursor
// leaves, they spring home with "settle" (280/22), which overshoots once.
// Pressing the button shrinks it to 97% on the quick "press" spring.

const PULL_RADIUS = 80; // how far outside the button the pull starts, in px
const STRENGTH = 0.3; // 0.3 = the button moves 30% of the way to the cursor
const MAX_SHIFT = 10; // never move more than 10 px, so the two buttons can't overlap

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

  useEffect(() => {
    if (!enabled) return;
    let pulled = false;

    function onPointerMove(event: PointerEvent) {
      const el = ref.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      // Measure from the button's resting place, not where it has moved to.
      const centerX = box.left + box.width / 2 - x.get();
      const centerY = box.top + box.height / 2 - y.get();
      const dx = event.clientX - centerX;
      const dy = event.clientY - centerY;

      // Is the cursor within 80 px of the button's edge?
      const near =
        Math.abs(dx) < box.width / 2 + PULL_RADIUS &&
        Math.abs(dy) < box.height / 2 + PULL_RADIUS;

      if (near) {
        pulled = true;
        animate(x, clamp(dx * STRENGTH), springs.follow);
        animate(y, clamp(dy * STRENGTH), springs.follow);
      } else if (pulled) {
        release();
      }
    }

    function release() {
      pulled = false;
      animate(x, 0, springs.settle);
      animate(y, 0, springs.settle);
    }

    window.addEventListener("pointermove", onPointerMove);
    document.addEventListener("pointerleave", release);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", release);
    };
  }, [enabled, x, y]);

  return (
    <motion.a
      ref={ref}
      href={href}
      download={download}
      className={`btn btn-${variant}`}
      style={enabled ? { x, y } : undefined}
      // Press: shrink to 97% on the quick "press" spring. (This one uses the
      // scale shorthand, because x and y are already shorthands here; a
      // transform string would overwrite them.)
      whileTap={reduceMotion ? undefined : { scale: pressScale.button }}
      transition={{ scale: springs.press }}
    >
      {children}
    </motion.a>
  );
}
