// Phase 3.5 v20 stylish editorial (PREPARATION ONLY): numbered
// section head (04), glass gradient-border cards (.glass-card in
// index.css, accent hover glow, spotlight kept), hover-reveal
// "View" chip over the artwork (fine-pointer + focus-within,
// decorative aria-hidden duplicate of the links below — links
// themselves unchanged). v18 image treatment untouched:
// aspect-[13/10] object-cover object-left, nothing clipped.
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

import Head from '../../../components/ui/Head';
import PropTypes from 'prop-types';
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

const Projects = ({ items }) => {
  // CMS items keep bundled image/tags/outcome when they match by id
  // or title (images are build assets, not stored in Mongo).
  const displayProjects = Array.isArray(items) && items.length
    ? items.map((item) => {
        const bundled = projectData.find((b) => b.id === item.id || b.title === item.title) || {};
        return { ...bundled, ...item, image: item.image?.startsWith('http') ? item.image : bundled.image, tags: item.tags?.length ? item.tags : bundled.tags };
      })
    : projectData;
  return (
    <div className="mt-14 md:mt-20 flex flex-col justify-center items-center mb-14 md:mb-20 px-4" id="projects">
      <Head name="My Projects" number="04" width="md:w-[460px]" />


      <Reveal
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-8 items-stretch justify-items-center w-full max-w-6xl mt-4"
      >
        {displayProjects.map((project, index) => (
          <div
            key={project.id}
            onMouseMove={handleSpotlight}
            className={`group relative flex flex-col w-full h-full max-w-[360px] lg:col-span-2 ${index === 3 ? 'lg:col-start-2' : ''} ${index === 4 ? 'sm:col-span-2 lg:col-span-2' : ''}
              glass-card rounded-3xl
              transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 overflow-hidden`}
          >
            {/* Project screenshot (placeholder until a real screenshot is supplied).
                Clipped wrapper so the hover zoom never paints over the
                card body below it. */}
            {/* v18: artwork fills the frame, richer. Measured on
                all 5 posters (1200x750): text x 101-909, chips to
                x 874; the right ~19% and panel interior are empty
                dark. Box aspect-[13/10] + object-cover +
                object-left crops only that empty right strip
                (visible x 0-975), so poster text renders ~23%
                larger with >=66px source margin; full height
                stays visible. Hover zoom 1.04 with origin-left
                narrows visible width to x 0-937 — text (<=909)
                and chips (<=874) still never clip. Panel border
                bleeds off the right edge by design; the accent
                mesh + right fade below make the crop read as
                intentional artwork, not clipping. Real
                screenshots later: cover/left also suits them. */}
            <div className="relative aspect-[13/10] overflow-hidden shrink-0 m-3 mb-0 rounded-2xl bg-[#0b1220] ring-1 ring-black/[0.08] dark:ring-white/10">
              <img
                src={project.image}
                alt={(project.imageAlt || '').replace(/\s*\([^)]*placeholder[^)]*\)/gi, '').replace(/placeholder/gi, '').trim()}
                width={1200}
                height={750}
                loading="lazy"
                className="absolute inset-0 block h-full w-full object-cover object-left origin-left [filter:grayscale(25%)_saturate(0.78)_contrast(1.04)] transition-[transform,filter] duration-700 ease-out [@media(pointer:fine)]:group-hover:scale-[1.04] [@media(pointer:fine)]:group-hover:[filter:grayscale(0%)_saturate(1)_contrast(1.02)] motion-reduce:transition-none"
              />
              {/* Accent ink mesh over the poster's empty right /
                  bottom dark: two soft accent radials + right
                  fade, so the sparse area reads as designed
                  atmosphere in the one-accent system. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-90 transition-opacity duration-700 [@media(pointer:fine)]:group-hover:opacity-60"
                style={{
                  background:
                    'radial-gradient(18rem 12rem at 108% -10%, color-mix(in srgb, var(--accent-mid) 42%, transparent), transparent 68%), radial-gradient(16rem 10rem at 92% 112%, color-mix(in srgb, var(--accent-mid) 30%, transparent), transparent 70%), linear-gradient(to left, color-mix(in srgb, var(--accent-strong) 26%, transparent), transparent 42%)',
                }}
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/30 to-transparent" />
              {/* v20 hover-reveal chip: slides in over the
                  artwork's empty right side on fine-pointer
                  hover (and keyboard focus-within); decorative
                  only, the real links stay in the card footer.
                  Reduced motion: no slide, appears in place. */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 right-2 z-20 inline-flex whitespace-nowrap translate-x-3 items-center gap-1.5 rounded-full border border-white/25 bg-black/45 px-3 py-1.5 text-xs font-semibold text-white opacity-0 backdrop-blur-md transition-[opacity,transform] duration-300 [@media(pointer:fine)]:group-hover:translate-x-0 [@media(pointer:fine)]:group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100 motion-reduce:translate-x-0 motion-reduce:transition-none"
              >
                View
                <FaExternalLinkAlt size={10} />
              </span>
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
                {/^https?:\/\//.test(project.demoUrl || '') ? (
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
                {/^https?:\/\//.test(project.repoUrl || '') ? (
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

Projects.propTypes = { items: PropTypes.arrayOf(PropTypes.object) };

export default Projects;
