// Phase 3.5 v4 — section heading with a real "throw-in" animation
// (PREPARATION ONLY, nothing pushed). User feedback 2026-12-21: the
// coloured background behind the heading was hiding on scroll, and
// they asked for a real throw animation — tossed in with an arc,
// landing with a bounce/settle, background staying visible.
//
// Root cause of the hiding background: the theme image used
// `z-[-1]` while the .head parent created no stacking context (no
// z-index/isolation), so the image escaped behind ancestor section
// backgrounds and got painted over / clipped on scroll. Fix:
// explicit stacking — wrapper `relative isolate`, background image
// `absolute z-0`, heading text `relative z-10`. The background now
// always renders above the section background and below the text,
// and travels with the heading as one thrown object.
//
// Throw: heading + background are one motion unit. It is tossed in
// from the left on a gravity arc (rises, peaks, falls), rotates in
// flight, lands with a squash (scaleY 0.86 / scaleX 1.06), bounces
// twice with decreasing height, and settles fully visible. Fires
// once when scrolled into view. Trajectory numbers live in
// src/lib/motion.js (throwIn / throwInSmall).
// - Mobile (<640px): smaller throw distance/rotation via matchMedia
//   so nothing leaves the viewport; wrapper is overflow-x-clip as a
//   guard (clip on x only, background can still extend below).
// - Reduced motion: static heading, fully visible, no throw.
// - API unchanged: <Head name="About Me" width="md:w-[320px]" />.
//   Still an <h2>; gradient text kept, and index.css `.head h2`
//   still recolours the gradient with the accent switcher.

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import theme from "../../assets/Them.png";
import { throwIn, throwInSmall } from "../../lib/motion";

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

  const heading = (
    <>
      {/* Coloured background — behind the text (z-0) but above the
          section background; never negative z-index again. Centred
          with left-1/2 + translate: safe here because this img is
          not itself motion-animated (the wrapper is). */}
      <img
        src={theme}
        alt=""
        aria-hidden="true"
        className={`absolute bottom-[-1.1rem] md:bottom-[-1.3rem] left-1/2 -translate-x-1/2 z-0 filter contrast-50 w-[12rem] ${width} h-28 md:h-40 select-none pointer-events-none`}
      />
      <h2 className="relative z-10 md:text-[4rem] text-[2.7rem] font-semibold bg-gradient-to-r from-blue-400 to-orange-500 text-transparent bg-clip-text font-[kalam]">
        {name}
      </h2>
    </>
  );

  if (reduceMotion) {
    return (
      <div className="head relative isolate w-full flex items-center justify-center">
        {heading}
      </div>
    );
  }

  return (
    <div className="head relative isolate w-full overflow-x-clip">
      <motion.div
        className="relative flex items-center justify-center origin-bottom"
        variants={smallScreen ? throwInSmall : throwIn}
        initial="hidden"
        whileInView="visible"
        // Positive bottom rootMargin: the throw starts just before
        // the heading scrolls into view, so the landing is seen.
        viewport={{ once: true, margin: "0px 0px 80px 0px" }}
      >
        {heading}
      </motion.div>
    </div>
  );
};

export default Head;
