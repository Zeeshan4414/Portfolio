// Phase 3.5 v20 stylish editorial (PREPARATION ONLY): numbered
// section head (03), glass gradient-border cards (.glass-card in
// index.css: padding-box/border-box layers, backdrop blur, accent
// hover glow; transition lists transform+box-shadow only, never
// transition-all — v6 flicker lesson). Content/numbering unchanged.
// Phase 3.5 v15 premium pass (PREPARATION ONLY): restraint — one
// accent-tinted icon treatment (multicolour icons retired), hairline
// borders, softer shadow, lift without scale, tighter type hierarchy.
// Content, numbering and stagger unchanged; no transition-all /
// backdrop-blur (v6 flicker lesson).
// Phase 3.5 v13 "Ink & Interface" — SECTIONS (PREPARATION ONLY).
// v13 quiet polish: the grid's single Reveal becomes a per-card
// stagger (Reveal delay, 70ms steps, 350ms total spread) — Reveal
// animates the layout wrapper only and the visual card stays a
// plain inner div, so hover lift never fights the entrance
// (v6 flicker lesson). Cards gain an accent border on hover
// (--accent-mid, follows the switcher); transition lists
// transform + border-color explicitly, never transition-all, no
// backdrop-blur. Text, numbering ("EXPERTISE {n}") and links
// unchanged.
// Phase 3 RECONCILED with Phase 1 — PREPARATION ONLY, not applied.
// Prepared 2026-12-11. Base: Phase 3 Services.jsx + Phase 1 h3 card title.
// The only change vs the original Phase 3 file is h1 -> h3 for the card
// title, matching PR #1 (Phase 1, single-h1 rule). All Phase 3 motion
// changes are unchanged: Reveal wrapper, plain div cards, infinite loops
// deleted, CSS-only hover. If PR #1 merges first, this file now applies
// cleanly instead of conflicting on that one line.

import Head from '../../../components/ui/Head';
import PropTypes from 'prop-types';
import { cardData } from '../data/servicesData';
import Reveal from '../../../components/ui/Reveal';
import {
  FaLaptopCode,
  FaReact,
  FaServer,
  FaBrain,
  FaMobileAlt,
  FaTachometerAlt
} from 'react-icons/fa';

// Map IDs to modern developer icons
const iconMap = {
  1: <FaLaptopCode size={24} className="text-[var(--accent-text-color)]" />,
  2: <FaReact size={24} className="text-[var(--accent-text-color)]" />,
  3: <FaServer size={24} className="text-[var(--accent-text-color)]" />,
  4: <FaBrain size={24} className="text-[var(--accent-text-color)]" />,
  5: <FaMobileAlt size={24} className="text-[var(--accent-text-color)]" />,
  6: <FaTachometerAlt size={24} className="text-[var(--accent-text-color)]" />,
};

const Services = ({ items }) => {
  const displayCards = Array.isArray(items) && items.length
    ? items.map((item, i) => ({ id: item.id ?? i + 1, number: item.number || String(i + 1).padStart(2, '0'), title: item.title || item.serviceName || '', description: item.description || '', link: item.link }))
    : cardData;
  return (
    <div className="mt-14 md:mt-20 mb-14 md:mb-20 flex flex-col justify-center items-center px-4" id="services">
      <Head name="What I Build" number="03" width="md:w-[460px]" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 place-items-center w-full max-w-6xl mt-4">
        {displayCards.map((card, index) => (
          <Reveal
            key={card.id}
            delay={index * 0.07}
            className="w-full max-w-[360px]"
          >
          <div
            className="glass-card group relative flex flex-col w-full h-[22rem]
              rounded-3xl p-7 sm:p-8 overflow-hidden
              transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5"
          >
            {/* Ambient Background Glow on Hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ backgroundImage: "linear-gradient(to bottom right, color-mix(in srgb, var(--accent-mid) 7%, transparent), transparent 55%)" }} />

            <div className="flex justify-between items-start mb-7">
              {/* Icon Container — static now, no floating loop */}
              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-black/[0.06] dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] transition-[border-color,box-shadow] duration-300 group-hover:border-[var(--accent-soft)] group-hover:shadow-[0_10px_24px_-10px_var(--accent-soft)]"
              >
                {iconMap[card.id] || <FaLaptopCode size={24} className="text-[var(--accent-text-color)]" />}
              </div>
              <span className="text-[11px] font-mono font-medium tracking-[0.14em] text-gray-500 dark:text-gray-400 border border-black/[0.06] dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] px-3 py-1.5 rounded-full">
                EXPERTISE {card.number}
              </span>
            </div>

            <h3 className="text-xl font-semibold tracking-tight leading-snug text-gray-900 dark:text-white mb-3 group-hover:text-[var(--accent-text-color)] transition-colors duration-300">
              {card.title}
            </h3>
            <p className="text-[15px] text-gray-600 dark:text-gray-400 leading-7">
              {card.description}
            </p>

            {/* Bottom arrow interaction — static now, no x loop */}
            <div className="mt-auto pt-6 flex items-center gap-2 text-sm font-semibold text-[var(--accent-text-color)]">
              <span>{card.link || "Learn More"}</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </div>
          </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
};

Services.propTypes = { items: PropTypes.arrayOf(PropTypes.object) };

export default Services;
