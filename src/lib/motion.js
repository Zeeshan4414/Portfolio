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

// Lift 1 (v4, throw-in): one character of the hero name, thrown in
// like the section headings (user request 2026-12-21). Each letter
// arcs in from up-left (x -0.35em, y -0.9em, rotate -14deg), falls
// to its slot, lands with a squash (scaleY 0.88), bounces once
// (y -0.12em) and settles. Keyframes, 0.65s per letter; SplitReveal
// staggers 40ms/char, 14 chars, delay 0.1s in Hero -> last letter
// lands ~1.27s. Transform only, layout box never moves (no shift,
// comma is part of the split text), opacity starts at 0.85 so the
// headline is painted immediately (no LCP delay).
export const splitChar = {
  hidden: { x: "-0.35em", y: "-0.9em", rotate: -14, scaleX: 1, scaleY: 1, opacity: 0.85 },
  visible: {
    x: ["-0.35em", "-0.12em", "0em", "0em", "0em"],
    y: ["-0.9em", "-0.55em", "0em", "-0.12em", "0em"],
    rotate: [-14, 5, -2, 1, 0],
    scaleX: [1, 0.98, 1.05, 0.99, 1],
    scaleY: [1, 1.03, 0.88, 1.02, 1],
    opacity: [0.85, 1, 1, 1, 1],
    transition: {
      duration: 0.65,
      times: [0, 0.35, 0.62, 0.82, 1],
      ease: ["easeOut", "easeIn", "easeOut", "easeIn"],
    },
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

// --- Phase 3.5 v11: front throw, professional choreography ---
// Paint thrown FROM THE FRONT (x stays 0, starts large/close/
// blurred on the viewer side, shrinks away to the wall), splat,
// short pause, heading falls onto the paint. v11 tightens the
// total 1.75s -> 1.35s desktop (1.25s mobile): five headings a
// page must feel like a signature, not a wait. Beats stay
// readable: approach 0.38s, impact, recoil, settled paint by
// 0.62s, heading falls 0.72s, lands 1.05s with squash/bounces,
// splash pulses at impact, settled 1.35s. Transform/opacity
// only except blur <0.4s on the one paint element (depth cue).
// No will-change in Head.jsx: framer-motion promotes during the
// animation and releases after, avoiding five permanent layers.

export const paintThrow = {
  hidden: { x: 0, y: 48, rotate: -6, scaleX: 2.4, scaleY: 2.4, opacity: 0, filter: "blur(8px)" },
  visible: {
    x: [0, 0, 0, 0, 0, 0, 0, 0, 0],
    y: [48, 26, 2, -3, 0, 0, 3, 0, 0],
    rotate: [-6, -3, 1.6, -1, 0, 0, 0, 0, 0],
    scaleX: [2.4, 1.78, 1.32, 0.95, 1, 1, 1.07, 1, 1],
    scaleY: [2.4, 1.78, 0.8, 1.06, 1, 1, 0.94, 1, 1],
    opacity: [0, 1, 1, 1, 1, 1, 1, 1, 1],
    filter: ["blur(8px)", "blur(4px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)"],
    transition: {
      duration: 1.35,
      times: [0, 0.15, 0.28, 0.38, 0.46, 0.78, 0.83, 0.93, 1],
      ease: ["easeIn", "easeIn", "easeOut", "easeInOut", "linear", "easeOut", "easeOut", "linear"],
    },
  },
  // v12 hard failsafe target: final values, instant.
  settled: {
    x: 0, y: 0, rotate: 0, scaleX: 1, scaleY: 1, opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.01 },
  },
};

// Mobile (<640px): start scale 1.95 — near-camera paint fills
// the heading zone without swallowing a 360-390px viewport.
export const paintThrowSmall = {
  hidden: { x: 0, y: 38, rotate: -5, scaleX: 1.95, scaleY: 1.95, opacity: 0, filter: "blur(7px)" },
  visible: {
    x: [0, 0, 0, 0, 0, 0, 0, 0, 0],
    y: [38, 20, 2, -2, 0, 0, 2, 0, 0],
    rotate: [-5, -2.5, 1.3, -0.8, 0, 0, 0, 0, 0],
    scaleX: [1.95, 1.5, 1.29, 0.96, 1, 1, 1.06, 1, 1],
    scaleY: [1.95, 1.5, 0.82, 1.05, 1, 1, 0.95, 1, 1],
    opacity: [0, 1, 1, 1, 1, 1, 1, 1, 1],
    filter: ["blur(7px)", "blur(3px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)"],
    transition: {
      duration: 1.25,
      times: [0, 0.16, 0.29, 0.39, 0.47, 0.78, 0.83, 0.93, 1],
      ease: ["easeIn", "easeIn", "easeOut", "easeInOut", "linear", "easeOut", "easeOut", "linear"],
    },
  },
  settled: {
    x: 0, y: 0, rotate: 0, scaleX: 1, scaleY: 1, opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.01 },
  },
};

// Heading falls onto the paint: held invisible above while the
// paint flies/splats (clipped wrapper in Head.jsx, no ghost),
// gravity drop, squash, two decaying bounces, settle.
export const headingFall = {
  hidden: { y: -92, rotate: -3.5, scaleX: 1, scaleY: 1, opacity: 0 },
  visible: {
    y: [-92, -92, 0, -18, 0, -6, 0],
    rotate: [-3.5, -3.5, 1.2, -0.8, 0.4, -0.15, 0],
    scaleX: [1, 1, 1.07, 0.99, 1.02, 1, 1],
    scaleY: [1, 1, 0.84, 1.04, 0.95, 1.01, 1],
    opacity: [0, 0, 1, 1, 1, 1, 1],
    transition: {
      duration: 1.35,
      times: [0, 0.53, 0.78, 0.87, 0.94, 0.98, 1],
      ease: ["linear", "easeIn", "easeOut", "easeIn", "easeOut", "easeIn"],
    },
  },
  settled: {
    y: 0, rotate: 0, scaleX: 1, scaleY: 1, opacity: 1,
    transition: { duration: 0.01 },
  },
};

export const headingFallSmall = {
  hidden: { y: -72, rotate: -2.5, scaleX: 1, scaleY: 1, opacity: 0 },
  visible: {
    y: [-72, -72, 0, -13, 0, -5, 0],
    rotate: [-2.5, -2.5, 0.9, -0.6, 0.3, -0.1, 0],
    scaleX: [1, 1, 1.06, 0.99, 1.02, 1, 1],
    scaleY: [1, 1, 0.86, 1.03, 0.96, 1.01, 1],
    opacity: [0, 0, 1, 1, 1, 1, 1],
    transition: {
      duration: 1.25,
      times: [0, 0.54, 0.78, 0.87, 0.94, 0.98, 1],
      ease: ["linear", "easeIn", "easeOut", "easeIn", "easeOut", "easeIn"],
    },
  },
  settled: {
    y: 0, rotate: 0, scaleX: 1, scaleY: 1, opacity: 1,
    transition: { duration: 0.01 },
  },
};
