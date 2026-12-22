// Phase 3.5 v15 PREMIUM PASS (part B, SkillsPicker) — matches the
// About card system; backdrop blur and blanket transitions REMOVED
// (flicker lesson: explicit transition lists only, hover lift is
// motion-safe and disabled chips no longer lift). Neutral counter
// pill with accent dot, hairline dashed tray, ghost undo/reset,
// accent focus rings. Logic, 44px targets, aria untouched.
// Phase 3.5 v3 — Build Your Stack polish (PREPARATION ONLY).
// Base: v2 SkillsPicker.jsx (PR #4). QA issues fixed in v3:
// - Card now has real contrast in light + dark (was white/10 glass
//   that vanished into the page background).
// - Tray is a fixed 6-slot grid (2 cols mobile / 3 sm / 6 lg), each
//   slot exactly 44px tall whether empty or filled, so picking can
//   never expand the tray or shift content below it. Empty slots
//   show a faint number; filled slots are the chip itself.
// - Tray chips and pool chips are the same fixed height (h-11).
// - Counter sits next to the title as an accent pill, not stranded
//   top-right in tiny mono text.
// - Padding tightened; no large empty area under Undo/Reset.
// Kept from v2: pop-in with overshoot (instant under reduced
// motion), aria-pressed chips, aria-live counter, undo/reset,
// existing skills only via props, readable About list untouched.

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import PropTypes from "prop-types";

const TRAY_CAPACITY = 6;

export default function SkillsPicker({ skills }) {
  const reduceMotion = useReducedMotion();
  const [picked, setPicked] = useState([]);

  const isFull = picked.length >= TRAY_CAPACITY;

  const toggle = (skill) => {
    setPicked((prev) =>
      prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : prev.length < TRAY_CAPACITY
          ? [...prev, skill]
          : prev
    );
  };

  const undo = () => setPicked((prev) => prev.slice(0, -1));
  const reset = () => setPicked([]);

  return (
    <div className="w-full max-w-6xl text-left rounded-3xl bg-white dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/10 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_16px_40px_-16px_rgba(15,23,42,0.14)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.4),0_20px_44px_-20px_rgba(0,0,0,0.65)] p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <h3 className="text-xl sm:text-[22px] font-bold tracking-tight text-gray-900 dark:text-white">
          Build Your Stack
        </h3>
        <span
          className="inline-flex items-center gap-2 rounded-full border border-black/[0.06] dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.06] px-3 py-1 text-xs font-semibold tabular-nums text-gray-600 dark:text-gray-300"
          aria-live="polite"
        >
          <span aria-hidden="true" className="accent-bg h-1.5 w-1.5 rounded-full" />
          {picked.length} of {TRAY_CAPACITY} picked
          {isFull ? " — tray full" : ""}
        </span>
      </div>
      <p className="max-w-2xl text-sm leading-relaxed text-gray-500 dark:text-gray-400 mb-5">
        Pick up to {TRAY_CAPACITY} skills from my stack and see your tray fill up.
        {isFull ? " Remove one to add another." : ""}
      </p>

      {/* Tray — fixed 6-slot grid; height never changes (no CLS) */}
      <div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 rounded-2xl border border-dashed border-black/[0.12] dark:border-white/15 bg-black/[0.02] dark:bg-white/[0.02] p-3 sm:p-4 mb-5"
        aria-label="Your picked skills"
      >
        {Array.from({ length: TRAY_CAPACITY }, (_, slot) => {
          const skill = picked[slot];
          if (!skill) {
            return (
              <div
                key={`empty-${slot}`}
                aria-hidden="true"
                className="flex h-11 items-center justify-center rounded-full border border-dashed border-black/[0.10] dark:border-white/[0.08] bg-white/50 dark:bg-transparent text-xs font-medium tabular-nums text-gray-400 dark:text-gray-600"
              >
                {slot + 1}
              </div>
            );
          }
          return (
            <AnimatePresence key={skill} initial={false}>
              <motion.button
                type="button"
                initial={reduceMotion ? false : { scale: 0.3, rotate: -8, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { scale: 0.5, rotate: 6, opacity: 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 17 }}
                onClick={() => toggle(skill)}
                aria-label={`Remove ${skill} from tray`}
                className="accent-bg inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full px-3 text-sm font-semibold text-white ring-1 ring-inset ring-white/15 shadow-[0_8px_20px_-8px_var(--accent-soft)] transition-[filter] duration-200 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent-strong)]"
              >
                <span className="truncate">{skill}</span>
                <span aria-hidden="true" className="opacity-70">×</span>
              </motion.button>
            </AnimatePresence>
          );
        })}
      </div>

      {/* Skill chips — same fixed height as tray chips */}
      <div className="flex flex-wrap gap-2 mb-5">
        {skills.map((skill) => {
          const selected = picked.includes(skill);
          const disabled = !selected && isFull;
          return (
            <button
              key={skill}
              type="button"
              aria-pressed={selected}
              disabled={disabled}
              onClick={() => toggle(skill)}
              className={`inline-flex h-11 items-center px-4 rounded-full text-sm font-medium border shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-[transform,background-color,border-color,color,box-shadow] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent-strong)] ${
                selected
                  ? "accent-bg accent-border text-white ring-1 ring-inset ring-white/15 shadow-[0_8px_20px_-8px_var(--accent-soft)]"
                  : "bg-white/70 dark:bg-white/[0.04] border-black/[0.10] dark:border-white/10 text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-white/[0.08] hover:border-black/[0.16] dark:hover:border-white/20"
              } ${disabled ? "opacity-40 cursor-not-allowed shadow-none" : "cursor-pointer motion-safe:hover:-translate-y-0.5"}`}
            >
              {skill}
            </button>
          );
        })}
      </div>

      {/* Undo / reset */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={undo}
          disabled={picked.length === 0}
          className="h-11 px-5 rounded-full text-sm font-semibold bg-transparent text-gray-700 dark:text-gray-200 border border-black/[0.10] dark:border-white/10 transition-[background-color,border-color,color] duration-200 hover:bg-black/[0.03] dark:hover:bg-white/[0.06] hover:border-black/[0.16] dark:hover:border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent-strong)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent dark:disabled:hover:bg-transparent"
        >
          Undo last
        </button>
        <button
          type="button"
          onClick={reset}
          disabled={picked.length === 0}
          className="h-11 px-5 rounded-full text-sm font-semibold bg-transparent text-gray-700 dark:text-gray-200 border border-black/[0.10] dark:border-white/10 transition-[background-color,border-color,color] duration-200 hover:bg-black/[0.03] dark:hover:bg-white/[0.06] hover:border-black/[0.16] dark:hover:border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent-strong)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent dark:disabled:hover:bg-transparent"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

SkillsPicker.propTypes = {
  skills: PropTypes.arrayOf(PropTypes.string).isRequired,
};
