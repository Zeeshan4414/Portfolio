// Phase 3.5 v13 "Ink & Interface" — SECTIONS (PREPARATION ONLY).
// v13: scroll-linked timeline fill — an accent-gradient line grows
// (scaleY, origin-top, spring-smoothed) over the existing gradient
// line as the timeline scrolls through the viewport, so progress
// reads like ink filling the track. Transform-only; the fill is
// positioned with left offsets instead of -translate-x-1/2 because
// framer-motion's inline transform would override the Tailwind
// translate and detach it from the line (Hero v2 lesson). Under
// reduced motion the fill renders complete and static. Cards,
// reveal, text, roles and durations unchanged; no transition-all,
// no backdrop-blur (v6 flicker lesson).
// Phase 3.5 v6 — flicker fix (see card comment). Phase 3 base (PREPARATION ONLY, not applied, nothing pushed).
// Source: main @ e2df5c36, src/features/portfolio/components/Experience.jsx.
// Changes vs main:
// - Deleted the infinite timeline-node pulse: the motion.div with
//   animate={{ scale: [1, 1.4, 1] }} and repeat: Infinity is now a static
//   dot (same size/colour classes).
// - Each company card's motion.div (initial x: +/-50, spring, whileHover
//   y: -4 / scale: 1.01) is now the shared <Reveal>, carrying the card's
//   full class list (including its width/margin classes, so layout is
//   unchanged). The x-slide is replaced by the shared fadeUp; hover lift
//   is CSS-only via hover:-translate-y-1 (the card already had
//   transition-all duration-300).
// - Text, roles, durations and descriptions are unchanged, including
//   "Junior MERN Stack Developer" (do not change title wording).

import React, { useRef } from "react";
import Head from "../../../components/ui/Head";
import { FaBriefcase } from "react-icons/fa6";
import Reveal from "../../../components/ui/Reveal";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

const Experience = () => {
  // v13 timeline fill: progress runs 0 -> 1 while the timeline
  // container travels from 75% down the viewport to its end reaching
  // mid-viewport, so the fill roughly tracks the reading position.
  // The spring smooths scroll jitter; it is transform-only.
  const timelineRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 50%"],
  });
  const fillScaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
    mass: 0.4,
    restDelta: 0.001,
  });
  const experienceData = [
    {
      company: "Xcatalyst Software Company",
      role: "Junior MERN Stack Developer",
      duration: "Jul 2025 - Present",
      description: [
        "Building and maintaining full-stack applications using the MERN stack (MongoDB, Express.js, React, Node.js), NestJS, and TypeScript.",
        "Developed cross-platform mobile applications for Android and iOS using React Native and Kotlin Multiplatform (KMP), with API integration and responsive UI implementation.",
        "Implementing Unity-based low-poly 3D application and game environments, including procedural road generation, traffic systems, level design, and 3D asset integration.",
        "Collaborating with the development team to implement new features, maintain existing systems, troubleshoot issues, and resolve bugs on Live & Internal Projects.",
        "Integrating AI technologies into modern applications and development workflows."
      ]
    },
    {
      company: "Punjab Information Technology Board (PITB)",
      role: "Web Developer Intern",
      duration: "Jul 2024 - Dec 2024",
      description: [
        "Developed responsive web applications with a focus on usability, performance, and cross-browser compatibility.",
        "Developed a weather forecasting application using React.js with real-time API integration.",
        "Built a full-stack CRUD application using React.js, Node.js, Express.js, and database integration."
      ]
    },
  ];

  return (
    <div
      className="mt-14 md:mt-16 mb-14 md:mb-16 flex flex-col justify-center items-center px-4 md:px-20"
      id="experience"
    >
      <Head name="Experience" width="md:w-[300px]" />

      {/* Timeline container */}
      <div
        ref={timelineRef}
        className="relative flex flex-col gap-10 md:gap-12 w-full max-w-4xl"
      >
        {/* Timeline Central Vertical Line */}
        <div className="absolute left-[20px] md:left-1/2 top-4 bottom-4 w-1 rounded-full transform -translate-x-1/2 opacity-30" style={{ backgroundImage: "linear-gradient(to bottom, var(--accent-mid), #8b5cf6, #ec4899)" }} />

        {/* v13 scroll fill over the line above: same track, accent
            gradient, scaleY from the top. Left offsets centre the
            4px fill on the line (20px mobile / 50% desktop) without
            a translate class for framer-motion to override. Nodes
            (z-10) stay above it. Reduced motion: fully filled,
            static — no scroll-linked movement. */}
        <motion.div
          aria-hidden="true"
          className="absolute left-[18px] md:left-[calc(50%-2px)] top-4 bottom-4 w-1 rounded-full origin-top pointer-events-none"
          style={{
            scaleY: reduceMotion ? 1 : fillScaleY,
            backgroundImage:
              "linear-gradient(to bottom, var(--accent-mid), var(--accent-strong))",
          }}
        />

        {experienceData.map((exp, index) => {
          const isLeft = index % 2 === 0;

          return (
            <div
              key={index}
              className={`flex flex-col md:flex-row relative w-full items-start md:items-center ${isLeft ? 'md:justify-start' : 'md:justify-end'}`}
            >
              {/* Central Node — static dot now, no infinite pulse */}
              <div
                className="absolute left-[20px] md:left-1/2 top-7 md:top-1/2 w-6 h-6 bg-gray-900 border-4 border-[var(--accent-mid)] rounded-full transform -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center shadow-lg"
              >
                <div
                  className="w-2.5 h-2.5 accent-bg rounded-full"
                />
              </div>

              {/* Company Card Content */}
              {/* v6 anti-flicker: Reveal animates ONLY this layout
                  wrapper. The visual card is a plain inner div —
                  previously the card itself carried transition-all
                  + backdrop-blur, so CSS transitioned every
                  framer-motion transform frame and blur repainted
                  each frame: the visible flicker. */}
              <Reveal
                className={`ml-10 md:ml-0 w-[calc(100%-3rem)] md:w-[44%] relative`}
              >
              <div className="p-6 rounded-3xl bg-white/70 dark:bg-black/50 border border-white/20 dark:border-white/20 shadow-xl transition-transform duration-300 hover:-translate-y-1">
                {/* Micro Briefcase Icon */}
                <div className="flex items-center gap-2 mb-3 text-xs tracking-widest font-mono font-semibold text-amber-700 dark:text-amber-400">
                  <FaBriefcase />
                  <span>{exp.duration}</span>
                </div>

                <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                  {exp.role}
                </h3>
                <h4 className="text-md font-semibold text-[var(--accent-text-color)] mt-1 mb-3">
                  {exp.company}
                </h4>

                <ul className="list-disc list-outside pl-4 space-y-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed text-justify">
                  {exp.description.map((point, pIdx) => (
                    <li key={pIdx}>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              </Reveal>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Experience;
