// Phase 3.5 v10 — REAL paint splash asset, front throw, heading fall.
// User rejected the v9 patchwork SVG: "Still not good i want real
// type as in old image". v10 uses a NEW self-generated realistic
// multicolour paint splash (src/assets/paint-splash.webp, 1000x768,
// transparent, droplets + drips baked in). The old Them.png is NOT
// used. Sequence unchanged in spirit, retuned for the real asset:
//   Beat 1 — paint thrown FROM THE FRONT: starts large/close/blurred
//     in the centre (viewer side), shrinks away to the wall, hits
//     with a spread squash, recoils and settles as paint.
//   Pause — beats read separately.
//   Beat 2 — heading falls onto the paint, squash + bounces,
//     splash pulses at impact, all settled ~1.75s desktop.
// The wrapper reserves the full splash height (aspect 1000/768), so
// drips stay inside the heading area and never overlap cards below.
// Heading fully hidden pre-trigger (opacity 0 + clipped fall box).

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  paintThrow,
  paintThrowSmall,
  headingFall,
  headingFallSmall,
} from "../../lib/motion";
import paintSplash from "../../assets/paint-splash.webp";

// Settled splash: 520px wide desktop (520 x 768/1000 = ~399px
// tall), min(92vw, 320px) mobile (<= ~246px tall). Heading sits
// centred over the paint with paint margin all round.
const SPLASH_BOX =
  "relative w-[min(92vw,320px)] md:w-[520px] max-w-full aspect-[1000/768]";

const SplashImage = () => (
  <img
    src={paintSplash}
    alt=""
    aria-hidden="true"
    draggable="false"
    width={1000}
    height={453}
    decoding="async"
    className="w-full h-full object-contain select-none pointer-events-none"
  />
);

// `width` prop kept for API compatibility; v10 sizes the splash
// internally so every heading frames consistently.
const Head = ({ name }) => {
  const reduceMotion = useReducedMotion();
  const [smallScreen, setSmallScreen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setSmallScreen(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (reduceMotion) {
    return (
      <div className="head relative isolate w-full overflow-x-clip flex justify-center">
        <div className={SPLASH_BOX}>
          <div className="absolute inset-0 z-0 pointer-events-none">
            <SplashImage />
          </div>
          <div className="absolute inset-0 z-10 flex items-center justify-center px-6">
            <h2 className="md:text-[4rem] text-[2.7rem] font-semibold font-[kalam] text-center">
              {name}
            </h2>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="head relative isolate w-full overflow-x-clip flex justify-center">
      <motion.div
        className={SPLASH_BOX}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      >
        {/* Beat 1 — real paint thrown FROM THE FRONT, at the wall.
            Droplets/drips are baked into the asset, so no extra
            burst layer (v9 droplets removed on purpose). */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <motion.div
            className="w-full h-full origin-center will-change-transform"
            variants={smallScreen ? paintThrowSmall : paintThrow}
            initial="hidden"
          >
            <SplashImage />
          </motion.div>
        </div>

        {/* Beat 2 — heading falls onto the paint. Clipped wrapper +
            explicit hidden initial: no ghost peek before the fall,
            fall start never reaches under the navbar. */}
        <div className="absolute inset-0 z-10 overflow-hidden flex items-center justify-center px-6">
          <motion.h2
            variants={smallScreen ? headingFallSmall : headingFall}
            initial="hidden"
            className="origin-bottom will-change-transform md:text-[4rem] text-[2.7rem] font-semibold font-[kalam] text-center"
          >
            {name}
          </motion.h2>
        </div>
      </motion.div>
    </div>
  );
};

export default Head;
