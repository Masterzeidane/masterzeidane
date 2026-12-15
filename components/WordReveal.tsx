"use client";

import { Fragment } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { springs } from "@/lib/springs";

// Effect 1: the hero headline enters word by word.
// The parent does no moving itself. It only tells its children to start
// 60 ms apart (staggerChildren). Each word slides up from behind a mask.

const line: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const word: Variants = {
  hidden: { y: "110%" },
  // "settle" spring (280/22): each word lands with one small overshoot,
  // which the mask clips, so it reads as a soft landing.
  visible: { y: "0%", transition: springs.settle },
};

export function WordReveal({ text }: { text: string }) {
  const reduceMotion = useReducedMotion();
  const words = text.split(" ");

  // Reduced motion: the same markup, but every transition takes 0 seconds,
  // so the line is there at once. (Rendering a different element here would
  // clash with the server's HTML; see Reveal.tsx for why.)
  const lineVariants: Variants = reduceMotion
    ? { hidden: {}, visible: { transition: { duration: 0 } } }
    : line;
  const wordVariants: Variants = reduceMotion
    ? { hidden: { y: "110%" }, visible: { y: "0%", transition: { duration: 0 } } }
    : word;

  return (
    // aria-label gives screen readers the sentence in one piece,
    // because reading it word by word as separate spans would sound broken.
    <motion.h1
      className="hero-title"
      aria-label={text}
      variants={lineVariants}
      initial="hidden"
      animate="visible"
    >
      {words.map((w, i) => (
        // The outer span is the mask: overflow hidden clips the word
        // while it sits below the line.
        //
        // The space goes OUTSIDE the mask, between two masks. A space at the
        // very end of an inline-block is thrown away by the browser, so when
        // it sat inside the mask the words ran together.
        <Fragment key={i}>
          <span className="word-mask" aria-hidden="true">
            <motion.span className="word" data-reveal="" variants={wordVariants}>
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </motion.h1>
  );
}
