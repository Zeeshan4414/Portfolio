// Phase 3.5 v13 "Ink & Interface" — SECTIONS (PREPARATION ONLY).
// v13: pointer-tracking spotlight on each card (radial highlight in
// the accent vars following --mx/--my, set directly on the DOM node
// so mousemove never re-renders React) + screenshot zoom inside a
// clipped wrapper. Pointer-fine only: the handler bails on touch /
// coarse pointers and the overlay's hover opacity is gated behind
// @media (pointer: fine), so a tap never leaves a stuck glow.
// Under reduced motion the handler bails too — the overlay then
// shows as a static centred colour wash (colour kept, movement
// removed, per the index.css tiering). The old fixed amber ambient
// glow is replaced by the spotlight; card lift, text, links,
// numbering and tags are unchanged. No transition-all, no
// backdrop-blur (v6 flicker lesson).
// Phase 3.5 v2 — PREPARATION ONLY, not applied. v2: card hover lift
// strengthened (-translate-y-2/scale-1.02 -> -translate-y-3/scale-1.03)
// so it is clearly visible; no card content changed.
// Base: Phase 3 reconciled Projects.jsx (Phase 2 + Phase 3 kept in
// full: screenshots, outcome lines, tags, dual links, h3 titles).
// Phase 3.5: a small accent marker above the grid. Decorative only
// (aria-hidden), transform/opacity via Reveal, accent colour follows
// the Lift 2 switcher. (v3: hero avatar no longer travels here —
// QA showed it covering text; marker stays as a quiet accent rule.)
// No card content changed.
// Original reconciliation notes:
// Prepared 2026-12-11 after PR #2 (Phase 2) was created.
// Base: Phase 2 Projects.jsx (PR #2, feature/phase-2-projects) + Phase 3 motion changes.
// This file keeps BOTH sets of changes — applying the original Phase 3
// Projects.jsx (from main @ e2df5c36) would REVERT Phase 2:
//   - it restores the old projectTags map, the single "View Project" link,
//     the h1 card title, and the fixed h-[24rem] card with no image;
//   - it drops the screenshot img, the outcome line, tags from
//     project.tags, and the conditional Live Demo / Source Code links.
// Merged here:
//   Phase 2 kept: screenshot img (1200x750, lazy), outcome line, tags from
//     project.tags, conditional demoUrl/repoUrl links with honest labels,
//     h3 card title (Phase 1 single-h1 rule), no fixed card height,
//     flex-1 body, overflow-hidden.
//   Phase 3 applied: containerVariants/cardVariants and every motion.div
//     deleted; grid is one Reveal; cards are plain divs; hover is
//     CSS-only hover:-translate-y-3 hover:scale-[1.03] (transform-only,
//     no borderColor/boxShadow whileHover). No other text, class, link
//     or tag changed.

import React from 'react';
import Head from '../../../components/ui/Head';
import { projectData } from '../data/projectsData';
import Reveal from '../../../components/ui/Reveal';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

// Spotlight tracking: writes --mx/--my straight onto the card node
// (no state, no re-render). Guarded to fine pointers with hover, and
// off under reduced motion (overlay stays a static centred wash).
const handleSpotlight = (event) => {
  if (
    !window.matchMedia('(pointer: fine) and (hover: hover)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
};

const Projects = () => {
  return (
    <div className="mt-32 flex flex-col justify-center items-center mb-20 px-4" id="projects">
      <Head name="My Projects" width="md:w-[460px]" />

      {/* Accent marker above the grid. Decorative, so aria-hidden;
          Reveal is transform/opacity only and renders plainly under
          reduced motion. */}
      <Reveal className="mt-8 flex items-center gap-3">
        <span className="accent-bg block w-3 h-3 rounded-full" />
        <span className="accent-bg block h-0.5 w-16 rounded-full opacity-60" />
        <span className="accent-bg block w-2 h-2 rounded-full opacity-60" />
      </Reveal>

      <Reveal
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 sm:mt-20 place-items-center w-full max-w-6xl"
      >
        {projectData.map((project) => (
          <div
            key={project.id}
            onMouseMove={handleSpotlight}
            className="group relative flex flex-col w-full max-w-[360px]
              rounded-3xl border border-black/10 dark:border-white/10
              bg-white/80 dark:bg-black/50 shadow-md
              transition-transform duration-300 hover:cursor-pointer hover:-translate-y-2 hover:scale-[1.02] overflow-hidden"
          >
            {/* Project screenshot (placeholder until a real screenshot is supplied).
                Clipped wrapper so the hover zoom never paints over the
                card body below it. */}
            <div className="overflow-hidden shrink-0">
              <img
                src={project.image}
                alt={project.imageAlt}
                width={1200}
                height={750}
                loading="lazy"
                className="block w-full aspect-[8/5] object-cover transition-transform duration-500 ease-out [@media(pointer:fine)]:group-hover:scale-105"
              />
            </div>

            {/* v13 spotlight: radial accent highlight tracking the
                pointer via --mx/--my (defaults to card centre).
                Opacity-only fade, pointer-events-none so links stay
                clickable, hover gated to fine pointers. color-mix
                keeps --accent-mid quiet enough to sit over text. */}
            <div
              aria-hidden="true"
              className="absolute inset-0 z-10 opacity-0 [@media(pointer:fine)]:group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background:
                  'radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent-mid) 16%, transparent), transparent 70%)',
              }}
            />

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
          </div>
        ))}
      </Reveal>
    </div>
  );
};

export default Projects;
