// Phase 2: project cards with screenshots, tags, outcome and dual links.
// Based on the Phase 1 copy of this file (~/workspace/portfolio-phase1/),
// which is identical to main (commit e2df5c36) except the card title is
// <h3> instead of <h1> — that h3 is KEPT here (Phase 1, single-h1 rule).
//
// Changes vs Phase 1:
// - projectTags map DELETED. Tags now come from project.tags in
//   projectsData.js (same five tag lists, moved not changed).
// - Screenshot on top of each card: <img> with explicit width={1200}
//   height={750} (the real placeholder dimensions) + loading="lazy", so
//   the layout reserves the space and CLS stays <= 0.1. Images are the
//   generated placeholders in src/assets/projects/ — NOT real screenshots.
// - Outcome line added under the description (project.outcome).
// - Single "View Project" link replaced by conditional links from
//   project.demoUrl / project.repoUrl, with honest labels where a link
//   does not exist:
//   * Social Manager Pro: Live Demo + Source Code
//   * Developer Portfolio: "This site" (the demo is this site itself,
//     not presented as an external demo) + Source Code
//   * Z-Media App: Source Code only + "Mobile app — no web demo"
//   * Skill Bridge: Source Code only + "No web demo"
//   * HR Automation: Live Demo only (no repo exists — GitHub search
//     "user:Zeeshan4414 HR Automation" returned 0 results, and
//     projectsData.js gives it only the Vercel demo link; no Source Code
//     link is shown rather than inventing one)
// - Hover is transform-only: the old whileHover with scale/y plus
//   borderColor/boxShadow is gone; the card now lifts with the CSS class
//   hover:-translate-y-2. Entrance variants (container/card) are unchanged.
// - Card is no longer fixed h-[24rem]: the image sits on top and the body
//   below is flex-1, so cards grow with their content.
// - No role is shown: no source states a role per project, so none was
//   invented.
// - Phase 3 motion changes (Reveal wrapper) are NOT in this file. This
//   file is main + Phase 1 headings only; Phase 3 applies separately.
// - Unchanged on purpose: section layout, Head, type badge, h3 title,
//   description text (including the invalid text-gray-650 class — Phase 4),
//   tag pill styling, grid, and the amber hover glow.

import React from 'react';
import Head from '../../../components/ui/Head';
import { projectData } from '../data/projectsData';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 85,
      damping: 14
    }
  }
};

const Projects = () => {
  return (
    <div className="mt-32 flex flex-col justify-center items-center mb-20 px-4" id="projects">
      <Head name="My Projects" width="md:w-[460px]" />

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 sm:mt-20 place-items-center w-full max-w-6xl"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
      >
        {projectData.map((project) => (
          <motion.div
            key={project.id}
            variants={cardVariants}
            className="group relative flex flex-col w-full max-w-[360px]
              rounded-3xl border border-black/10 dark:border-white/10
              bg-white/60 dark:bg-black/35 backdrop-blur-lg shadow-md
              transition-all duration-300 hover:cursor-pointer hover:-translate-y-2 overflow-hidden"
          >
            {/* Project screenshot (placeholder until a real screenshot is supplied) */}
            <img
              src={project.image}
              alt={project.imageAlt}
              width={1200}
              height={750}
              loading="lazy"
              className="w-full aspect-[8/5] object-cover"
            />

            {/* Soft Ambient Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="flex flex-col flex-1 p-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-amber-500 dark:text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full uppercase">
                  {project.type}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-3 group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors duration-300">
                {project.title}
              </h3>

              <p className="text-sm text-gray-650 dark:text-gray-400 leading-relaxed mb-3 overflow-hidden line-clamp-3">
                {project.description}
              </p>

              <p className="text-sm font-medium text-amber-600 dark:text-amber-400 leading-relaxed mb-4">
                {project.outcome}
              </p>

              {/* Badges/Tags */}
              <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
                {(project.tags || []).map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-medium bg-gray-500/10 dark:bg-white/5 text-gray-600 dark:text-gray-300 border border-gray-400/10 dark:border-white/5 px-2 py-0.5 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-3 border-t border-white/10 dark:border-white/5 flex items-center justify-between gap-3">
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-sky-500 dark:text-yellow-400 hover:text-sky-600 dark:hover:text-yellow-300 transition-colors"
                  >
                    <span>{project.id === 2 ? 'This site' : 'Live Demo'}</span>
                    <FaExternalLinkAlt size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                  </a>
                ) : (
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    {project.id === 3 ? 'Mobile app — no web demo' : 'No web demo'}
                  </span>
                )}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
                  >
                    <FaGithub size={14} />
                    <span>Source Code</span>
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Projects;
