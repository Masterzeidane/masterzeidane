// The five spring presets every animation on the site uses.
// stiffness = how hard the spring pulls toward its target.
// damping   = how much friction slows it down (low = more bounce).
// mass is left at Motion's default of 1.

export const springs = {
  // Pointer tracking (magnetic buttons): fast, almost no overshoot, no lag.
  follow: { type: "spring", stiffness: 900, damping: 50 },
  // Landing on a value or springing back after a press: one small overshoot.
  settle: { type: "spring", stiffness: 280, damping: 22 },
  // Big things entering: sections, panels.
  soft: { type: "spring", stiffness: 260, damping: 24 },
  // Small things popping in: badges, chips, the card label.
  pop: { type: "spring", stiffness: 520, damping: 16 },
  // The nav pill: the front edge moves first (lead), the back edge catches up (trail).
  lead: { type: "spring", stiffness: 620, damping: 36 },
  trail: { type: "spring", stiffness: 190, damping: 19 },
  // A press: quick, settles in about 120 ms (Animate UI's press token).
  press: { type: "spring", stiffness: 550, damping: 30, restSpeed: 10 },
} as const;

// Fades use a short tween instead of a spring: opacity has no weight to
// overshoot. ease-out starts fast, so the change is visible on the first frame.
export const fade = { duration: 0.3, ease: [0.23, 1, 0.32, 1] } as const;

// How far things shrink when pressed: buttons 0.97, whole cards 0.985
// (bigger surfaces move less, or they look like they're collapsing).
export const pressScale = { button: 0.97, card: 0.985 } as const;
