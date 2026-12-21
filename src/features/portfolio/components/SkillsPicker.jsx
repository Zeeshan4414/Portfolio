// Phase 3.5 Lift 3 v2 — interactive skills picker (PREPARATION ONLY).
// v2: tray pop-in strengthened (scale 0.3 + rotate -8, bouncier spring
// 320/17 with overshoot) and chips lift 2px on hover, so the feedback
// is unmissable; instant under reduced motion, as before.
// "Build your stack": click/tap skill chips and they pop into a tray
// with a counter ("n of 6"), undo and reset. Skills come from the
// existing About skillsData via props — no invented skills, and the
// readable skills list in About stays exactly as it was; this is an
// extra, not a replacement (plan Lift 3 guardrail).
//
// Guardrails:
// - Fully keyboard operable: real <button>s, aria-pressed on chips,
//   visible focus rings, counter in an aria-live region.
// - Touch-friendly: chips are >= 44px tall, no hover dependency.
// - Tray reserves a fixed min-height, so adding/removing picks never
//   shifts the layout below it (CLS).
// - Motion is transform/opacity only (Motion `layout` = FLIP). Under
//   prefers-reduced-motion picks appear/disappear instantly; the
//   counter and undo/reset still work.
// - Counter counts only the visitor's picks — no fake metrics.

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
    <div className="w-full max-w-6xl rounded-3xl bg-white/10 dark:bg-black/30 border border-white/20 dark:border-white/10 backdrop-blur-lg shadow-xl p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white">
          Build Your Stack
        </h3>
        <p className="text-xs font-mono font-semibold text-gray-500 dark:text-gray-400" aria-live="polite">
          {picked.length} of {TRAY_CAPACITY} picked
          {isFull ? " — tray full, remove one to add another" : ""}
        </p>
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
        Pick up to {TRAY_CAPACITY} skills from my stack and see your tray fill up.
      </p>

      {/* Tray — fixed min-height reserves the space (no CLS) */}
      <div
        className="flex flex-wrap items-center gap-2 min-h-[3.5rem] rounded-2xl border border-dashed border-gray-400/40 dark:border-white/15 px-3 py-2 mb-5"
        aria-label="Your picked skills"
      >
        {picked.length === 0 ? (
          <span className="text-sm text-gray-400 dark:text-gray-500">
            Your tray is empty — pick a skill below.
          </span>
        ) : (
          <AnimatePresence initial={false}>
            {picked.map((skill) => (
              <motion.button
                key={skill}
                type="button"
                layout={!reduceMotion}
                initial={reduceMotion ? false : { scale: 0.3, rotate: -8, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { scale: 0.5, rotate: 6, opacity: 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 17 }}
                onClick={() => toggle(skill)}
                aria-label={`Remove ${skill} from tray`}
                className="accent-bg inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-800 dark:focus-visible:ring-white"
              >
                {skill}
                <span aria-hidden="true">×</span>
              </motion.button>
            ))}
          </AnimatePresence>
        )}
      </div>

      {/* Skill chips */}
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
              className={`inline-flex items-center min-h-[44px] px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 hover:-translate-y-[2px] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-800 dark:focus-visible:ring-white ${
                selected
                  ? "accent-bg accent-border text-white"
                  : "bg-gray-500/10 dark:bg-white/5 border-gray-400/20 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:bg-gray-500/20 dark:hover:bg-white/10"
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
          className="min-h-[44px] px-5 py-2 rounded-full text-sm font-semibold bg-white/70 dark:bg-white/5 text-gray-700 dark:text-white border border-black/10 dark:border-white/10 transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-800 dark:focus-visible:ring-white disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Undo last
        </button>
        <button
          type="button"
          onClick={reset}
          disabled={picked.length === 0}
          className="min-h-[44px] px-5 py-2 rounded-full text-sm font-semibold bg-white/70 dark:bg-white/5 text-gray-700 dark:text-white border border-black/10 dark:border-white/10 transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-800 dark:focus-visible:ring-white disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
