"use client";

import { motion, useReducedMotion } from "motion/react";
import { pressScale, springs } from "@/lib/springs";

// A link styled as a button that shrinks to 97% while pressed and springs back
// when let go. The press is a `transform` string, so it runs on the compositor.
// `initial` sets the resting transform; without it Motion would start the
// first press from scale(0).
//
// Reduced motion: no shrink; the button's colour change still shows the press.

type Props = React.ComponentProps<"a">;

export function PressLink({ children, ...rest }: Props) {
  const reduce = useReducedMotion();
  const pressed = reduce ? "scale(1)" : `scale(${pressScale.button})`;
  return (
    <motion.a
      {...(rest as React.ComponentProps<typeof motion.a>)}
      initial={{ transform: "scale(1)" }}
      whileTap={{ transform: pressed }}
      transition={springs.press}
    >
      {children}
    </motion.a>
  );
}
