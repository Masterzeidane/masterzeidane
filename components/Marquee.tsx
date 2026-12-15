"use client";

import { useRef } from "react";
import { useInView } from "motion/react";

// Effect 5: the stack strip scrolls sideways forever, in plain CSS.
//
// The list is written twice in a row. The track moves from 0 to -50% of its
// own width, which is exactly one copy. At that moment the second copy sits
// where the first one started, so the jump back to 0 can't be seen.
// See .marquee-track in globals.css.
//
// The one piece of JavaScript: useInView tells us when the strip is off screen,
// and data-paused stops the animation there, so it costs nothing while you're
// reading another section.

export function Marquee({ items }: { items: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <div className="marquee" ref={ref} data-paused={inView ? undefined : ""}>
      <ul className="marquee-track">
        {items.map((item) => (
          <li key={item} className="marquee-item">
            {item}
          </li>
        ))}
        {/* The copy is hidden from screen readers so they read the list once. */}
        {items.map((item) => (
          <li key={`${item}-copy`} className="marquee-item" aria-hidden="true">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
