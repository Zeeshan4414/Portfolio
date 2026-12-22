// Phase 3.5 v15 premium pass (PREPARATION ONLY): equal-height cards,
// taller image area with a subtle bottom gradient, hairline borders,
// softer shadow, lift without card scale (image zoom + spotlight
// kept), refined meta/tags/links. Content, outcome lines, links and
// numbering unchanged; no transition-all / backdrop-blur.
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
    <div className="mt-14 md:mt-20 flex flex-col justify-center items-center mb-14 md:mb-20 px-4" id="projects">
      <Head name="My Projects" width="md:w-[460px]" />


      <Reveal
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-8 items-stretch justify-items-center w-full max-w-6xl mt-4"
      >
        {projectData.map((project, index) => (
          <div
            key={project.id}
            onMouseMove={handleSpotlight}
            className={`group relative flex flex-col w-full h-full max-w-[360px] lg:col-span-2 ${index === 3 ? 'lg:col-start-2' : ''} ${index === 4 ? 'sm:col-span-2 lg:col-span-2' : ''}
              rounded-3xl border border-black/[0.10] dark:border-white/10 hover:border-[var(--accent-mid)]
              bg-white dark:bg-white/[0.03]
              shadow-[0_1px_2px_rgba(0,0,0,0.06),0_16px_36px_-16px_rgba(0,0,0,0.26)]
              hover:shadow-[0_2px_4px_rgba(0,0,0,0.05),0_20px_40px_-16px_rgba(0,0,0,0.22)]
              transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 overflow-hidden`}
          >
            {/* Project screenshot (placeholder until a real screenshot is supplied).
                Clipped wrapper so the hover zoom never paints over the
                card body below it. */}
            {/* v17: wrapper carries the artwork's native 8/5
                (1200x750) aspect and the img is object-contain
                with padding — v16 forced aspect-[4/3]
                object-cover scale-1.02, which cropped the
                baked-in poster text at the left edge of every
                card. Padding is the text safe margin: hover
                zoom 1.04 stays inside it, nothing clips. */}
            <div className="relative aspect-[8/5] overflow-hidden shrink-0 m-3 mb-0 rounded-2xl bg-[var(--surface-muted)] ring-1 ring-black/[0.08] dark:ring-white/10">
              <img
                src={project.image}
                alt={project.imageAlt}
                width={1200}
                height={750}
                loading="lazy"
                className="absolute inset-0 block h-full w-full object-contain p-2 sm:p-2.5 [filter:grayscale(45%)_saturate(0.55)_contrast(1.03)] transition-[transform,filter] duration-700 ease-out [@media(pointer:fine)]:group-hover:scale-[1.04] [@media(pointer:fine)]:group-hover:[filter:grayscale(10%)_saturate(0.9)_contrast(1.02)] motion-reduce:transition-none"
              />
              {/* Accent multiply wash calms the rainbow placeholder
                  artwork into the one-accent system; fades on hover
                  as colour returns. Decorative only. */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[var(--accent-mid)] mix-blend-multiply opacity-[0.16] dark:opacity-25 transition-opacity duration-700 [@media(pointer:fine)]:group-hover:opacity-[0.06]" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/25 to-transparent" />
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

            <div className="flex flex-col flex-1 p-6 sm:p-7">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[11px] font-mono font-semibold tracking-[0.14em] text-[var(--accent-text-color)] bg-black/[0.02] dark:bg-white/[0.03] border border-[var(--accent-soft)] px-3 py-1.5 rounded-full uppercase">
                  {project.type}
                </span>
              </div>

              <h3 className="text-[1.375rem] font-semibold tracking-tight leading-snug text-gray-900 dark:text-white mb-3 group-hover:text-[var(--accent-text-color)] transition-colors duration-300">
                {project.title}
              </h3>

              <p className="text-[15px] text-gray-600 dark:text-gray-400 leading-7 mb-4 overflow-hidden line-clamp-3">
                {project.description}
              </p>

              <p className="text-sm font-medium text-[var(--accent-text-color)] leading-6 mb-5 border-l-2 border-[var(--accent-soft)] pl-3">
                {project.outcome}
              </p>

              {/* Badges/Tags */}
              <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                {(project.tags || []).map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-medium tracking-wide bg-black/[0.03] dark:bg-white/[0.04] text-gray-600 dark:text-gray-300 border border-black/[0.06] dark:border-white/10 px-2.5 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-black/[0.08] dark:border-white/10 flex items-center justify-between gap-3">
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-text-color)] underline decoration-[var(--accent-soft)] decoration-1 underline-offset-4 hover:decoration-[var(--accent-mid)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-soft)] rounded-sm"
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
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-[var(--accent-text-color)] underline decoration-black/15 dark:decoration-white/20 decoration-1 underline-offset-4 hover:decoration-[var(--accent-mid)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-soft)] rounded-sm"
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
