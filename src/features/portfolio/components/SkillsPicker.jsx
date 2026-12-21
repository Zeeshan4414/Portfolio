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

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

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
    <div className="w-full max-w-6xl rounded-3xl bg-white/80 dark:bg-gray-900/60 border border-gray-200 dark:border-white/10 backdrop-blur-lg shadow-xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-3 mb-1">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white">
          Build Your Stack
        </h3>
        <span
          className="accent-bg inline-flex items-center rounded-full px-3 py-1 text-xs font-bold text-white"
          aria-live="polite"
        >
          {picked.length} of {TRAY_CAPACITY} picked
          {isFull ? " — tray full" : ""}
        </span>
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        Pick up to {TRAY_CAPACITY} skills from my stack and see your tray fill up.
        {isFull ? " Remove one to add another." : ""}
      </p>

      {/* Tray — fixed 6-slot grid; height never changes (no CLS) */}
      <div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 rounded-2xl border-2 border-dashed border-gray-300 dark:border-white/20 bg-gray-50/80 dark:bg-black/30 p-3 mb-4"
        aria-label="Your picked skills"
      >
        {Array.from({ length: TRAY_CAPACITY }, (_, slot) => {
          const skill = picked[slot];
          if (!skill) {
            return (
              <div
                key={`empty-${slot}`}
                aria-hidden="true"
                className="flex h-11 items-center justify-center rounded-full border border-dashed border-gray-300/70 dark:border-white/10 text-xs font-semibold text-gray-300 dark:text-gray-600"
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
                className="accent-bg inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full px-3 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-800 dark:focus-visible:ring-white"
              >
                <span className="truncate">{skill}</span>
                <span aria-hidden="true">×</span>
              </motion.button>
            </AnimatePresence>
          );
        })}
      </div>

      {/* Skill chips — same fixed height as tray chips */}
      <div className="flex flex-wrap gap-2 mb-4">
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
              className={`inline-flex h-11 items-center px-4 rounded-full text-sm font-medium border transition-all duration-200 hover:-translate-y-[2px] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-800 dark:focus-visible:ring-white ${
                selected
                  ? "accent-bg accent-border text-white"
                  : "bg-white dark:bg-white/5 border-gray-300 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:border-gray-400 dark:hover:bg-white/10"
              } ${disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}`}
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
          className="h-11 px-5 rounded-full text-sm font-semibold bg-white dark:bg-white/5 text-gray-700 dark:text-white border border-gray-300 dark:border-white/10 transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-800 dark:focus-visible:ring-white disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Undo last
        </button>
        <button
          type="button"
          onClick={reset}
          disabled={picked.length === 0}
          className="h-11 px-5 rounded-full text-sm font-semibold bg-white dark:bg-white/5 text-gray-700 dark:text-white border border-gray-300 dark:border-white/10 transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-800 dark:focus-visible:ring-white disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
