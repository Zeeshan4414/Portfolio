// Phase 3.5 v11 — senior design refinement of the paint heading.
// v10's splash settled at 520x399px: a poster dominating every
// section ("Its over"). The old display was an accent behind the
// heading (caller width 300-460px, height 112-160px, ~64px
// script). v11 restores that proportion with the real splash:
//   - caller `width` prop respected again (300/320/460px desktop),
//     mobile capped at min(88vw, 300px);
//   - box height 160px mobile / 220px desktop, image object-cover
//     centre-cropped so spikes/droplets read at the sides while
//     the magenta->purple->cyan core sits behind the script;
//   - negative block margins (-32/-40px) reclaim the extra height
//     from section spacing, so effective heading rhythm is
//     ~96px mobile / ~140px desktop — paint supports, heading leads.
// Sequence (1.35s desktop / 1.25s mobile, see motion.js): paint
// thrown FROM THE FRONT, splats, pause, heading falls onto it.
// Heading hidden pre-trigger; reduced motion renders settled.

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  paintThrow,
  paintThrowSmall,
  headingFall,
  headingFallSmall,
} from "../../lib/motion";
import paintSplash from "../../assets/paint-splash.webp";

// Box: width from caller (md), height fixed by breakpoint. The
// asset is 800x614; object-cover centre-crops the tall spikes so
// the settled paint reads as a wide accent, like the old display.
const splashBox = (width) =>
  `relative w-[min(88vw,300px)] ${width || "md:w-[400px]"} max-w-full h-[160px] md:h-[220px]`;

const SplashImage = () => (
  <img
    src={paintSplash}
    alt=""
    aria-hidden="true"
    draggable="false"
    width={800}
    height={614}
    loading="lazy"
    decoding="async"
    className="head-paint w-full h-full object-cover object-center select-none pointer-events-none"
  />
);

const HeadingText = ({ name, variants }) => {
  const className =
    "origin-bottom md:text-[4rem] text-[2.7rem] leading-none font-semibold font-[kalam] text-center";
  if (!variants) return <h2 className={className}>{name}</h2>;
  return (
    <motion.h2 variants={variants} initial="hidden" className={className}>
      {name}
    </motion.h2>
  );
};

// `size` accepted by callers (Contact) is intentionally not a
// prop here: sizing is driven by `width` + breakpoint height so
// all five headings share one proportion system.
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

  const box = splashBox(width);
  // Negative margins: paint borrows section whitespace instead of
  // pushing content down. Anchor scroll-margin in index.css is
  // sized so the splash top still clears the sticky navbar.
  const root =
    "head relative isolate w-full overflow-x-clip flex justify-center -my-8 md:-my-10";

  if (reduceMotion) {
    return (
      <div className={root}>
        <div className={box}>
          <div className="absolute inset-0 z-0 pointer-events-none">
            <SplashImage />
          </div>
          <div className="absolute inset-0 z-10 flex items-center justify-center px-6">
            <HeadingText name={name} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={root}>
      <motion.div
        className={box}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      >
        {/* Beat 1 — paint thrown from the front, at the wall. */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <motion.div
            className="w-full h-full origin-center"
            variants={smallScreen ? paintThrowSmall : paintThrow}
            initial="hidden"
          >
            <SplashImage />
          </motion.div>
        </div>

        {/* Beat 2 — heading falls onto the paint, clipped so the
            fall start never ghosts above the box or under navbar. */}
        <div className="absolute inset-0 z-10 overflow-hidden flex items-center justify-center px-6">
          <HeadingText
            name={name}
            variants={smallScreen ? headingFallSmall : headingFall}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default Head;
