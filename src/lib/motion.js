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

// --- Phase 3.5 v7: paint thrown FROM THE FRONT --------------------------
// User correction 2026-12-22: "if anyone throw color its from front
// side". The thrower stands on the viewer's side of the wall, so the
// paint starts CLOSE TO CAMERA — large, blurred, low in frame — and
// travels AWAY from the viewer toward the wall, shrinking in
// perspective, accelerating (easeIn) until it hits. No side entry,
// no back entry, x stays ~0 the whole flight.
//
// Timeline (desktop, total 1.42s shared with headingFall):
//  0.00s  scale 2.50, y +52, rotate -7, blur 7px, opacity 0
//         (a blob of paint right in front of the viewer)
//  0.14s  scale 1.72, y +26, blur 3px — flying away, shrinking
//  0.33s  IMPACT: scaleX 1.28 / scaleY 0.80 spread squash, blur 0,
//         droplets burst along the wall (paintDroplet, delay 0.33)
//  0.45s  recoil scaleX 0.96 / scaleY 1.06
//  0.55s  settled paint scale 1; drips run down (paintDrip)
//  ~0.68s heading starts falling (headingFall); splash pulses at
//         heading impact ~1.02s (keyframed below), settles by 1.14s.
// Blur is filter-only and lasts <0.35s on one element; it is the
// depth cue that sells "close to camera". Everything else is
// transform/opacity on the compositor.

export const paintThrow = {
  hidden: { x: 0, y: 52, rotate: -7, scaleX: 2.5, scaleY: 2.5, opacity: 0, filter: "blur(7px)" },
  visible: {
    x: [0, 0, 0, 0, 0, 0, 0, 0],
    y: [52, 26, 2, -3, 0, 0, 3, 0],
    rotate: [-7, -3, 1.5, -1, 0, 0, 0, 0],
    scaleX: [2.5, 1.72, 1.28, 0.96, 1, 1, 1.07, 1],
    scaleY: [2.5, 1.72, 0.8, 1.06, 1, 1, 0.94, 1],
    opacity: [0, 1, 1, 1, 1, 1, 1, 1],
    filter: ["blur(7px)", "blur(3px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)"],
    transition: {
      duration: 1.42,
      times: [0, 0.1, 0.23, 0.32, 0.39, 0.68, 0.72, 0.8],
      ease: ["easeIn", "easeIn", "easeOut", "easeInOut", "linear", "easeOut", "easeOut"],
    },
  },
};

// Mobile (<640px): same front throw, smaller starting scale so the
// near-camera blob never swallows a 360-390px viewport.
export const paintThrowSmall = {
  hidden: { x: 0, y: 38, rotate: -6, scaleX: 1.9, scaleY: 1.9, opacity: 0, filter: "blur(6px)" },
  visible: {
    x: [0, 0, 0, 0, 0, 0, 0, 0],
    y: [38, 18, 2, -2, 0, 0, 2, 0],
    rotate: [-6, -2.5, 1.2, -0.8, 0, 0, 0, 0],
    scaleX: [1.9, 1.42, 1.24, 0.97, 1, 1, 1.06, 1],
    scaleY: [1.9, 1.42, 0.83, 1.04, 1, 1, 0.95, 1],
    opacity: [0, 1, 1, 1, 1, 1, 1, 1],
    filter: ["blur(6px)", "blur(2.5px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)"],
    transition: {
      duration: 1.36,
      times: [0, 0.1, 0.23, 0.32, 0.39, 0.68, 0.72, 0.8],
      ease: ["easeIn", "easeIn", "easeOut", "easeInOut", "linear", "easeOut", "easeOut"],
    },
  },
};

// Heading falls onto the paint: held above (invisible) until the
// paint has landed, then gravity drop, squash, bounce, settle.
export const headingFall = {
  hidden: { y: -150, rotate: -4, scaleX: 1, scaleY: 1, opacity: 0 },
  visible: {
    y: [-150, -150, 0, -20, 0, -7, 0],
    rotate: [-4, -4, 1.5, -1, 0.5, -0.2, 0],
    scaleX: [1, 1, 1.07, 0.99, 1.03, 1, 1],
    scaleY: [1, 1, 0.84, 1.04, 0.95, 1.01, 1],
    opacity: [0, 0, 1, 1, 1, 1, 1],
    transition: {
      duration: 1.42,
      times: [0, 0.48, 0.72, 0.82, 0.9, 0.96, 1],
      ease: ["linear", "easeIn", "easeOut", "easeIn", "easeOut", "easeIn"],
    },
  },
};

export const headingFallSmall = {
  hidden: { y: -96, rotate: -3, scaleX: 1, scaleY: 1, opacity: 0 },
  visible: {
    y: [-96, -96, 0, -13, 0, -5, 0],
    rotate: [-3, -3, 1, -0.7, 0.3, -0.1, 0],
    scaleX: [1, 1, 1.06, 0.99, 1.02, 1, 1],
    scaleY: [1, 1, 0.86, 1.03, 0.96, 1.01, 1],
    opacity: [0, 0, 1, 1, 1, 1, 1],
    transition: {
      duration: 1.36,
      times: [0, 0.48, 0.72, 0.82, 0.9, 0.96, 1],
      ease: ["linear", "easeIn", "easeOut", "easeIn", "easeOut", "easeIn"],
    },
  },
};

// Paint droplet burst at splash impact (~0.33s). Custom prop = index;
// each droplet flies out on its own vector, arcs down under gravity,
// fades. Transform/opacity only, pointer-events-none in Head.jsx.
const DROPLET_VECTORS = [
  [-120, -46], [-78, -72], [-30, -88], [34, -84], [82, -64], [124, -38],
  [-104, 6], [108, 2],
];
export const paintDroplet = {
  hidden: { x: 0, y: 0, scale: 0, opacity: 0 },
  visible: (i) => {
    const [dx, dy] = DROPLET_VECTORS[i % DROPLET_VECTORS.length];
    return {
      x: [0, dx * 0.72, dx],
      y: [0, dy, dy + 52],
      scale: [0, 1, 0.55],
      opacity: [0, 1, 0],
      transition: {
        duration: 0.62,
        delay: 0.33,
        times: [0, 0.45, 1],
        ease: ["easeOut", "easeIn"],
      },
    };
  },
};

// Paint drips: after impact, runs of paint elongate downward under
// gravity and stop (scaleY from the top edge, transformBox fill-box
// in Head.jsx). Custom prop = per-drip delay offset. Starts just
// after the splat settles (~0.5s), done before heading lands.
export const paintDrip = {
  hidden: { scaleY: 0, opacity: 0 },
  visible: (delay = 0) => ({
    scaleY: [0, 1.06, 1],
    opacity: [0, 0.65, 0.65],
    transition: {
      duration: 0.55,
      delay: 0.48 + delay,
      times: [0, 0.75, 1],
      ease: ["easeIn", "easeOut"],
    },
  }),
};
