// Phase 3.5 v20 EDITORIAL LAYER (Hero) — stylish, restrained:
// broad accent gradient mesh + fine SVG grain behind the whole
// hero (static, pointer-events-none, edge-masked), CTA arrow
// slide on hover, a quiet scroll indicator, and the TechMarquee
// ticker as the hero's last full-width element. Content, links,
// title, letter throw, float, magnetic CTAs, accent picker and
// reduced-motion paths unchanged.
// Phase 3.5 v15 PREMIUM PASS (part B, Hero) — restraint: neutral
// availability pill, softer/restrained ink mesh, thin gradient ring
// + layered shadow, eyebrow/name/role hierarchy, primary-filled vs
// outline CTA hierarchy, grouped accent-picker pill. Content, links,
// letter throw, float, magnetic CTAs, reduced motion unchanged.
// Phase 3.5 v13 "Ink & Interface" — HERO only (PREPARATION ONLY).
// v13: (1) living gradient ink mesh behind the avatar — three
// blurred conic/radial blobs in the accent vars (--accent-mid /
// --accent-strong / --accent-soft, plus the ring's amber) drifting
// on transform-only framer-motion loops (18-24s), absolute so no
// layout shift, pointer-events-none, static under reduced motion
// and paused off-screen (same gate as the avatar float).
// (2) Magnetic CTAs — pointer-fine + hover-capable devices only,
// max ~8px toward the cursor on a spring, reset on leave; touch
// and keyboard unaffected, off under reduced motion. The old
// hover:scale-105/active:scale-95 utilities were dropped from the
// CTAs: framer-motion's inline transform overrides Tailwind's
// transform, and a blanket transition would fight the spring — magnetic
// pull + brightness now carry the hover feedback.
// Everything below (letter throw, float, accent dots, wording,
// links) is unchanged from v12/v4.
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

import { useEffect, useRef, useState } from "react";
import Profile220 from '../../../assets/profile-220.webp';
import Profile440 from '../../../assets/profile-440.webp';
import Resume from '../../../assets/Zeeshan_Resume(Updated).pdf';
import Reveal from '../../../components/ui/Reveal';
import SplitReveal from '../../../components/ui/SplitReveal';
import { idleFloat, idleShadow } from '../../../lib/motion';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { FaPaperPlane, FaDownload, FaArrowRight } from 'react-icons/fa';
import TechMarquee from './TechMarquee';
import PropTypes from "prop-types";

const ACCENTS = [
  { id: 'indigo', label: 'Indigo accent', dot: '#4338ca' },
  { id: 'emerald', label: 'Emerald accent', dot: '#047857' },
  { id: 'rose', label: 'Rose accent', dot: '#be123c' },
];

/* Living ink mesh (v13): decorative gradient blobs behind the
   avatar. Purely absolute + pointer-events-none, so zero layout
   shift and nothing interactive is covered; visible from first
   paint (no entrance fade) so it never blocks text/LCP. Colour
   comes from the accent vars in index.css, so the mesh recolors
   with the accent switcher; the amber blob echoes the avatar
   ring's fixed amber stop. Drift is transform-only (rotate /
   translate / scale), slow (18-24s), and only runs while the
   avatar is on screen and motion is allowed — otherwise the
   blobs rest in their static pose. */
const INK_BLOBS = [
  {
    // Main swirl: conic sweep of the accent, slowly rotating.
    className: 'inset-0 opacity-[0.65] dark:opacity-35',
    background:
      'conic-gradient(from 210deg at 50% 50%, var(--accent-mid), transparent 26%, var(--accent-mid) 52%, transparent 72%, var(--accent-strong))',
    animate: { rotate: [0, 360], scale: [1, 1.08, 1] },
    rest: { rotate: 0, scale: 1, x: 0, y: 0 },
    transition: { duration: 24, repeat: Infinity, ease: 'linear' },
  },
  {
    // Accent pool drifting toward the top-right.
    className: '-top-6 -right-4 h-3/5 w-3/5 opacity-70 dark:opacity-40',
    background:
      'radial-gradient(circle at 50% 50%, var(--accent-mid) 0%, transparent 70%)',
    animate: { x: [0, 14, -8, 0], y: [0, -10, 6, 0], scale: [1, 1.12, 0.96, 1] },
    rest: { rotate: 0, scale: 1, x: 0, y: 0 },
    transition: { duration: 18, repeat: Infinity, ease: 'easeInOut' },
  },
  {
    // Soft accent pool bottom-left (v16: amber retired, one accent).
    className: '-bottom-6 -left-4 h-1/2 w-1/2 opacity-45 dark:opacity-25',
    background:
      'radial-gradient(circle at 50% 50%, var(--accent-soft) 0%, transparent 70%)',
    animate: { x: [0, -12, 8, 0], y: [0, 8, -6, 0], scale: [1, 0.94, 1.1, 1] },
    rest: { rotate: 0, scale: 1, x: 0, y: 0 },
    transition: { duration: 20, repeat: Infinity, ease: 'easeInOut' },
  },
];

const InkMesh = ({ active }) => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -inset-x-10 sm:-inset-x-24 -top-8 sm:-top-12 -bottom-4 z-0"
  >
    {INK_BLOBS.map((blob, i) => (
      <motion.div
        key={i}
        initial={false}
        animate={active ? blob.animate : blob.rest}
        transition={active ? blob.transition : { duration: 0.6, ease: 'easeOut' }}
        className={`absolute rounded-full blur-2xl ${blob.className}`}
        style={{ backgroundImage: blob.background }}
      />
    ))}
  </div>
);

InkMesh.propTypes = {
  active: PropTypes.bool.isRequired,
};

/* Magnetic CTA (v13): the anchor leans a few px toward the cursor
   on a spring and settles back on leave. Only on hover-capable,
   fine-pointer devices and only when motion is allowed — touch
   taps and keyboard focus behave exactly as before (the element
   is still a plain link; only its transform moves, max 8px). */
const MagneticAnchor = ({ reduceMotion, children, ...props }) => {
  const ref = useRef(null);
  const [finePointer, setFinePointer] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 14, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 220, damping: 14, mass: 0.35 });

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)');
    setFinePointer(query.matches);
    const onChange = (event) => setFinePointer(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const enabled = finePointer && !reduceMotion;

  // If the pointer type or motion preference flips mid-hover,
  // settle back to rest instead of freezing off-centre.
  useEffect(() => {
    if (!enabled) {
      x.set(0);
      y.set(0);
    }
  }, [enabled, x, y]);

  const handleMouseMove = (event) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-8, Math.min(8, dx * 0.28)));
    y.set(Math.max(-6, Math.min(6, dy * 0.28)));
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      {...props}
    >
      {children}
    </motion.a>
  );
};

MagneticAnchor.propTypes = {
  reduceMotion: PropTypes.bool,
  children: PropTypes.node.isRequired,
};

/* Hero backdrop (v20): broad accent mesh + fine grain. Static
   (the avatar's InkMesh already carries the living motion), so
   zero animation cost and nothing to disable under reduced
   motion. Absolute inside the hero root, pointer-events-none,
   masked to fade at every edge so it never reads as a box or
   hurts text contrast; colour comes from the accent vars, so
   it recolors with the switcher. Grain is one tiny inline SVG
   feTurbulence tile at ~4% opacity — no image request. */
const GRAIN =
  'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'160\' height=\'160\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'2\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.55\'/%3E%3C/svg%3E")';

const HeroBackdrop = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    style={{
      WebkitMaskImage:
        'radial-gradient(ellipse 90% 80% at 50% 42%, black 55%, transparent 100%)',
      maskImage:
        'radial-gradient(ellipse 90% 80% at 50% 42%, black 55%, transparent 100%)',
    }}
  >
    {/* Wide accent pool behind the headline/avatar */}
    <div
      className="absolute -top-40 left-1/2 h-[480px] w-[min(860px,120vw)] -translate-x-1/2 rounded-full opacity-[0.16] blur-3xl dark:opacity-[0.22]"
      style={{
        backgroundImage:
          'radial-gradient(ellipse at center, var(--accent-mid) 0%, transparent 68%)',
      }}
    />
    {/* Soft counter-pool low right, keeps the mesh off-axis */}
    <div
      className="absolute -bottom-32 -right-24 h-[340px] w-[340px] rounded-full opacity-[0.12] blur-3xl dark:opacity-[0.16]"
      style={{
        backgroundImage:
          'radial-gradient(circle at center, var(--accent-soft) 0%, transparent 70%)',
      }}
    />
    {/* Fine grain over the mesh */}
    <div
      className="absolute inset-0 opacity-[0.04] dark:opacity-[0.05]"
      style={{ backgroundImage: GRAIN, backgroundSize: '160px 160px' }}
    />
  </div>
);

/* Scroll indicator (v20): quiet mouse-outline cue under the
   accent picker. Decorative (aria-hidden — the page scrolls
   natively and the nav carries the anchors); the dot drifts on
   a slow loop, static under reduced motion. */
const ScrollIndicator = ({ reduceMotion }) => (
  <div aria-hidden="true" className="mt-1 flex flex-col items-center gap-2.5">
    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.34em] text-gray-600 dark:text-gray-400">
      <span className="-mr-[0.34em]">Scroll</span>
    </span>
    <span className="flex h-9 w-[22px] justify-center rounded-full border border-black/[0.14] pt-1.5 dark:border-white/20">
      <motion.span
        className="accent-bg block h-1.5 w-1.5 rounded-full"
        initial={false}
        animate={
          reduceMotion
            ? { y: 0, opacity: 0.9 }
            : { y: [0, 12, 0], opacity: [0.9, 0.25, 0.9] }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 1.9, repeat: Infinity, ease: 'easeInOut' }
        }
      />
    </span>
  </div>
);

ScrollIndicator.propTypes = {
  reduceMotion: PropTypes.bool,
};

const Hero = ({ accent = 'indigo', setAccent, content }) => {
  const heroName = content?.name?.trim() ? content.name.trim().toUpperCase() : 'ZEESHAN AHMAD';
  const heroNameTitleCase = heroName.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
  const heroRole = content?.work?.trim() || content?.role?.trim() || 'MERN Stack Developer';
  const heroDescription = content?.description?.trim() || 'I craft intuitive digital solutions combining full-stack development capability with clean design methodologies. Currently building high-performance web products at Xcatalyst.';
  const reduceMotion = useReducedMotion();

  // Idle float only while the avatar is on screen; off under
  // reduced motion. No sticky/travel: the avatar scrolls away
  // naturally with the hero (v3 regression fix).
  const avatarRef = useRef(null);
  const avatarInView = useInView(avatarRef, { margin: '-40px' });
  const floatEnabled = avatarInView && !reduceMotion;

  return (
    <div className="relative isolate mx-auto flex w-full max-w-6xl flex-col items-center gap-5 sm:gap-7 mt-12 sm:mt-16 mb-14 sm:mb-16 text-center px-5" id="home">
      <HeroBackdrop />

      {/* Availability Status Badge */}
      <Reveal
        delay={0}
        y={16}
        className="inline-flex items-center gap-2.5 bg-white dark:bg-white/[0.05] text-gray-600 dark:text-gray-300 border border-black/[0.10] dark:border-white/10 shadow-[0_1px_2px_rgba(15,23,42,0.05)] px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold tracking-[0.06em]"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-50"></span>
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
        {/* Living ink mesh behind the avatar (v13). Sibling of the
            floating avatar, so the ink drifts on its own clock
            while the avatar floats over it. */}
        <InkMesh active={floatEnabled} />
        <motion.div
          animate={floatEnabled ? idleFloat.animate : { y: 0, rotate: 0 }}
          transition={floatEnabled ? idleFloat.transition : { duration: 0.3 }}
          className="relative z-10"
        >
          {/* Glow backdrop — accent colour, cross-fades on switch */}
          <div className="accent-glow absolute inset-0 rounded-full blur-2xl opacity-25 group-hover:opacity-45 transition-opacity duration-500" />

          {/* Gradient ring (production look, accent-tinted) */}
          <div
            className="relative p-[3px] rounded-full ring-1 ring-black/[0.06] dark:ring-white/10 shadow-[0_2px_6px_rgba(15,23,42,0.08),0_24px_48px_-16px_rgba(15,23,42,0.28)] dark:shadow-[0_2px_6px_rgba(0,0,0,0.4),0_24px_48px_-16px_rgba(0,0,0,0.7)]"
            style={{
              backgroundImage:
                'linear-gradient(135deg, var(--accent-mid), var(--accent-strong), var(--accent-mid))',
            }}
          >
            <img
              src={content?.profileImage || Profile220}
              srcSet={content?.profileImage ? undefined : `${Profile220} 220w, ${Profile440} 440w`}
              sizes="(min-width: 640px) 220px, 176px"
              alt="Portrait of Zeeshan Ahmad, MERN Stack Developer at XCATALYST in Lahore, Pakistan"
              width={220}
              height={220}
              fetchPriority="high"
              decoding="async"
              className="rounded-full w-[176px] h-[176px] sm:w-[220px] sm:h-[220px] object-cover bg-gray-900 border-[3px] border-white dark:border-white/10"
            />
          </div>
        </motion.div>
        {/* Reacting shadow: centred by the flex wrapper, NOT by a
            translate class — a motion transform would override it
            (that was the v2 detached-smudge bug). */}
        <div className="absolute -bottom-4 left-0 right-0 z-10 flex justify-center" aria-hidden="true">
          <motion.div
            animate={floatEnabled ? idleShadow.animate : { scale: 1, opacity: 1 }}
            transition={floatEnabled ? idleShadow.transition : { duration: 0.3 }}
            className="w-28 h-3.5 rounded-full bg-black/20 dark:bg-black/50 blur-md"
          />
        </div>
      </motion.div>

      {/* Headline — stable lines, comma inside the split name so it
          can never detach or hang. Full text in aria-label; every
          visible span is aria-hidden. */}
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center mt-4">
        <h1
          aria-label={`I'm ${heroNameTitleCase}, ${heroRole}`}
          className="font-black tracking-tight text-gray-900 dark:text-white"
        >
          {/* relative z-10 + extra name margin (v5): thrown letters
              arc upward and momentarily overlapped "I'm" (QA). */}
          <span aria-hidden="true" className="relative z-10 block text-[13px] sm:text-sm font-semibold uppercase tracking-[0.24em] text-gray-600 dark:text-gray-400 leading-tight">
            I&rsquo;m
          </span>
          <SplitReveal
            text={`${heroName},`}
            delay={0.1}
            className="accent-text block whitespace-nowrap mt-3 text-[clamp(1.8rem,8vw,4.25rem)] leading-[1.02] tracking-[-0.02em] font-sans font-black"
          />
          <span aria-hidden="true" className="accent-text block text-xl sm:text-2xl lg:text-[28px] leading-tight tracking-tight font-bold mt-3">
            {heroRole}
          </span>
        </h1>
        {/* Other roles as plain sub-copy (was the typewriter's word list) */}
        <Reveal delay={0.35} y={16}>
          <p className="mt-5 text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-gray-600 dark:text-gray-400">
            MERN Stack Developer building production web apps with React, Node.js, Express & MongoDB
          </p>
        </Reveal>
      </div>

      {/* Subdescription */}
      <Reveal delay={0.42} y={16}>
        <p className="mx-auto max-w-2xl text-[15px] sm:text-base text-gray-600 dark:text-gray-400 leading-[1.75]">
          {heroDescription}
        </p>
      </Reveal>

      {/* Action CTA Buttons — directly under the paragraph */}
      <Reveal
        delay={0.5}
        y={16}
        className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mt-3 w-full sm:w-auto"
      >
        <MagneticAnchor
          reduceMotion={reduceMotion}
          href="https://wa.me/qr/ZTM6KULLWXRZH1"
          target="_blank"
          rel="noreferrer"
          className="accent-bg group flex min-h-[52px] items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 text-[15px] text-white font-semibold tracking-[0.01em] rounded-2xl ring-1 ring-inset ring-white/15 shadow-[0_1px_2px_rgba(15,23,42,0.12),0_14px_28px_-10px_var(--accent-soft)] hover:shadow-[0_2px_4px_rgba(15,23,42,0.12),0_18px_36px_-10px_var(--accent-soft)] transition-[background-color,filter,box-shadow] duration-300 hover:brightness-110 active:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent-strong)]"
        >
          <FaPaperPlane size={14} aria-hidden="true" focusable="false" />
          <span>Connect Me</span>
          <FaArrowRight
            size={13}
            aria-hidden="true"
            focusable="false"
            className="transition-transform duration-300 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
          />
        </MagneticAnchor>
        <MagneticAnchor
          reduceMotion={reduceMotion}
          href={content?.resume?.dataUrl || Resume} download={content?.resume?.fileName || 'Zeeshan Ahmad Resume.pdf'}
          
          target="_blank"
          rel="noreferrer"
          className="group flex min-h-[52px] items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 text-[15px] bg-white dark:bg-white/[0.05] hover:bg-white dark:hover:bg-white/10 text-gray-800 dark:text-white font-semibold tracking-[0.01em] border border-black/[0.08] dark:border-white/10 hover:border-black/[0.16] dark:hover:border-white/20 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.05)] transition-[background-color,border-color,filter,box-shadow] duration-300 active:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent-strong)]"
        >
          <FaDownload
            size={14}
            aria-hidden="true"
            focusable="false"
            className="transition-transform duration-300 ease-out group-hover:translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
          />
          <span>My Resume</span>
        </MagneticAnchor>
      </Reveal>

      <p className="mt-4 text-center text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>MERN Stack Developer at XCATALYST · <a href="#projects" className="underline underline-offset-4">View selected projects</a></p>{/* Accent switcher — centred group under the CTAs, readable
          label aligned with the dots. Dots are visually 28px inside
          44px touch targets; selected ring is accent-coloured. */}
      <Reveal delay={0.58} y={16} className="flex items-center justify-center gap-0.5 rounded-full border border-black/[0.10] dark:border-white/10 bg-white dark:bg-white/[0.04] shadow-[0_1px_2px_rgba(15,23,42,0.04)] py-1 pl-5 pr-2">
        <span className="mr-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-600 dark:text-gray-400">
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
              className={`block h-6 w-6 rounded-full ring-1 ring-inset ring-black/10 dark:ring-white/20 shadow-[inset_0_1px_2px_rgba(255,255,255,0.35),0_1px_3px_rgba(15,23,42,0.25)] transition-transform duration-200 group-hover:scale-110 ${
                accent === a.id ? 'accent-dot-selected scale-105' : ''
              }`}
              style={{ backgroundColor: a.dot }}
            />
          </button>
        ))}
      </Reveal>

      {/* Scroll cue, then the tech ticker closes the hero
          full-width (v20 editorial layer). */}
      <ScrollIndicator reduceMotion={reduceMotion} />
      <div className="mt-2 w-full sm:mt-4">
        <TechMarquee />
      </div>
    </div>
  );
};

Hero.propTypes = {
  accent: PropTypes.oneOf(["indigo", "emerald", "rose"]),
  setAccent: PropTypes.func.isRequired,
  content: PropTypes.object,
};

export default Hero;
