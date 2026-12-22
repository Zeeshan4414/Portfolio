// Phase 3.5 v13 "Ink & Interface" — SECTIONS (PREPARATION ONLY).
// v13 quiet polish: the grid's single Reveal becomes a per-card
// stagger (Reveal delay, 70ms steps, 350ms total spread) — Reveal
// animates the layout wrapper only and the visual card stays a
// plain inner div, so hover lift never fights the entrance
// (v6 flicker lesson). Cards gain an accent border on hover
// (--accent-mid, follows the switcher); transition lists
// transform + border-color explicitly, never transition-all, no
// backdrop-blur. Text, numbering ("SERVICE {n}") and links
// unchanged.
// Phase 3 RECONCILED with Phase 1 — PREPARATION ONLY, not applied.
// Prepared 2026-12-11. Base: Phase 3 Services.jsx + Phase 1 h3 card title.
// The only change vs the original Phase 3 file is h1 -> h3 for the card
// title, matching PR #1 (Phase 1, single-h1 rule). All Phase 3 motion
// changes are unchanged: Reveal wrapper, plain div cards, infinite loops
// deleted, CSS-only hover. If PR #1 merges first, this file now applies
// cleanly instead of conflicting on that one line.

import React from 'react';
import Head from '../../../components/ui/Head';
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
  1: <FaLaptopCode size={28} className="text-sky-500" />,
  2: <FaReact size={28} className="text-cyan-400" />,
  3: <FaServer size={28} className="text-emerald-400" />,
  4: <FaBrain size={28} className="text-purple-400" />,
  5: <FaMobileAlt size={28} className="text-pink-400" />,
  6: <FaTachometerAlt size={28} className="text-amber-400" />,
};

const Services = () => {
  return (
    <div className="mt-14 md:mt-16 mb-14 md:mb-16 flex flex-col justify-center items-center px-4" id="services">
      <Head name="My Services" width="md:w-[460px]" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center w-full max-w-6xl">
        {cardData.map((card, index) => (
          <Reveal
            key={card.id}
            delay={index * 0.07}
            className="w-full max-w-[360px]"
          >
          <div
            className="group relative flex flex-col w-full h-[21rem]
              bg-white/80 dark:bg-black/50
              border border-black/10 dark:border-white/20 hover:border-[var(--accent-mid)]
              rounded-2xl p-6 overflow-hidden shadow-sm hover:shadow-md transition-[transform,border-color] duration-300 hover:cursor-pointer hover:-translate-y-2 hover:scale-[1.02]"
          >
            {/* Ambient Background Glow on Hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ backgroundImage: "linear-gradient(to bottom right, var(--accent-soft), transparent 55%)" }} />

            <div className="flex justify-between items-center mb-6">
              {/* Icon Container — static now, no floating loop */}
              <div
                className="p-3 bg-white/10 dark:bg-white/5 border border-white/10 rounded-xl"
              >
                {iconMap[card.id] || <FaLaptopCode size={28} />}
              </div>
              <span className="text-xs font-mono tracking-widest text-gray-500 dark:text-gray-400 bg-black/5 dark:bg-white/5 px-2.5 py-1 rounded-full">
                SERVICE {card.number}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white mb-3 group-hover:text-[var(--accent-text-color)] transition-colors duration-300">
              {card.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {card.description}
            </p>

            {/* Bottom arrow interaction — static now, no x loop */}
            <div className="mt-auto pt-4 flex items-center gap-2 text-sm font-semibold text-[var(--accent-text-color)] group-hover:underline">
              <span>{card.link || "Learn More"}</span>
              <span>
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

export default Services;
