// Phase 3.5 Lift 1 v3 — letter-stagger reveal (PREPARATION ONLY).
// v3 (QA: v2 entrance oversized/tilted, comma detached, shift):
// 45ms per-char stagger and a contained rise/rotation/scale in
// motion.js — clearly visible (~1.1s total) but letters never
// exceed their final layout box. Comma is part of the split text
// in Hero, so it travels with the name. Mask padding 0.12em so
// rotated letters do not clip.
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
          style={{ paddingTop: "0.12em", marginTop: "-0.12em", paddingBottom: "0.12em", marginBottom: "-0.12em" }}
        >
          <motion.span
            className="inline-block"
            variants={splitChar}
            initial="hidden"
            animate="visible"
            transition={{ delay: delay + i * 0.045 }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
