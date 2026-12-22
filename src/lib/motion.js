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

// --- Phase 3.5 v4: real "throw-in" --------------------------------------
// User asked for headings thrown in like a real object: arc, landing
// bounce/settle, coloured background staying visible (Head.jsx).
// Gravity feel via keyframes: easeOut while rising to the arc peak,
// easeIn while falling, squash on landing (scaleY down / scaleX out,
// origin-bottom in Head.jsx), then two decaying bounces. Transform +
// opacity only. Fires once via whileInView in Head.jsx.
//
// Desktop trajectory (0.95s): launched from x -170px / y +24px,
// rotated -11deg; peaks at y -84px around 32% (x -95, rotate +7);
// falls to land at 68% (x 0, y 0, squash 0.86/1.06); bounces to
// y -16px at 82% and y -6px at 92%; settles at 100% fully visible.
export const throwIn = {
  hidden: { x: -170, y: 24, rotate: -11, scaleX: 1, scaleY: 1, opacity: 0 },
  visible: {
    x: [-170, -95, -25, 0, 0, 0, 0],
    y: [24, -84, -38, 0, -16, -6, 0],
    rotate: [-11, 7, -3, 1.5, -1, 0.4, 0],
    scaleX: [1, 0.98, 1, 1.06, 0.99, 1, 1],
    scaleY: [1, 1.04, 1, 0.86, 1.03, 0.98, 1],
    opacity: [0, 1, 1, 1, 1, 1, 1],
    transition: {
      duration: 0.95,
      times: [0, 0.32, 0.55, 0.68, 0.82, 0.92, 1],
      ease: ["easeOut", "easeIn", "easeIn", "easeOut", "easeIn", "easeOut"],
    },
  },
};

// Mobile (<640px): same throw, roughly half the distance/rotation so
// the heading never leaves a 360-390px viewport mid-flight.
export const throwInSmall = {
  hidden: { x: -80, y: 16, rotate: -6, scaleX: 1, scaleY: 1, opacity: 0 },
  visible: {
    x: [-80, -45, -12, 0, 0, 0, 0],
    y: [16, -48, -20, 0, -10, -4, 0],
    rotate: [-6, 4, -2, 1, -0.6, 0.3, 0],
    scaleX: [1, 0.99, 1, 1.05, 0.99, 1, 1],
    scaleY: [1, 1.03, 1, 0.88, 1.02, 0.99, 1],
    opacity: [0, 1, 1, 1, 1, 1, 1],
    transition: {
      duration: 0.9,
      times: [0, 0.32, 0.55, 0.68, 0.82, 0.92, 1],
      ease: ["easeOut", "easeIn", "easeIn", "easeOut", "easeIn", "easeOut"],
    },
  },
};

// --- Phase 3.5 v8: paint thrown FROM THE FRONT, readable ----------
// User correction 2026-12-22: throw colour from the FRONT side,
// self-made splash, colours matching the previous multicolour
// image. v7 QA: sequencing read, but the throw was too fast/small
// to register — the large/close start was never seen. v8 slows
// the approach so the eye tracks large+blurred (close to camera)
// shrinking away to the wall, then splat. x stays 0 throughout.
//
// Timeline (desktop, total 1.75s shared with headingFall):
//  0.00s  scale 3.20, y +72, rotate -8, blur 10px, opacity 0
//         (paint right in front of the viewer, low in frame)
//  0.25s  scale 2.25, y +40, blur 6px — flying away, shrinking
//  0.50s  IMPACT: scaleX 1.38 / scaleY 0.76 spread squash,
//         blur 0; multicolour droplets burst (delay 0.50)
//  0.66s  recoil scaleX 0.94 / scaleY 1.08
//  0.82s  settled paint scale 1; drips run (paintDrip ~0.85+)
//  0.95s  heading starts falling; lands 1.35s, splash pulses
//         at impact, bounces, all settled by 1.75s.
// Blur is filter-only, <0.5s, one element: the depth cue.

export const paintThrow = {
  hidden: { x: 0, y: 72, rotate: -8, scaleX: 3.2, scaleY: 3.2, opacity: 0, filter: "blur(10px)" },
  visible: {
    x: [0, 0, 0, 0, 0, 0, 0, 0],
    y: [72, 40, 3, -4, 0, 0, 4, 0],
    rotate: [-8, -4, 2, -1.2, 0, 0, 0, 0],
    scaleX: [3.2, 2.25, 1.38, 0.94, 1, 1, 1.09, 1],
    scaleY: [3.2, 2.25, 0.76, 1.08, 1, 1, 0.92, 1],
    opacity: [0, 1, 1, 1, 1, 1, 1, 1],
    filter: ["blur(10px)", "blur(6px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)"],
    transition: {
      duration: 1.75,
      times: [0, 0.14, 0.29, 0.38, 0.47, 0.74, 0.79, 0.88],
      ease: ["easeIn", "easeIn", "easeOut", "easeInOut", "linear", "easeOut", "easeOut"],
    },
  },
};

// Mobile (<640px): same front throw, start scale 2.30 so the
// near-camera paint fills but never swallows a 360-390px screen.
export const paintThrowSmall = {
  hidden: { x: 0, y: 54, rotate: -7, scaleX: 2.3, scaleY: 2.3, opacity: 0, filter: "blur(8px)" },
  visible: {
    x: [0, 0, 0, 0, 0, 0, 0, 0],
    y: [54, 30, 3, -3, 0, 0, 3, 0],
    rotate: [-7, -3.5, 1.6, -1, 0, 0, 0, 0],
    scaleX: [2.3, 1.72, 1.34, 0.95, 1, 1, 1.08, 1],
    scaleY: [2.3, 1.72, 0.79, 1.06, 1, 1, 0.93, 1],
    opacity: [0, 1, 1, 1, 1, 1, 1, 1],
    filter: ["blur(8px)", "blur(4px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)"],
    transition: {
      duration: 1.65,
      times: [0, 0.15, 0.27, 0.37, 0.46, 0.74, 0.79, 0.88],
      ease: ["easeIn", "easeIn", "easeOut", "easeInOut", "linear", "easeOut", "easeOut"],
    },
  },
};

// Heading falls onto the paint: held above (invisible) while the
// paint flies and splats, then gravity drop, squash, bounce.
export const headingFall = {
  // v9: fully hidden pre-trigger (opacity 0 + clipped wrapper in
  // Head.jsx, no ghost peek); fall starts at -120 inside the clip
  // box, never under the navbar on anchor landing.
  hidden: { y: -120, rotate: -4, scaleX: 1, scaleY: 1, opacity: 0 },
  visible: {
    y: [-120, -120, 0, -24, 0, -8, 0],
    rotate: [-4, -4, 1.5, -1, 0.5, -0.2, 0],
    scaleX: [1, 1, 1.08, 0.99, 1.03, 1, 1],
    scaleY: [1, 1, 0.82, 1.05, 0.94, 1.01, 1],
    opacity: [0, 0, 1, 1, 1, 1, 1],
    transition: {
      duration: 1.75,
      times: [0, 0.54, 0.77, 0.86, 0.93, 0.97, 1],
      ease: ["linear", "easeIn", "easeOut", "easeIn", "easeOut", "easeIn"],
    },
  },
};

export const headingFallSmall = {
  hidden: { y: -92, rotate: -3, scaleX: 1, scaleY: 1, opacity: 0 },
  visible: {
    y: [-92, -92, 0, -16, 0, -6, 0],
    rotate: [-3, -3, 1, -0.7, 0.3, -0.1, 0],
    scaleX: [1, 1, 1.07, 0.99, 1.02, 1, 1],
    scaleY: [1, 1, 0.84, 1.04, 0.95, 1.01, 1],
    opacity: [0, 0, 1, 1, 1, 1, 1],
    transition: {
      duration: 1.65,
      times: [0, 0.55, 0.76, 0.85, 0.92, 0.97, 1],
      ease: ["linear", "easeIn", "easeOut", "easeIn", "easeOut", "easeIn"],
    },
  },
};

// Multicolour droplet burst at impact (0.50s desktop; mobile
// impact 0.45s — droplets use 0.48s as the shared compromise).
// Larger vectors than v7 so the burst reads at the bigger splash
// size. Custom prop = index; colours assigned in Head.jsx.
// v9: vectors contained within the 560x300 splash bounds.
const DROPLET_VECTORS = [
  [-150, -56], [-96, -88], [-38, -104], [42, -100], [104, -76], [152, -44],
  [-132, 8], [136, 2],
];
export const paintDroplet = {
  hidden: { x: 0, y: 0, scale: 0, opacity: 0 },
  visible: (i) => {
    const [dx, dy] = DROPLET_VECTORS[i % DROPLET_VECTORS.length];
    return {
      x: [0, dx * 0.72, dx],
      y: [0, dy, dy + 56],
      scale: [0, 1, 0.55],
      opacity: [0, 1, 0],
      transition: {
        duration: 0.72,
        delay: 0.48,
        times: [0, 0.45, 1],
        ease: ["easeOut", "easeIn"],
      },
    };
  },
};

// Paint drips elongate after the splat settles (~0.85s).
export const paintDrip = {
  hidden: { scaleY: 0, opacity: 0 },
  visible: (delay = 0) => ({
    scaleY: [0, 1.08, 1],
    opacity: [0, 1, 1],
    transition: {
      duration: 0.6,
      delay: 0.85 + delay,
      times: [0, 0.75, 1],
      ease: ["easeIn", "easeOut"],
    },
  }),
};
