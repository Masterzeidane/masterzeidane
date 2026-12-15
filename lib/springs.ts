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
} as const;
