// Phase 3.5 v2 — edited version (PREPARATION ONLY, not applied).
// v2 (2026-12-21 user feedback: "not seeing any animation" + accent
// dots below profile questioned): letter stagger slower/bigger,
// float stronger with reacting shadow, entrance sequence spread out,
// accent dots MOVED from below the avatar to under the CTA buttons
// with their "Accent" label, travelling avatar fades/shrinks more
// and is pointer-events-none so it never overlaps/blocks buttons.
// Base: Phase 3 Hero.jsx (feature/phase-3-motion). Phase 3.5 changes:
// - Lift 1: name arrives via <SplitReveal> letter stagger (aria-label on
//   the h1, spans aria-hidden, static under reduced motion).
// - Lift 2: 3 accent dots (props accent/setAccent from Portfolio.jsx,
//   no auto-advance) + gentle idle float on the avatar (on-screen only,
//   off under reduced motion).
// - Lift 4: avatar is sticky on md+ and shrinks/travels as the hero
//   scrolls away (useScroll + useTransform + useSpring, transform-only;
//   static on mobile and under reduced motion). It hands over to the
//   accent marker above the Projects grid — it does not follow the
//   whole page (plan guardrail).
// Phase 3 changes kept:
// Source: main @ e2df5c36, src/features/portfolio/components/Hero.jsx.
// Changes vs main:
// - Deleted the infinite hand-rolled typewriter: no `words` loop, no
//   useState/useEffect/setTimeout typing state, no deleting/speed state.
//   The role is now a static line — "MERN Stack Developer" — fully visible
//   on first paint, no layout shift, no cursor span, no animate-pulse.
//   The other two roles ("AI Enthusiast" / "UI/UX Designer") are plain
//   sub-copy under the headline.
// - Removed the unused FaGithub / FaLinkedin imports (confirmed unused).
// - Every motion.div / motion.h1 / motion.p replaced with the shared
//   <Reveal> wrapper (delays 0 / 0.1 / 0.2 / 0.25 / 0.3 / 0.4 — total
//   stagger <= 400ms, per plan). All classes otherwise identical.
// - The availability badge's animate-ping dot keeps its animation normally
//   but gets `motion-reduce:animate-none`, so it is a static dot under
//   prefers-reduced-motion (Reveal alone cannot reach CSS animations).
// - Title wording, "Junior" wording elsewhere, links and CTA text unchanged.

import React, { useEffect, useRef, useState } from "react";
import Profile from '../../../assets/Profile.png';
import Resume from '../../../assets/Zeeshan_Resume(Updated).pdf';
import Reveal from '../../../components/ui/Reveal';
import SplitReveal from '../../../components/ui/SplitReveal';
import { idleFloat, idleShadow } from '../../../lib/motion';
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { FaPaperPlane, FaDownload } from 'react-icons/fa';

const ACCENTS = [
  { id: 'indigo', label: 'Indigo accent', dot: '#4338ca' },
  { id: 'emerald', label: 'Emerald accent', dot: '#047857' },
  { id: 'rose', label: 'Rose accent', dot: '#be123c' },
];

// Lift 4 fallback gate: travel only on md+ viewports (plan: disable on
// mobile). matchMedia listener keeps it correct on resize/rotate.
const useMinWidth = (px) => {
  const [matches, setMatches] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(`(min-width: ${px}px)`).matches
  );
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${px}px)`);
    const onChange = (e) => setMatches(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [px]);
  return matches;
};

const Hero = ({ accent = 'indigo', setAccent }) => {
  const reduceMotion = useReducedMotion();
  const isDesktop = useMinWidth(768);
  const travelEnabled = isDesktop && !reduceMotion;

  // Lift 4: scroll-linked shrink/travel as the hero scrolls away.
  // Range is the first 600px of page scroll; spring smoothing stops
  // judder. Transform-only (scale/translate), both spots reserved by
  // normal layout, so no layout shift.
  const { scrollY } = useScroll();
  // v2 hand-off fix: preview showed the travelling avatar overlapping
  // the CTA buttons mid-scroll. Now it shrinks further (1 -> 0.6),
  // travels less (40px, was 96px), and fades out over 400-600px of
  // scroll as it hands over to the Projects marker, instead of
  // sitting solid on top of the buttons. pointer-events-none below
  // means it can never block a click either. Scrolling back up
  // reverses all of it.
  const rawScale = useTransform(scrollY, [0, 450], [1, 0.6]);
  const rawY = useTransform(scrollY, [0, 450], [0, 40]);
  const rawOpacity = useTransform(scrollY, [0, 400, 600], [1, 1, 0]);
  const scale = useSpring(rawScale, { stiffness: 120, damping: 24, mass: 0.6 });
  const travelY = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.6 });
  const travelOpacity = useSpring(rawOpacity, { stiffness: 120, damping: 24, mass: 0.6 });

  // Lift 2: idle float only while the avatar is on screen (plan:
  // pause off-screen). Background tabs pause rAF automatically.
  const avatarRef = useRef(null);
  const avatarInView = useInView(avatarRef, { margin: '-40px' });
  const floatEnabled = avatarInView && !reduceMotion;
  return (
    <div className="flex flex-col items-center gap-6 mt-16 mb-28 text-center px-4" id="home">

      {/* Availability Status Badge */}
      <Reveal
        delay={0}
        className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        Available for Freelance & Remote Work
      </Reveal>

      {/* Avatar — Lift 2 idle float + Lift 4 persistent element.
          Outer motion.div: entrance + scroll-linked shrink/travel
          (sticky on md+ so it stays with you through the hero, then
          releases; static on mobile / reduced motion).
          Inner motion.div: the gentle float, so the two transforms
          compose instead of fighting over one element. */}
      <motion.div
        ref={avatarRef}
        // Opacity-only entrance here: `y` belongs to the scroll-linked
        // travel MotionValue below, and animate+style on the same
        // property would fight.
        initial={reduceMotion || travelEnabled ? false : { opacity: 0 }}
        animate={travelEnabled ? undefined : { opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        style={travelEnabled ? { scale, y: travelY, opacity: travelOpacity } : undefined}
        className={`relative group mt-4 ${travelEnabled ? 'md:sticky md:top-24 z-10 pointer-events-none' : ''}`}
      >
        <motion.div
          animate={floatEnabled ? idleFloat.animate : { y: 0, rotate: 0 }}
          transition={floatEnabled ? idleFloat.transition : { duration: 0.3 }}
          className="relative"
        >
          {/* Glow backdrop — accent colour, cross-fades on switch */}
          <div className="accent-glow absolute inset-0 rounded-full blur-xl opacity-40 group-hover:opacity-70" />

          <div className="accent-bg relative p-1 rounded-full shadow-2xl">
            <img
              src={Profile}
              alt="Profile"
              width={220}
              height={220}
              className="rounded-full w-[220px] h-[220px] object-cover bg-gray-900 border-4 border-white/10"
            />
          </div>
        </motion.div>
        {/* Reacting shadow (v2): sits OUTSIDE the float so it stays on
            the ground while the avatar rises; it shrinks/lightens in
            sync (idleShadow, same 5s cycle + gating as the float). */}
        <motion.div
          animate={floatEnabled ? idleShadow.animate : { scale: 1, opacity: 1 }}
          transition={floatEnabled ? idleShadow.transition : { duration: 0.3 }}
          className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-36 h-5 rounded-full bg-black/30 blur-md"
          aria-hidden="true"
        />
      </motion.div>

      {/* Big Bold Headline — static role line, no typewriter loop */}
      <div className="max-w-4xl flex flex-col gap-3 mt-4">
        {/* Lift 1: letter-stagger name. Full text in aria-label; the
            split spans are aria-hidden (see SplitReveal). No Reveal
            wrapper here — SplitReveal is the entrance, and opacity
            starts high so LCP is not delayed. */}
        <h1
          aria-label="I'm Zeeshan Ahmad, MERN Stack Developer"
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black tracking-tight leading-tight text-gray-800 dark:text-white"
        >
          <span aria-hidden="true">I'm </span>
          <SplitReveal
            text="ZEESHAN AHMAD"
            delay={0.15}
            className="accent-text text-xl sm:text-2xl md:text-3xl lg:text-4xl font-sans font-black"
          />
          <span aria-hidden="true">,</span>
          <br className="md:hidden" /> <span aria-hidden="true" className="accent-text text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold">MERN Stack Developer</span>
        </h1>
        {/* Other roles as plain sub-copy (was the typewriter's word list) */}
        <Reveal delay={0.45}>
          <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-gray-400 dark:text-gray-500">
            AI Enthusiast &middot; UI/UX Designer
          </p>
        </Reveal>
      </div>

      {/* Subdescription */}
      <Reveal delay={0.6}>
        <p
          className="max-w-lg text-sm sm:text-base text-gray-500 dark:text-gray-400 leading-relaxed"
        >
          I craft intuitive digital solutions combining full-stack development capability with clean design methodologies. Currently building high-performance web products at Xcatalyst.
        </p>
      </Reveal>

      {/* Action CTA Buttons */}
      <Reveal
        delay={0.75}
        className="flex flex-col sm:flex-row items-center gap-4 mt-6 w-full sm:w-auto"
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

      {/* Lift 2 accent switcher — MOVED in v2 (user feedback: dots
          directly below the profile looked unexplained). Now sits
          under the CTA buttons with its "Accent" label, where a
          visitor reads it as a theme choice. Same 3 accents,
          aria-pressed, >=44px targets, no auto-advance; colour
          change still works under reduced motion (instant). */}
      <Reveal delay={0.9} className="flex items-center gap-3 mt-2">
        <span className="text-xs font-semibold tracking-widest uppercase text-gray-400 dark:text-gray-500">
          Accent
        </span>
        {ACCENTS.map((a) => (
          <button
            key={a.id}
            type="button"
            aria-label={a.label}
            aria-pressed={accent === a.id}
            onClick={() => setAccent && setAccent(a.id)}
            className={`w-11 h-11 rounded-full border-2 transition-transform duration-200 hover:scale-125 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-800 dark:focus-visible:ring-white ${
              accent === a.id ? 'border-gray-800 dark:border-white scale-110' : 'border-transparent'
            }`}
            style={{ backgroundColor: a.dot }}
          />
        ))}
      </Reveal>
    </div>
  );
};

export default Hero;
