// Phase 3 — shared reveal primitive (DRAFT, not applied, nothing pushed).
// Prepared 2026-12-07 while Phase 2 waits on screenshots.
//
// The single <Reveal> wrapper every section migrates to. Fires once, then
// never re-observes. Under prefers-reduced-motion it returns plain children
// — content renders instantly, no sliding, parallax, pinging or looping.
//
// v3: optional `y` prop so the hero can use a small 16px rise
// (QA: 44px hero reveals read as CTAs jumping) while sections keep
// the clearly visible 44px rise.
// v2 (2026-12-21, user feedback: reveals too subtle to notice):
// travel 24px -> 44px, duration 0.5s -> 0.65s, viewport margin
// -60px -> -40px so the rise starts a touch earlier and is seen.
// Still transform/opacity only, fires once, plain under reduced motion.
//
// Usage (after migration):
//   import Reveal from "@/components/ui/Reveal"; // or relative path
//   <Reveal><AboutSection /></Reveal>
//   <Reveal delay={0.1}>…</Reveal>   // small stagger only, total <= ~400ms
//
// The animate props live here (not in the fadeUp variant) so the `delay`
// prop actually applies — a variant's own transition would override a
// component-level transition. fadeUp in src/lib/motion.js is the same
// values (opacity 0→1, y 24→0, 0.5s, ease [0.22,1,0.36,1]) for components
// that animate directly.
//
// Import note: `framer-motion` is the dependency on main today.
// Phase 4 migrates to `motion` (motion/react); that change lands here and
// in src/lib/motion.js only — consumers are untouched.

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/motion";
import PropTypes from "prop-types";

export default function Reveal({ children, delay = 0, y = 44, className }) {
  const reduceMotion = useReducedMotion();

  // Reduced motion is a first-class rendering path, not a patch:
  // no animation at all, content is simply there.
  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      // v6 anti-flicker: own compositor layer + hidden backface so
      // the rise never repaints card shadows/blur per frame.
      style={{ willChange: "transform, opacity", backfaceVisibility: "hidden", transform: "translateZ(0)" }}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.65, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

Reveal.propTypes = {
  children: PropTypes.node.isRequired,
  delay: PropTypes.number,
  y: PropTypes.number,
  className: PropTypes.string,
};
