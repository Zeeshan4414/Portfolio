// Phase 3 — edited version (PREPARATION ONLY, not applied, nothing pushed).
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

import React from "react";
import Profile from '../../../assets/Profile.png';
import Resume from '../../../assets/Zeeshan_Resume(Updated).pdf';
import Reveal from '../../../components/ui/Reveal';
import { FaPaperPlane, FaDownload } from 'react-icons/fa';

const Hero = ({ theme }) => {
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

      {/* Avatar Container with glowing border */}
      <Reveal
        delay={0.1}
        className="relative group cursor-pointer mt-4"
      >
        {/* Glow backdrop */}
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-amber-500 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />

        <div className="relative p-1 bg-gradient-to-tr from-indigo-500 via-purple-500 to-amber-500 rounded-full shadow-2xl">
          <img
            src={Profile}
            alt="Profile"
            className="rounded-full w-[220px] h-[220px] object-cover bg-gray-900 border-4 border-white/10"
          />
        </div>
      </Reveal>

      {/* Big Bold Headline — static role line, no typewriter loop */}
      <div className="max-w-4xl flex flex-col gap-3 mt-4">
        <Reveal delay={0.2}>
          <h1
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black tracking-tight leading-tight text-gray-800 dark:text-white"
          >
            I'm <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-sans font-black bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-500 bg-clip-text text-transparent">ZEESHAN AHMAD</span>,
            <br className="md:hidden" /> <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-indigo-600 dark:text-indigo-400 font-bold">MERN Stack Developer</span>
          </h1>
        </Reveal>
        {/* Other roles as plain sub-copy (was the typewriter's word list) */}
        <Reveal delay={0.25}>
          <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-gray-400 dark:text-gray-500">
            AI Enthusiast &middot; UI/UX Designer
          </p>
        </Reveal>
      </div>

      {/* Subdescription */}
      <Reveal delay={0.3}>
        <p
          className="max-w-lg text-sm sm:text-base text-gray-500 dark:text-gray-400 leading-relaxed"
        >
          I craft intuitive digital solutions combining full-stack development capability with clean design methodologies. Currently building high-performance web products at Xcatalyst.
        </p>
      </Reveal>

      {/* Action CTA Buttons */}
      <Reveal
        delay={0.4}
        className="flex flex-col sm:flex-row items-center gap-4 mt-6 w-full sm:w-auto"
      >
        <a
          href="https://wa.me/qr/ZTM6KULLWXRZH1"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-indigo-500/25 transition-all duration-300 hover:scale-[1.03]"
        >
          <FaPaperPlane size={14} />
          <span>Connect Me</span>
        </a>
        <a
          href={Resume}
          download={'Resume'}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 bg-white/70 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 text-gray-700 dark:text-white font-semibold border border-black/10 dark:border-white/10 rounded-2xl shadow-sm transition-all duration-300 hover:scale-[1.03]"
        >
          <FaDownload size={14} />
          <span>My Resume</span>
        </a>
      </Reveal>
    </div>
  );
};

export default Hero;
