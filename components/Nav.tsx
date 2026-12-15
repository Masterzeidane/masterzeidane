"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { springs } from "@/lib/springs";
// Animate UI: a ready-made scroll progress bar (the thin line under the nav).
import { ScrollProgress, ScrollProgressProvider } from "@animate-ui/react/primitives/scroll-progress";

// A plain top nav with one moving part: a stretchy pill under the link of the
// section you're reading.
//
// The pill is described by two numbers: where its left edge is and where its
// right edge is. Each edge has its own spring. When the pill moves right, the
// right edge leads ("lead", 620/36, fast) and the left edge trails ("trail",
// 190/19, slower), so the pill stretches out and then catches up. Moving left,
// the roles swap.
//
// Only transform is animated: the pill is a 1 px wide bar that is moved with
// translateX (x = left edge) and stretched with scaleX (width = right - left).

const links = [
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "cv", label: "CV" },
  { id: "contact", label: "Contact" },
];

export function Nav({ spy = false }: { spy?: boolean }) {
  const [active, setActive] = useState<string | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const left = useMotionValue(0);
  const right = useMotionValue(0);
  // width is worked out from the two edges every time either one moves.
  const width = useTransform(() => Math.max(0, right.get() - left.get()));
  const lastLeft = useRef(0);

  // Scroll spy: watch the sections and mark the one crossing the middle of the
  // screen as active. The hero (#top) counts as "no section".
  useEffect(() => {
    if (!spy) return;
    const ids = ["top", ...links.map((l) => l.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id === "top" ? null : entry.target.id);
          }
        }
      },
      // A thin band in the middle of the screen: a section is "active" while
      // it covers that band.
      { rootMargin: "-45% 0px -50% 0px" }
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [spy]);

  // Where the active link sits, measured from the left of the links box.
  function measure() {
    const box = boxRef.current;
    if (!box || !active) return null;
    const link = box.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!link) return null;
    return { left: link.offsetLeft, right: link.offsetLeft + link.offsetWidth };
  }

  // Move the pill whenever the active link changes.
  useLayoutEffect(() => {
    const target = measure();
    if (!target) return;

    const wasHidden = right.get() - left.get() <= 0;
    if (reduceMotion || wasHidden) {
      // First appearance, or reduced motion: jump straight there.
      left.set(target.left);
      right.set(target.right);
    } else {
      const movingRight = target.left > lastLeft.current;
      animate(left, target.left, movingRight ? springs.trail : springs.lead);
      animate(right, target.right, movingRight ? springs.lead : springs.trail);
    }
    lastLeft.current = target.left;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, reduceMotion]);

  // If the window is resized or the fonts finish loading, the links change
  // width. Snap the pill to the new place without animating.
  useEffect(() => {
    function snap() {
      const target = measure();
      if (!target) return;
      left.set(target.left);
      right.set(target.right);
    }
    window.addEventListener("resize", snap);
    document.fonts?.ready.then(snap);
    return () => window.removeEventListener("resize", snap);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return (
    // ScrollProgressProvider (global) reads how far down the page you are.
    // ScrollProgress draws it as a bar stretched with scaleX (a transform),
    // smoothed by the "follow" spring so it tracks the scroll without lag.
    <ScrollProgressProvider global transition={{ stiffness: springs.follow.stiffness, damping: springs.follow.damping }}>
    <div className="nav-bar">
    <ScrollProgress mode="scaleX" className="scroll-progress" aria-hidden="true" />
    <nav className="nav" aria-label="Main">
      <Link href="/" className="nav-name">
        Zidane<span className="accent">.</span>
      </Link>
      <div className="nav-links" ref={boxRef}>
        <ul>
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`/#${link.id}`}
                data-id={link.id}
                aria-current={active === link.id ? "true" : undefined}
                onClick={() => spy && setActive(link.id)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <motion.span
          className="nav-pill"
          aria-hidden="true"
          style={{ x: left, scaleX: width, opacity: active ? 1 : 0 }}
        />
      </div>
    </nav>
    </div>
    </ScrollProgressProvider>
  );
}
