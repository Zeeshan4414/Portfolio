// Phase 3.5 v6 — signature two-beat heading sequence (user request
// 2026-12-22: "first throw color on wall real like, then heading
// fall on it"). Beat 1: the colour splash is thrown at the wall —
// flies in, splats with a spread squash, droplets burst, settles
// as paint. Beat 2: after a short pause the heading falls from
// above onto the paint, lands with squash + decaying bounces, and
// the splash pulses on impact. Timeline in src/lib/motion.js
// (paintThrow / headingFall / paintDroplet), total ~1.42s.
//
// Kept from v4/v5: explicit stacking (wrapper isolate, splash z-0,
// heading z-10 — background can never hide behind section
// backgrounds), scroll-margin clearance in index.css, h2, accent
// gradient via `.head h2`, API <Head name width /> unchanged.
// Mobile (<640px): smaller throw/drop via matchMedia.
// Reduced motion: static, fully visible, no droplets.

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import theme from "../../assets/Them.png";
import {
  paintThrow,
  paintThrowSmall,
  headingFall,
  headingFallSmall,
  paintDroplet,
} from "../../lib/motion";

// Droplet colours sampled from the splash palette.
const DROPLET_COLORS = [
  "#f97316", "#6366f1", "#10b981", "#f43f5e",
  "#3b82f6", "#f59e0b", "#8b5cf6", "#ec4899",
];
const DROPLET_SIZES = [10, 7, 12, 8, 11, 7, 9, 8];

const Head = ({ name, width }) => {
  const reduceMotion = useReducedMotion();
  const [smallScreen, setSmallScreen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setSmallScreen(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const splash = (
    <img
      src={theme}
      alt=""
      aria-hidden="true"
      className={`filter contrast-50 w-[12rem] ${width} h-28 md:h-40 select-none pointer-events-none`}
    />
  );
  const title = (
    <h2 className="relative z-10 md:text-[4rem] text-[2.7rem] font-semibold bg-gradient-to-r from-blue-400 to-orange-500 text-transparent bg-clip-text font-[kalam]">
      {name}
    </h2>
  );

  if (reduceMotion) {
    return (
      <div className="head relative isolate w-full flex items-center justify-center">
        <div className="absolute bottom-[-1.1rem] md:bottom-[-1.3rem] left-1/2 -translate-x-1/2 z-0">
          {splash}
        </div>
        {title}
      </div>
    );
  }

  return (
    <div className="head relative isolate w-full overflow-x-clip">
      <motion.div
        className="relative flex items-center justify-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px 40px 0px" }}
      >
        {/* Beat 1 — colour thrown on the wall. Centred by the flex
            wrapper (not -translate-x-1/2, which framer-motion's
            transform would override). */}
        <div className="absolute bottom-[-1.1rem] md:bottom-[-1.3rem] inset-x-0 z-0 flex justify-center pointer-events-none">
          <motion.div
            className="origin-center will-change-transform"
            variants={smallScreen ? paintThrowSmall : paintThrow}
          >
            {splash}
          </motion.div>
        </div>

        {/* Droplet burst at paint impact (~0.34s). */}
        <div className="absolute inset-0 z-[5] flex items-center justify-center pointer-events-none" aria-hidden="true">
          {DROPLET_COLORS.map((color, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={paintDroplet}
              className="absolute rounded-full"
              style={{
                width: DROPLET_SIZES[i],
                height: DROPLET_SIZES[i],
                backgroundColor: color,
              }}
            />
          ))}
        </div>

        {/* Beat 2 — heading falls onto the paint. */}
        <motion.h2
          variants={smallScreen ? headingFallSmall : headingFall}
          className="relative z-10 origin-bottom will-change-transform md:text-[4rem] text-[2.7rem] font-semibold bg-gradient-to-r from-blue-400 to-orange-500 text-transparent bg-clip-text font-[kalam]"
        >
          {name}
        </motion.h2>
      </motion.div>
    </div>
  );
};

export default Head;
