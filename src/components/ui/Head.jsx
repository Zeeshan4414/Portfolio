// Phase 3.5 v13 — "Ink & Interface" section heading.
//
// User approved the modern direction 2026-12-22: the big paint
// splash behind every heading (v7-v12) is retired — playful, but
// repeated five times it read overdone and dated for a MERN
// developer portfolio. The paint identity stays, used modernly:
//   - clean script heading in accent-aware gradient ink
//     (.ink-heading in index.css, readable light + dark);
//   - a hand-drawn paint-stroke underline (SVG path, accent-aware
//     gradient: accent ink -> accent mid, single-accent, v16
//     that draws in after the heading; v14: rainbow retired so
//     the stroke reinforces the chosen accent identity.
//   - one small paint droplet that pops at the stroke's end.
// Choreography ~1.1s: heading rises blur-to-sharp (0.65s),
// stroke draws (0.35s delay, 0.7s), droplet pops (~0.95s).
//
// Visibility guarantee carried over from v12 verbatim (v11 QA:
// headings invisible, blank zones — content first, animation
// second): explicit useRef + useInView, phase state
// ("hidden"|"visible"|"settled"), animate={phase} passed
// DIRECTLY to every animated child, mount/hash rect check,
// 500ms rect-poll failsafe, 6s hard failsafe to "settled".
// Heading is NEVER left invisible.
//
// API unchanged: <Head name width /> (width/size accepted by
// callers, intentionally unused — one proportion system).
// Still an <h2>; anchors/spacing in index.css.
//
// v15 premium pass: typography refinement ONLY (slightly smaller
// display size, tighter leading, thinner/shorter stroke, softer
// droplet). Animation + visibility logic below is untouched.
//
// v20 editorial layer: optional `number` prop (e.g. "01") renders
// a mono tracked eyebrow above the heading — accent number,
// em dash, section label derived from `name` ("About Me" ->
// "ABOUT"), flanked by accent hairlines. Decorative (aria-hidden;
// the h2 carries the accessible name). The eyebrow rides the SAME
// phase state as the heading (explicit animate={phase}, settled
// failsafe), so the visibility guarantee covers it too. Callers
// that pass no number render exactly as before. Heading display
// size stepped up slightly for the editorial hierarchy.

import { useEffect, useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { inkRise, strokeDraw, dropletPop } from "../../lib/motion";
import PropTypes from "prop-types";

// v17: premium geometric sans (Kalam script retired — it
// clashed with the premium system). Bold, tight tracking,
// gradient accent ink + paint-stroke underline kept.
const headingClass =
  "ink-heading font-sans font-bold tracking-[-0.03em] leading-[1.08] text-[2.5rem] sm:text-[3rem] md:text-[3.5rem] text-center";

// Paint-stroke underline + droplet. Decorative: aria-hidden.
// Gradient id is unique per heading (useId) so five headings on
// one page never collide.
const PaintStroke = ({ phase, gradientId }) => (
  <svg
    className="mt-3 w-[min(200px,52vw)] overflow-visible"
    viewBox="0 0 240 16"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient id={gradientId} x1="0" y1="0" x2="240" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="var(--accent-text-color)" />
        <stop offset="100%" stopColor="var(--accent-mid)" />
      </linearGradient>
    </defs>
    {/* Slight hand-drawn arc, tapered feel via round cap. */}
    <motion.path
      d="M4 10 C 60 3, 150 14, 232 6"
      stroke={`url(#${gradientId})`}
      strokeWidth="3.5"
      strokeLinecap="round"
      variants={strokeDraw}
      initial="hidden"
      animate={phase}
    />
    {/* The one droplet: paint identity, signature not poster. */}
    <motion.circle
      cx="238"
      cy="5"
      r="2.6"
      fill="var(--accent-mid)"
      fillOpacity="0.9"
      style={{ originX: "238px", originY: "5px" }}
      variants={dropletPop}
      initial="hidden"
      animate={phase}
    />
  </svg>
);

// Eyebrow label derived from the heading name: "About Me" ->
// "ABOUT", "My Services" -> "SERVICES", "Experience" stays.
const eyebrowLabel = (name) =>
  String(name || "")
    .toUpperCase()
    .replace(/^MY\s+/, "")
    .replace(/\s+ME$/, "")
    .trim();

// Same hidden/visible/settled contract as inkRise, a touch
// quicker so the eyebrow leads the heading in.
const eyebrowRise = {
  hidden: { y: 14, opacity: 0, filter: "blur(4px)" },
  visible: {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
  settled: { y: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 0 } },
};

const Eyebrow = ({ number, label, phase, animated }) => {
  if (!number) return null;
  const className =
    "mb-4 flex items-center justify-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.32em] text-gray-500 dark:text-gray-400";
  const content = (
    <>
      <span
        aria-hidden="true"
        className="h-px w-8 bg-gradient-to-r from-transparent to-[var(--accent-mid)] opacity-60 sm:w-12"
      />
      <span className="-mr-[0.32em]">
        <span className="accent-text font-semibold">{number}</span>
        <span aria-hidden="true"> — </span>
        {label}
      </span>
      <span
        aria-hidden="true"
        className="h-px w-8 bg-gradient-to-r from-[var(--accent-mid)] to-transparent opacity-60 sm:w-12"
      />
    </>
  );
  if (!animated) {
    return (
      <p aria-hidden="true" className={className}>
        {content}
      </p>
    );
  }
  return (
    <motion.p
      aria-hidden="true"
      className={className}
      variants={eyebrowRise}
      initial="hidden"
      animate={phase}
    >
      {content}
    </motion.p>
  );
};

const Head = ({ name, number }) => {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef(null);
  const gradientId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const inView = useInView(rootRef, {
    once: true,
    margin: "0px 0px -40px 0px",
    amount: 0.1,
  });
  const [phase, setPhase] = useState("hidden");

  useEffect(() => {
    if (inView) setPhase((p) => (p === "hidden" ? "visible" : p));
  }, [inView]);

  // v12 failsafes, unchanged: mount/hash rect check, 500ms poll
  // while hidden, 6s hard settle. Worst case the draw-in is
  // skipped; the heading and stroke are never invisible.
  useEffect(() => {
    if (phase !== "hidden") return undefined;
    const nearViewport = () => {
      const el = rootRef.current;
      if (!el) return false;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 0;
      return r.bottom > -240 && r.top < vh + 240;
    };
    if (nearViewport()) {
      setPhase("visible");
      return undefined;
    }
    const poll = window.setInterval(() => {
      if (nearViewport()) setPhase("visible");
    }, 500);
    const hard = window.setTimeout(() => setPhase("settled"), 6000);
    return () => {
      window.clearInterval(poll);
      window.clearTimeout(hard);
    };
  }, [phase]);

  const root =
    "head relative w-full flex flex-col items-center text-center px-4 mb-8 md:mb-10";

  if (reduceMotion) {
    return (
      <div ref={rootRef} className={root}>
        <Eyebrow number={number} label={eyebrowLabel(name)} phase="settled" animated={false} />
        <h2 className={headingClass}>{name}</h2>
        <PaintStroke phase="settled" gradientId={gradientId} />
      </div>
    );
  }

  return (
    <div ref={rootRef} className={root}>
      <Eyebrow number={number} label={eyebrowLabel(name)} phase={phase} animated />
      <motion.h2
        className={headingClass}
        variants={inkRise}
        initial="hidden"
        animate={phase}
      >
        {name}
      </motion.h2>
      <PaintStroke phase={phase} gradientId={gradientId} />
    </div>
  );
};

PaintStroke.propTypes = {
  phase: PropTypes.oneOf(["hidden", "visible", "settled"]).isRequired,
  gradientId: PropTypes.string.isRequired,
};

Eyebrow.propTypes = {
  number: PropTypes.string,
  label: PropTypes.string.isRequired,
  phase: PropTypes.oneOf(["hidden", "visible", "settled"]).isRequired,
  animated: PropTypes.bool,
};

Head.propTypes = {
  name: PropTypes.string.isRequired,
  number: PropTypes.string,
};

export default Head;
