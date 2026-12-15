"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import type { Project } from "@/lib/content";
import { useCanHover } from "@/lib/useCanHover";
import { pressScale, springs } from "@/lib/springs";
// Animate UI: Tilt turns the card a few degrees toward the pointer, in 3D.
import { Tilt, TiltContent } from "@animate-ui/react/primitives/effects/tilt";

// Effect 3: on hover the card lifts 4 px, its image zooms to 1.05x, and the
// label slides in.
//
// Only the card has whileHover="hover". Its children don't listen for hover at
// all: they just have a variant with the same name ("hover"), and Motion passes
// the parent's state down to them. The image frame has overflow: hidden, so the
// zoomed image is clipped and never spills out of the card.

// Each part has its own spring, chosen for what it is:
// the card lands ("settle", 280/22), the big image moves gently ("soft", 260/24),
// and the small label pops ("pop", 520/16).

const card: Variants = {
  rest: { y: 0, transition: springs.settle },
  hover: { y: -4, transition: springs.settle },
};

const image: Variants = {
  rest: { scale: 1, transition: springs.soft },
  hover: { scale: 1.05, transition: springs.soft },
};

const label: Variants = {
  rest: { opacity: 0, x: -8, transition: springs.pop },
  hover: { opacity: 1, x: 0, transition: springs.pop },
};

export function ProjectCard({ project }: { project: Project }) {
  const reduceMotion = useReducedMotion();
  const canHover = useCanHover();
  // On phones, or with reduced motion, the card stays still and the label is
  // simply shown, so nothing depends on hovering.
  const animated = canHover && !reduceMotion;

  const mainHref = project.caseStudyUrl ?? project.githubUrl ?? project.liveUrl;
  const mainIsInternal = mainHref.startsWith("/");

  const thumbnail = (
    <div className="card-frame">
      <motion.div className="card-image" variants={animated ? image : undefined}>
        {project.imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          // loading="lazy": the browser only downloads it when it's about to
          // scroll into view, so the first screen loads faster.
          <img src={project.imageSrc} alt={project.imageAlt} loading="lazy" decoding="async" />
        ) : (
          // PLACEHOLDER panel until a real screenshot is added in content.ts
          <span className="card-placeholder">
            {project.name}
            <small>Screenshot coming</small>
          </span>
        )}
      </motion.div>
    </div>
  );

  return (
    // Tilt listens to the mouse over the card and rotates TiltContent up to
    // 6 degrees toward it (rotateX / rotateY, transforms only), on the "follow"
    // spring. maxTilt is 0 on touch screens and with reduced motion, so the
    // card stays flat there. Animate UI also turns it off under reduced motion.
    <Tilt
      maxTilt={animated ? 6 : 0}
      perspective={900}
      transition={{ stiffness: springs.follow.stiffness, damping: springs.follow.damping }}
    >
    <TiltContent>
    <motion.article
      className="card"
      variants={animated ? card : undefined}
      initial={animated ? "rest" : undefined}
      animate={animated ? "rest" : undefined}
      whileHover={animated ? "hover" : undefined}
      // Press: the whole card shrinks to 98.5% (less than a button's 97%,
      // because it's bigger). This works on touch screens too.
      whileTap={reduceMotion ? undefined : { scale: pressScale.card }}
      transition={{ scale: springs.press }}
    >
      {mainIsInternal ? (
        <Link href={mainHref} className="card-main">
          {thumbnail}
          <h3>{project.name}</h3>
        </Link>
      ) : (
        <a href={mainHref} className="card-main">
          {thumbnail}
          <h3>{project.name}</h3>
        </a>
      )}

      <p className="card-summary">{project.summary}</p>

      <ul className="tags">
        {project.stack.map((tech) => (
          <li key={tech} className="tag">
            {tech}
          </li>
        ))}
      </ul>

      <div className="card-links">
        <a href={project.liveUrl}>Live</a>
        {project.githubUrl ? <a href={project.githubUrl}>GitHub</a> : null}
        <motion.span
          className="card-label"
          aria-hidden="true"
          variants={animated ? label : undefined}
        >
          {project.hoverLabel}
        </motion.span>
      </div>
    </motion.article>
    </TiltContent>
    </Tilt>
  );
}
