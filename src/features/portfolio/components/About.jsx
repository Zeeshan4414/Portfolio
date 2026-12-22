// Phase 3.5 v15 PREMIUM PASS (part B, About) — one card system
// (hairline border, neutral surface, layered soft shadow, 4px
// motion-safe lift), refined photo frame, pill skill chips,
// stats hierarchy with hairline dividers. Text/numbers/skills
// unchanged; invalid text-gray-650/border-gray-450 classes fixed
// as part of the surface pass.
// Phase 3.5 v13 "Ink & Interface" — SECTIONS (PREPARATION ONLY).
// v13 quiet polish: the bento grid's single Reveal becomes a
// per-card stagger (Reveal delay, 70ms steps). The col-span lives
// on the Reveal wrapper and the visual card is a plain h-full
// inner div, so entrance and hover lift never fight (v6 flicker
// lesson) and row heights stay matched. Cards gain an accent
// border on hover (--accent-mid); transition lists transform +
// border-color explicitly, never a blanket transition, no backdrop blur.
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
    { category: "Frontend", icon: <FaLayerGroup className="text-cyan-600 dark:text-cyan-400" />, list: ["React.js", "Next.js", "JavaScript", "HTML & CSS", "Tailwind CSS", "Bootstrap"] },
    { category: "Backend", icon: <FaDatabase className="text-emerald-600 dark:text-emerald-400" />, list: ["Node.js", "Express.js", "MongoDB", "MySQL", "REST APIs"] },
    { category: "Tools & Skills", icon: <FaTools className="text-amber-600 dark:text-amber-400" />, list: ["Git & GitHub", "Firebase", "Unity", "Jira & Trello", "Slack", "Google Colab", "JWT", "Postman"] },
  ];

  return (
    <div
      className="about md:py-4 px-5 sm:px-6 md:px-20 flex flex-col items-center gap-10 md:gap-14"
      id="about"
    >
      {/* Section Heading */}
      <Head name="About Me" width="md:w-[320px]" />

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 w-full max-w-6xl">
        {/* Card 1: Biography (col-span-8) */}
        <Reveal delay={0} className="md:col-span-8">
        <div
          className="h-full p-7 sm:p-9 rounded-3xl bg-white/80 dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/10 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_16px_40px_-16px_rgba(15,23,42,0.14)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.4),0_20px_44px_-20px_rgba(0,0,0,0.65)] hover:border-[var(--accent-mid)] hover:shadow-[0_2px_4px_rgba(15,23,42,0.05),0_24px_48px_-16px_rgba(15,23,42,0.18)] transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 flex flex-col justify-center"
        >
          <h3 className="text-[22px] sm:text-2xl font-bold tracking-tight text-gray-900 dark:text-white mb-5">My Story</h3>
          <div className="flex flex-col gap-4 text-[15px] sm:text-base text-gray-600 dark:text-gray-300 leading-[1.75]">
            <p>
              Hi, I'm a dedicated MERN Stack Developer and AI enthusiast. I specialize in building modern, responsive, and high-performance web applications that merge user-centric frontend experiences with clean, secure backend architectures.
            </p>
            <p>
              Whether crafting custom admin panels, developing AI-driven automation components, or optimizing database endpoints, I focus on delivering clean code structures and high-speed responsiveness.
            </p>
            <p>
              I'm currently serving as a <strong className="font-semibold text-gray-900 dark:text-white">Junior MERN Stack Developer</strong> at Xcatalyst, where I collaborate with a fantastic team to create robust production applications.
            </p>
          </div>
        </div>
        </Reveal>

        {/* Card 2: Profile Picture (col-span-4) */}
        <Reveal delay={0.07} className="md:col-span-4">
        <div
          className="h-full p-3 sm:p-4 rounded-3xl bg-white/80 dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/10 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_16px_40px_-16px_rgba(15,23,42,0.14)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.4),0_20px_44px_-20px_rgba(0,0,0,0.65)] hover:border-[var(--accent-mid)] hover:shadow-[0_2px_4px_rgba(15,23,42,0.05),0_24px_48px_-16px_rgba(15,23,42,0.18)] transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 flex items-center justify-center overflow-hidden"
        >
          <img
            src={Profile}
            alt="My Profile"
            className="rounded-[20px] w-full h-[250px] md:h-full object-cover bg-gray-100 dark:bg-white/5 ring-1 ring-black/[0.08] dark:ring-white/10 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.25)] motion-safe:hover:scale-[1.03] transition-transform duration-700 ease-out cursor-pointer"
          />
        </div>
        </Reveal>

        {/* Card 3: Skills Categories (col-span-8) */}
        <Reveal delay={0.14} className="md:col-span-8">
        <div
          className="h-full p-7 sm:p-8 rounded-3xl bg-white/80 dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/10 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_16px_40px_-16px_rgba(15,23,42,0.14)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.4),0_20px_44px_-20px_rgba(0,0,0,0.65)] hover:border-[var(--accent-mid)] hover:shadow-[0_2px_4px_rgba(15,23,42,0.05),0_24px_48px_-16px_rgba(15,23,42,0.18)] transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1"
        >
          <h3 className="text-[22px] sm:text-2xl font-bold tracking-tight text-gray-900 dark:text-white mb-7">Technical Capabilities</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 sm:gap-6">
            {skillsData.map((category, idx) => (
              <div key={idx} className="flex flex-col gap-3.5">
                <div className="flex items-center gap-2 font-semibold text-gray-500 dark:text-gray-400">
                  {category.icon}
                  <span className="text-[11px] uppercase tracking-[0.16em]">{category.category}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {category.list.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-[13px] font-medium bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.06] dark:border-white/10 text-gray-700 dark:text-gray-200 px-2.5 py-1 rounded-full"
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
          className="h-full p-7 sm:p-8 rounded-3xl bg-white/80 dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/10 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_16px_40px_-16px_rgba(15,23,42,0.14)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.4),0_20px_44px_-20px_rgba(0,0,0,0.65)] hover:border-[var(--accent-mid)] hover:shadow-[0_2px_4px_rgba(15,23,42,0.05),0_24px_48px_-16px_rgba(15,23,42,0.18)] transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 flex flex-col justify-center divide-y divide-black/[0.05] dark:divide-white/[0.06]"
        >
          {[
            { icon: <FaLaptopCode size={19} className="text-sky-600 dark:text-sky-400" />, number: "15+", label: "Projects Completed" },
            { icon: <FaCode size={19} className="text-pink-600 dark:text-pink-400" />, number: "9+", label: "Offered Services" },
            { icon: <FaUserCheck size={19} className="text-emerald-600 dark:text-emerald-400" />, number: "5+", label: "Happy Clients" },
          ].map((ach, index) => (
            <div key={index} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
              <div className="grid h-11 w-11 shrink-0 place-items-center bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.06] dark:border-white/10 rounded-2xl">
                {ach.icon}
              </div>
              <div>
                <h4 className="text-[28px] font-extrabold tracking-tight tabular-nums text-gray-900 dark:text-white leading-none">
                  {ach.number}
                </h4>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 font-semibold tracking-[0.12em] mt-1.5 uppercase">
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
