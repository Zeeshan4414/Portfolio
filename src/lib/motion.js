// Phase 3 — shared motion module (DRAFT, not applied, nothing pushed).
// Prepared 2026-12-07 while Phase 2 waits on screenshots; Phase 3 does not
// depend on those assets (plan: "Phases 1 and 3 do not depend on them").
//
// One home for every motion variant, so sections stop duplicating motion
// props. Transform + opacity only — both run on the compositor thread.
// No width/height/top/box-shadow/border-color in any variant.
//
// Import note: this uses `framer-motion` because that is the dependency on
// main today (framer-motion@12.23.12). Phase 4 migrates the package to
// `motion` (import from `motion/react`); that migration touches this file
// (and Reveal.jsx) only — every consumer keeps importing from here.

export const EASE = [0.22, 1, 0.36, 1];

// The single section-reveal variant. 0.5s, fires once via Reveal.jsx.
export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
};

// Stagger helper for small groups only: 60-100ms per item, total <= ~400ms,
// groups of <= 6 items (plan, Motion section). Use sparingly.
export const staggerContainer = (stagger = 0.08) => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger },
  },
});

// Reduced-motion substitute: a <=150ms fade instead of a slide.
// Reveal.jsx returns plain children when useReducedMotion() is true, so
// this variant is for components that animate directly and need a
// reduced-motion path of their own.
export const fadeOnly = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.15, ease: "easeOut" },
  },
};

// --- Phase 3.5 additions -------------------------------------------------
// Written against framer-motion (dependency on main today), same as the
// rest of this module, so the Phase 4 motion/react migration still
// touches only this file and Reveal.jsx.

// Lift 1: one character of the hero name. Masked rise (y 110% -> 0, the
// mask is SplitReveal's overflow-hidden wrapper) with a slight rotation
// and an elastic spring settle. Opacity starts at 0.85 — high enough
// that the headline counts as painted on first paint (no LCP delay).
// SplitReveal adds the per-char stagger (25ms); 13 chars + spring
// settle lands at ~0.8s total, then still forever.
export const splitChar = {
  hidden: { y: "110%", rotate: 6, opacity: 0.85 },
  visible: {
    y: "0%",
    rotate: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 260, damping: 18, mass: 0.8 },
  },
};

// Lift 2: gentle idle float for ONE hero element (the avatar).
// Amplitude is small (8px bob, 1.2deg tilt — inside the plan's
// <=8px / <=2deg guardrail) and slow (6s). This is the only
// repeat: Infinity in the Phase 3.5 bundle, and Hero.jsx only applies
// it when the element is on screen and reduced motion is off; the
// Phase 3 CSS baseline also collapses it under prefers-reduced-motion.
export const idleFloat = {
  animate: { y: [0, -8, 0], rotate: [0, 1.2, 0, -1.2, 0] },
  transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
};
