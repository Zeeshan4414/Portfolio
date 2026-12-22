// Phase 3.5 Lift 1 v4 — letter throw-in reveal (PREPARATION ONLY).
// v4 (user request: real throw animation): each letter arcs in
// from up-left, lands with a squash and one bounce (splitChar
// keyframes in motion.js), 40ms stagger, ~1.27s total. No mask:
// the old overflow-hidden mask would clip the arc. Letters move
// by transform only, so layout never shifts and the comma (part
// of the split text in Hero) lands with the name.
// Guardrails (plan Lift 1):
// - Transform only; opacity starts at 0.85 (high) so the headline counts
//   as painted immediately and LCP is not delayed by a fade from 0.
// - Text occupies its final layout from first paint (no height /
//   letter-spacing animation), so no layout shift.
// - Accessibility: the parent heading carries the full text in aria-label;
//   every split span here is aria-hidden, so screen readers never hear
//   the name letter-by-letter. Never use this for shaping scripts
//   (Arabic/Devanagari/Thai) — char-splitting breaks letter joining.
// - Reduced motion: renders plain text instantly, no spans, no motion.
// - Fires once on mount (hero entrance), never replays on scroll.

import { motion, useReducedMotion } from "framer-motion";
import { splitChar } from "../../lib/motion";
import PropTypes from "prop-types";

export default function SplitReveal({ text, className, delay = 0 }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className} aria-hidden="true">
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          className="inline-block origin-bottom"
          variants={splitChar}
          initial="hidden"
          animate="visible"
          transition={{ delay: delay + i * 0.04 }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

SplitReveal.propTypes = {
  text: PropTypes.string.isRequired,
  className: PropTypes.string,
  delay: PropTypes.number,
};
