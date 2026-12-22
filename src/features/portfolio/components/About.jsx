// Phase 3.5 v13 "Ink & Interface" — SECTIONS (PREPARATION ONLY).
// v13 quiet polish: the bento grid's single Reveal becomes a
// per-card stagger (Reveal delay, 70ms steps). The col-span lives
// on the Reveal wrapper and the visual card is a plain h-full
// inner div, so entrance and hover lift never fight (v6 flicker
// lesson) and row heights stay matched. Cards gain an accent
// border on hover (--accent-mid); transition lists transform +
// border-color explicitly, never transition-all, no backdrop-blur.
// Profile image zoom is motion-safe only. SkillsPicker, text,
// numbers ("15+", "9+", "5+") and skills lists unchanged.
// Phase 3.5 v2 — edited version (PREPARATION ONLY, not applied).
// v2: card hover lift strengthened (-translate-y-1 -> -translate-y-2,
// 4px -> 8px) so it is clearly visible; text/numbers unchanged.
// Base: Phase 3 About.jsx. Phase 3.5 (Lift 3): <SkillsPicker> mounted
// below the bento grid, fed the flattened existing skillsData lists —
// no new skills, and the Technical Capabilities card above is unchanged
// and readable without playing. Text/numbers unchanged.
// Phase 3 changes kept:
// Source: main @ e2df5c36, src/features/portfolio/components/About.jsx.
// Changes vs main:
// - Deleted the duplicated containerVariants / cardVariants and every
//   motion.div. The grid is now one <Reveal> (its motion.div carries the
//   grid classes, so layout is unchanged); the four cards are plain divs.
// - Card hover lift is now CSS-only: hover:-translate-y-2 (transform-only).
//   The old whileHover also animated borderColor — dropped, per plan
//   (no border-color in motion props). The per-card stagger is gone with
//   the shared Reveal; the whole grid fades in once, together.
// - Text, numbers ("15+", "9+", "5+"), skills lists and all other classes
//   are unchanged. The invalid text-gray-650 / border-gray-450 classes are
//   left as-is — they are Phase 4 scope, not Phase 3.

import React from "react";
import Profile from "../../../assets/My.png";
import Head from "../../../components/ui/Head";
import { FaCode, FaUserCheck, FaLaptopCode, FaTools, FaDatabase, FaLayerGroup } from "react-icons/fa";
import Reveal from "../../../components/ui/Reveal";
import SkillsPicker from "./SkillsPicker";

const About = () => {
  const skillsData = [
    { category: "Frontend", icon: <FaLayerGroup className="text-cyan-400" />, list: ["React.js", "Next.js", "JavaScript", "HTML & CSS", "Tailwind CSS", "Bootstrap"] },
    { category: "Backend", icon: <FaDatabase className="text-emerald-400" />, list: ["Node.js", "Express.js", "MongoDB", "MySQL", "REST APIs"] },
    { category: "Tools & Skills", icon: <FaTools className="text-amber-400" />, list: ["Git & GitHub", "Firebase", "Unity", "Jira & Trello", "Slack", "Google Colab", "JWT", "Postman"] },
  ];

  return (
    <div
      className="about md:py-4 px-6 md:px-20 flex flex-col items-center gap-10 md:gap-12"
      id="about"
    >
      {/* Section Heading */}
      <Head name="About Me" width="md:w-[320px]" />

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full max-w-6xl">
        {/* Card 1: Biography (col-span-8) */}
        <Reveal delay={0} className="md:col-span-8">
        <div
          className="h-full p-8 rounded-3xl bg-white/70 dark:bg-black/50 border border-white/20 dark:border-white/20 hover:border-[var(--accent-mid)] shadow-xl flex flex-col justify-center transition-[transform,border-color] duration-300 hover:-translate-y-2"
        >
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">My Story</h3>
          <div className="flex flex-col gap-4 text-sm sm:text-base text-gray-650 dark:text-gray-300 leading-relaxed text-justify">
            <p>
              Hi, I'm a dedicated MERN Stack Developer and AI enthusiast. I specialize in building modern, responsive, and high-performance web applications that merge user-centric frontend experiences with clean, secure backend architectures.
            </p>
            <p>
              Whether crafting custom admin panels, developing AI-driven automation components, or optimizing database endpoints, I focus on delivering clean code structures and high-speed responsiveness.
            </p>
            <p>
              I'm currently serving as a <strong>Junior MERN Stack Developer</strong> at Xcatalyst, where I collaborate with a fantastic team to create robust production applications.
            </p>
          </div>
        </div>
        </Reveal>

        {/* Card 2: Profile Picture (col-span-4) */}
        <Reveal delay={0.07} className="md:col-span-4">
        <div
          className="h-full p-4 rounded-3xl bg-white/70 dark:bg-black/50 border border-white/20 dark:border-white/20 hover:border-[var(--accent-mid)] shadow-xl flex items-center justify-center overflow-hidden transition-[transform,border-color] duration-300 hover:-translate-y-2"
        >
          <img
            src={Profile}
            alt="My Profile"
            className="rounded-2xl w-full h-[250px] md:h-full object-cover bg-sky-100 motion-safe:hover:scale-105 transition-transform duration-500 cursor-pointer"
          />
        </div>
        </Reveal>

        {/* Card 3: Skills Categories (col-span-8) */}
        <Reveal delay={0.14} className="md:col-span-8">
        <div
          className="h-full p-6 rounded-3xl bg-white/70 dark:bg-black/50 border border-white/20 dark:border-white/20 hover:border-[var(--accent-mid)] shadow-xl transition-[transform,border-color] duration-300 hover:-translate-y-2"
        >
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Technical Capabilities</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {skillsData.map((category, idx) => (
              <div key={idx} className="flex flex-col gap-3">
                <div className="flex items-center gap-2 font-semibold text-gray-800 dark:text-white">
                  {category.icon}
                  <span className="text-sm uppercase tracking-wider">{category.category}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {category.list.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-xs bg-gray-500/10 dark:bg-white/5 border border-gray-450/10 dark:border-white/10 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        </Reveal>

        {/* Card 4: Quick Achievements (col-span-4) */}
        <Reveal delay={0.21} className="md:col-span-4">
        <div
          className="h-full p-6 rounded-3xl bg-white/70 dark:bg-black/50 border border-white/20 dark:border-white/20 hover:border-[var(--accent-mid)] shadow-xl flex flex-col justify-center gap-5 transition-[transform,border-color] duration-300 hover:-translate-y-2"
        >
          {[
            { icon: <FaLaptopCode size={20} className="text-sky-400" />, number: "15+", label: "Projects Completed" },
            { icon: <FaCode size={20} className="text-pink-400" />, number: "9+", label: "Offered Services" },
            { icon: <FaUserCheck size={20} className="text-emerald-400" />, number: "5+", label: "Happy Clients" },
          ].map((ach, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="p-3 bg-white/10 dark:bg-white/5 border border-white/10 rounded-2xl">
                {ach.icon}
              </div>
              <div>
                <h4 className="text-2xl font-black text-gray-800 dark:text-white leading-none font-mono">
                  {ach.number}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold font-mono mt-1 uppercase">
                  {ach.label}
                </p>
              </div>
            </div>
          ))}
        </div>
        </Reveal>
      </div>

      {/* Lift 3: interactive skills picker (existing skills only) */}
      <Reveal className="w-full max-w-6xl flex justify-center">
        <SkillsPicker skills={skillsData.flatMap((category) => category.list)} />
      </Reveal>
    </div>
  );
};

export default About;
