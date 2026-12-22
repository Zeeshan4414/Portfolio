// Phase 3.5 v4 — throw-in name + tighter entrance (PREPARATION ONLY).
// v4: letters thrown in with arc/squash/bounce (motion.js splitChar,
// SplitReveal unmasked); paragraph/CTA/accent delays tightened
// (0.35/0.42/0.5/0.58s, was 0.5-0.8s) to remove the transient
// fade-in void seen in v3 QA. All v3 fixes below kept.
// Phase 3.5 v3 — visual-regression fixes.
// Base: Phase 3.5 v2 Hero.jsx (PR #4). User approved fixing the
// preview issues in PR #4 on 2026-12-21. What changed in v3:
// - Travelling avatar REMOVED. QA showed the sticky avatar covering
//   hero text on scroll, lingering behind the navbar, and leaving a
//   ~250px void that pushed CTAs below the fold. Simplest robust
//   option: the avatar now lives in normal flow, floats gently in
//   place (Lift 2), and scrolls away with the hero like production.
//   Nothing sticky, nothing covering text/buttons, no reserved void.
// - Hero tightened so it fits a viewport: smaller top/bottom margins,
//   responsive avatar (180px mobile / 220px sm+), CTAs directly under
//   the paragraph, accent row right below them.
// - Headline restructured into stable lines ("I'm" / name / role).
//   The comma is part of the split name text, so it can never detach
//   or hang on wrap; the name is one nowrap line, uppercase, larger
//   than v2. Entrance is contained (see motion.js splitChar): letters
//   rise inside their masks and never exceed the final layout box.
//   Solid accent colour instead of the production gradient: a
//   bg-clip-text gradient does not survive per-letter transformed
//   spans reliably, and size/weight restore the prominence.
// - Avatar ring: production gradient ring restored (accent-tinted),
//   replacing v2's plain accent fill. Reacting shadow is now centred
//   via a flex wrapper — v2 combined -translate-x-1/2 with a motion
//   scale, and framer-motion's transform overrode the centring,
//   which is why the shadow sat detached below-right as a smudge.
// - Accent row: centred group, readable label aligned with the dots,
//   dots visually 28px inside 44px touch targets, selected ring in
//   the accent colour (index.css .accent-dot-selected) instead of a
//   heavy black/white outline.
// Kept from v2: letter stagger clearly visible (~1.1s), 16px float,
// accent recolor + persistence, static role line (no typewriter),
// reduced-motion paths, all wording/links unchanged.

import React, { useRef } from "react";
import Profile from '../../../assets/Profile.png';
import Resume from '../../../assets/Zeeshan_Resume(Updated).pdf';
import Reveal from '../../../components/ui/Reveal';
import SplitReveal from '../../../components/ui/SplitReveal';
import { idleFloat, idleShadow } from '../../../lib/motion';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { FaPaperPlane, FaDownload } from 'react-icons/fa';

const ACCENTS = [
  { id: 'indigo', label: 'Indigo accent', dot: '#4338ca' },
  { id: 'emerald', label: 'Emerald accent', dot: '#047857' },
  { id: 'rose', label: 'Rose accent', dot: '#be123c' },
];

const Hero = ({ accent = 'indigo', setAccent }) => {
  const reduceMotion = useReducedMotion();

  // Idle float only while the avatar is on screen; off under
  // reduced motion. No sticky/travel: the avatar scrolls away
  // naturally with the hero (v3 regression fix).
  const avatarRef = useRef(null);
  const avatarInView = useInView(avatarRef, { margin: '-40px' });
  const floatEnabled = avatarInView && !reduceMotion;

  return (
    <div className="flex flex-col items-center gap-5 sm:gap-6 mt-10 sm:mt-14 mb-20 sm:mb-24 text-center px-4" id="home">

      {/* Availability Status Badge */}
      <Reveal
        delay={0}
        y={16}
        className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        Available for Freelance & Remote Work
      </Reveal>

      {/* Avatar — in-flow, gentle idle float, gradient ring.
          Outer motion.div: one contained entrance (opacity + scale
          from 0.92, never larger than final size).
          Inner motion.div: the float, so transforms compose. */}
      <motion.div
        ref={avatarRef}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="relative group mt-2"
      >
        <motion.div
          animate={floatEnabled ? idleFloat.animate : { y: 0, rotate: 0 }}
          transition={floatEnabled ? idleFloat.transition : { duration: 0.3 }}
          className="relative"
        >
          {/* Glow backdrop — accent colour, cross-fades on switch */}
          <div className="accent-glow absolute inset-0 rounded-full blur-xl opacity-40 group-hover:opacity-70" />

          {/* Gradient ring (production look, accent-tinted) */}
          <div
            className="relative p-1 rounded-full shadow-2xl"
            style={{
              backgroundImage:
                'linear-gradient(135deg, var(--accent-mid), var(--accent-strong), #f59e0b)',
            }}
          >
            <img
              src={Profile}
              alt="Profile"
              width={220}
              height={220}
              className="rounded-full w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] object-cover bg-gray-900 border-4 border-white/10"
            />
          </div>
        </motion.div>
        {/* Reacting shadow: centred by the flex wrapper, NOT by a
            translate class — a motion transform would override it
            (that was the v2 detached-smudge bug). */}
        <div className="absolute -bottom-4 left-0 right-0 flex justify-center" aria-hidden="true">
          <motion.div
            animate={floatEnabled ? idleShadow.animate : { scale: 1, opacity: 1 }}
            transition={floatEnabled ? idleShadow.transition : { duration: 0.3 }}
            className="w-32 h-4 rounded-full bg-black/25 dark:bg-black/50 blur-lg"
          />
        </div>
      </motion.div>

      {/* Headline — stable lines, comma inside the split name so it
          can never detach or hang. Full text in aria-label; every
          visible span is aria-hidden. */}
      <div className="max-w-4xl flex flex-col gap-2 mt-3">
        <h1
          aria-label="I'm Zeeshan Ahmad, MERN Stack Developer"
          className="font-black tracking-tight text-gray-800 dark:text-white"
        >
          {/* relative z-10 + extra name margin (v5): thrown letters
              arc upward and momentarily overlapped "I'm" (QA). */}
          <span aria-hidden="true" className="relative z-10 block text-lg sm:text-xl md:text-2xl leading-tight">
            I'm
          </span>
          <SplitReveal
            text="ZEESHAN AHMAD,"
            delay={0.1}
            className="accent-text block whitespace-nowrap mt-2 text-[clamp(1.65rem,7.5vw,3.75rem)] leading-[1.05] font-sans font-black"
          />
          <span aria-hidden="true" className="accent-text block text-lg sm:text-xl md:text-2xl lg:text-3xl leading-tight font-bold mt-1">
            MERN Stack Developer
          </span>
        </h1>
        {/* Other roles as plain sub-copy (was the typewriter's word list) */}
        <Reveal delay={0.35} y={16}>
          <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-gray-400 dark:text-gray-500">
            AI Enthusiast &middot; UI/UX Designer
          </p>
        </Reveal>
      </div>

      {/* Subdescription */}
      <Reveal delay={0.42} y={16}>
        <p className="max-w-lg text-sm sm:text-base text-gray-500 dark:text-gray-400 leading-relaxed">
          I craft intuitive digital solutions combining full-stack development capability with clean design methodologies. Currently building high-performance web products at Xcatalyst.
        </p>
      </Reveal>

      {/* Action CTA Buttons — directly under the paragraph */}
      <Reveal
        delay={0.5}
        y={16}
        className="flex flex-col sm:flex-row items-center gap-4 mt-2 w-full sm:w-auto"
      >
        <a
          href="https://wa.me/qr/ZTM6KULLWXRZH1"
          target="_blank"
          rel="noreferrer"
          className="accent-bg flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 text-white font-semibold rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 hover:brightness-110"
        >
          <FaPaperPlane size={14} />
          <span>Connect Me</span>
        </a>
        <a
          href={Resume}
          download={'Resume'}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 bg-white/70 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 text-gray-700 dark:text-white font-semibold border border-black/10 dark:border-white/10 rounded-2xl shadow-sm transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <FaDownload size={14} />
          <span>My Resume</span>
        </a>
      </Reveal>

      {/* Accent switcher — centred group under the CTAs, readable
          label aligned with the dots. Dots are visually 28px inside
          44px touch targets; selected ring is accent-coloured. */}
      <Reveal delay={0.58} y={16} className="flex w-full items-center justify-center gap-1">
        <span className="mr-2 text-sm font-semibold text-gray-600 dark:text-gray-300">
          Accent
        </span>
        {ACCENTS.map((a) => (
          <button
            key={a.id}
            type="button"
            aria-label={a.label}
            aria-pressed={accent === a.id}
            onClick={() => setAccent && setAccent(a.id)}
            className="group grid h-11 w-11 place-items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-800 dark:focus-visible:ring-white"
          >
            <span
              aria-hidden="true"
              className={`block h-7 w-7 rounded-full transition-transform duration-200 group-hover:scale-110 ${
                accent === a.id ? 'accent-dot-selected scale-105' : ''
              }`}
              style={{ backgroundColor: a.dot }}
            />
          </button>
        ))}
      </Reveal>
    </div>
  );
};

export default Hero;
