// Phase 3.5 Lift 1 — letter-stagger reveal (PREPARATION ONLY, not applied).
// Masked char rise + slight rotation + elastic (spring) settle, hero only.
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

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { splitChar } from "../../lib/motion";

export default function SplitReveal({ text, className, delay = 0 }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className} aria-hidden="true">
      {text.split("").map((char, i) => (
        <span
          key={i}
          // Mask: clips the char while it rises. The small bottom padding
          // (cancelled by the negative margin) stops descenders clipping.
          className="inline-block overflow-hidden align-bottom"
          style={{ paddingBottom: "0.08em", marginBottom: "-0.08em" }}
        >
          <motion.span
            className="inline-block"
            variants={splitChar}
            initial="hidden"
            animate="visible"
            transition={{ delay: delay + i * 0.025 }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
