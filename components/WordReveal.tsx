"use client";

import { Fragment } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";

// Effect 1: the hero headline enters word by word.
// The parent does no moving itself. It only tells its children to start
// 60 ms apart (staggerChildren). Each word slides up from behind a mask.

const line: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const word: Variants = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export function WordReveal({ text }: { text: string }) {
  const reduceMotion = useReducedMotion();
  const words = text.split(" ");

  // Reduced motion: show the whole line at once, no animation at all.
  if (reduceMotion) {
    return <h1 className="hero-title">{text}</h1>;
  }

  return (
    // aria-label gives screen readers the sentence in one piece,
    // because reading it word by word as separate spans would sound broken.
    <motion.h1
      className="hero-title"
      aria-label={text}
      variants={line}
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
            <motion.span className="word" variants={word}>
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </motion.h1>
  );
}
