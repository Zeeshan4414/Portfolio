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

// The single section-reveal variant. v2 (2026-12-21, user feedback:
// animation was not visible enough): travel raised 24px -> 44px and
// duration 0.5s -> 0.65s so the rise is actually noticeable, still
// transform/opacity only, fires once via Reveal.jsx.
export const fadeUp = {
  hidden: { opacity: 0, y: 44 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE },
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

// Lift 1 (v3, contained): one character of the hero name. QA on v2:
// letters started oversized/tilted outside their final box, comma
// detached, layout shifted. v3 keeps the stagger clearly visible
// but contained: masked rise y 90% -> 0 (mask clips it), rotation
// 8deg -> 0, scale 0.85 -> 1 (never larger than final size beyond a
// ~1% spring overshoot), spring stiffness 200 / damping 16.
// Opacity still starts at 0.85 (no LCP delay). SplitReveal staggers
// 45ms/char; 14 chars + settle lands at ~1.1s total, then still.
export const splitChar = {
  hidden: { y: "90%", rotate: 8, scale: 0.85, opacity: 0.85 },
  visible: {
    y: "0%",
    rotate: 0,
    scale: 1,
    opacity: 1,
    transition: { type: "spring", stiffness: 200, damping: 16, mass: 0.9 },
  },
};

// Lift 2 (v2, stronger): idle float for ONE hero element (the avatar).
// User feedback was that a few px was invisible, so amplitude is now a
// clearly visible 16px bob with +-2.5deg tilt on a 5s cycle. These
// are the only repeat: Infinity animations in the bundle, and Hero.jsx
// only applies them when the element is on screen and reduced motion
// is off; the Phase 3 CSS baseline also collapses them under
// prefers-reduced-motion.
export const idleFloat = {
  animate: { y: [0, -16, 0], rotate: [0, 2.5, 0, -2.5, 0] },
  transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
};

// Companion shadow for the float: as the avatar rises the shadow
// shrinks and lightens, as it lands the shadow grows back — the
// levitation cue the reference site uses. Same 5s cycle, transform/
// opacity only, same on-screen + reduced-motion gating in Hero.jsx.
export const idleShadow = {
  animate: { scale: [1, 0.78, 1], opacity: [1, 0.5, 1] },
  transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
};
