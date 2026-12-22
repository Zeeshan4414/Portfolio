// Phase 3.5 v8 — REAL front-thrown MULTICOLOUR paint splash (user feedback
// 2026-12-22: "if anyone throw color its from front side... please
// self make if needed not used old color image").
//
// What changed from v6: the splash no longer flies in from the
// side/back and no longer uses the old Them.png image. The paint
// is thrown FROM THE FRONT — from the viewer's side toward the
// wall: it starts large and blurred (close to camera), shrinks
// in perspective as it travels away, hits the wall, splats and
// spreads outward, droplets burst along the wall, drips run
// down and stop. Then the heading falls onto the paint.
//
// The splash is self-made inline SVG (organic blob layers +
// satellite droplets + drips) in the MULTICOLOUR palette of the
// previous splash image (magenta/teal/cyan/green/orange/blue/
// violet mixed paint, --paint-* in index.css) — user correction
// 2026-12-22: self-made shape, colours matching the previous
// image, NOT single-accent. Accent switch tints heading/buttons
// elsewhere; the paint stays multicolour. No image asset.
// v8: splash settled ~1.35x larger (md scale) / 20rem mobile,
// centred on the heading; heading is solid near-black (light) /
// white (dark) via .head h2 in index.css for contrast on paint.
//
// Kept: stacking (isolate, splash z-0, heading z-10), scroll-
// margin clearance, h2, solid contrast heading, API
// <Head name width /> unchanged. Mobile: smaller front scale.
// Reduced motion: static splash + heading, fully visible.

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  paintThrow,
  paintThrowSmall,
  headingFall,
  headingFallSmall,
  paintDroplet,
  paintDrip,
} from "../../lib/motion";

// Self-made paint splat: layered organic blobs, one paint colour
// each, mixed like the previous multicolour splash image.
const SPLAT_MAIN =
  "M410.5,100.0 C417.9,109.3 471.5,123.4 467.8,130.9 C464.1,138.4 407.4,139.3 388.5,145.1 C369.6,150.9 370.0,161.4 354.5,165.8 C338.9,170.2 314.5,164.6 295.4,171.3 C276.3,177.9 255.7,209.3 240.0,205.8 C224.3,202.2 216.8,158.5 201.2,149.8 C185.7,141.1 166.6,153.9 146.8,153.6 C127.0,153.2 103.7,151.8 82.4,147.8 C61.1,143.9 24.5,138.0 18.9,130.0 C13.2,122.0 32.5,107.8 48.4,100.0 C64.4,92.2 104.1,89.5 114.6,83.0 C125.1,76.5 104.5,66.2 111.5,61.0 C118.5,55.8 146.7,60.4 156.6,52.0 C166.4,43.7 156.7,14.4 170.6,10.8 C184.5,7.2 222.0,23.7 240.0,30.3 C258.0,37.0 258.8,50.3 278.4,50.6 C298.0,51.0 344.3,30.2 357.4,32.5 C370.5,34.8 345.9,57.4 356.9,64.5 C367.8,71.6 414.4,69.2 423.3,75.1 C432.2,81.0 403.1,90.7 410.5,100.0 Z";
const SPLAT_INNER =
  "M348.2,98.0 C350.2,104.1 383.3,113.2 377.6,117.0 C371.8,120.9 324.2,116.6 314.0,120.9 C303.7,125.1 323.9,140.6 315.9,142.5 C307.9,144.4 278.8,128.9 266.1,132.3 C253.5,135.6 251.1,159.3 240.0,162.5 C228.9,165.6 208.2,156.7 199.6,151.0 C190.9,145.3 196.5,132.6 188.0,128.5 C179.5,124.4 164.9,127.9 148.6,126.3 C132.3,124.7 89.6,123.4 90.4,118.7 C91.3,114.0 145.2,103.7 153.6,98.0 C162.1,92.3 143.1,89.4 141.2,84.3 C139.3,79.3 136.4,71.7 142.3,67.8 C148.3,63.9 168.8,66.9 176.7,60.9 C184.6,54.9 179.1,32.4 189.7,32.0 C200.2,31.7 226.6,54.2 240.0,58.6 C253.4,63.1 257.0,59.8 269.8,58.9 C282.7,57.9 307.1,50.9 317.0,52.8 C326.9,54.8 321.3,65.7 329.4,70.3 C337.5,75.0 362.5,76.0 365.7,80.6 C368.8,85.2 346.3,91.9 348.2,98.0 Z";
const SPLAT_HIGHLIGHT =
  "M264.5,84.0 C267.1,87.0 294.2,91.7 294.1,94.1 C294.1,96.5 270.9,96.5 264.0,98.3 C257.1,100.2 258.6,104.5 252.5,105.1 C246.4,105.8 234.3,101.0 227.6,102.2 C220.8,103.3 217.1,112.0 212.0,112.0 C206.9,111.9 201.8,103.8 196.8,101.8 C191.7,99.8 188.0,100.3 181.7,99.8 C175.4,99.3 165.1,99.9 158.9,98.6 C152.7,97.4 145.7,94.8 144.6,92.3 C143.4,89.9 148.8,86.4 152.0,84.0 C155.1,81.6 160.5,80.0 163.3,78.0 C166.1,76.0 166.3,74.0 168.8,72.1 C171.3,70.2 175.8,69.9 178.3,66.4 C180.9,63.0 178.4,52.3 184.0,51.3 C189.6,50.3 205.0,57.7 212.0,60.4 C219.0,63.1 218.8,67.4 226.1,67.5 C233.4,67.6 251.8,60.1 256.1,61.0 C260.4,61.9 248.2,70.5 251.9,73.0 C255.6,75.5 276.0,74.0 278.1,75.9 C280.2,77.7 261.8,81.0 264.5,84.0 Z";

// Satellite paint spots already on the wall around the main splat.
const SATELLITES = [
  [52, 52, 9, 1], [96, 34, 6, 4], [388, 30, 7.5, 5], [438, 118, 8, 2],
  [30, 128, 7, 3], [150, 172, 5.5, 6], [330, 176, 7, 7], [452, 66, 5, 1],
  [210, 22, 5, 3], [300, 186, 5, 4],
];

// Drips: rounded runs that elongate downward after impact.
const DRIPS = [
  { x: 150, w: 11, len: 44, delay: 0, c: 1 },
  { x: 238, w: 9, len: 34, delay: 0.14, c: 2 },
  { x: 326, w: 10, len: 40, delay: 0.07, c: 5 },
  { x: 402, w: 8, len: 30, delay: 0.2, c: 4 },
];

const DROPLET_SIZES = [13, 9, 16, 10, 15, 9, 12, 10];
const DROPLET_COLORS = [1, 2, 4, 5, 3, 6, 7, 1];

const PaintSplash = ({ width, animateDrips }) => (
  <svg
    viewBox="0 0 480 210"
    aria-hidden="true"
    focusable="false"
    className={`w-[20rem] ${width} md:scale-[1.35] h-auto select-none pointer-events-none overflow-visible`}
  >
    {/* Mixed thrown paint: layered offset blobs, one colour each,
        like the previous multicolour splash image. */}
    <path d={SPLAT_MAIN} style={{ fill: "var(--paint-7)" }} opacity="0.92" />
    <path d={SPLAT_MAIN} transform="translate(-26 10) scale(0.88)" style={{ fill: "var(--paint-2)" }} opacity="0.75" />
    <path d={SPLAT_MAIN} transform="translate(30 -6) scale(0.82)" style={{ fill: "var(--paint-5)" }} opacity="0.7" />
    <path d={SPLAT_INNER} style={{ fill: "var(--paint-1)" }} opacity="0.9" />
    <path d={SPLAT_INNER} transform="translate(44 14) scale(0.8)" style={{ fill: "var(--paint-4)" }} opacity="0.65" />
    <path d={SPLAT_INNER} transform="translate(-52 16) scale(0.72)" style={{ fill: "var(--paint-6)" }} opacity="0.65" />
    <path d={SPLAT_HIGHLIGHT} style={{ fill: "var(--paint-3)" }} opacity="0.8" />
    <path d={SPLAT_HIGHLIGHT} transform="translate(90 22) scale(0.7)" fill="#ffffff" opacity="0.28" />
    {SATELLITES.map(([cx, cy, r, c], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} style={{ fill: `var(--paint-${c})` }} opacity="0.9" />
    ))}
    {DRIPS.map((d, i) => {
      const dripPath = `M${d.x - d.w / 2},126 h${d.w} v${d.len} a${d.w / 2},${d.w / 2} 0 0 1 -${d.w},0 Z`;
      return animateDrips ? (
        <motion.path
          key={i}
          d={dripPath}
          custom={d.delay}
          variants={paintDrip}
          style={{ fill: `var(--paint-${d.c})`, transformBox: "fill-box", transformOrigin: "50% 0%" }}
          opacity="0.9"
        />
      ) : (
        <path key={i} d={dripPath} style={{ fill: `var(--paint-${d.c})` }} opacity="0.9" />
      );
    })}
  </svg>
);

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

  const title = (
    <h2 className="relative z-10 md:text-[4rem] text-[2.7rem] font-semibold font-[kalam]">
      {name}
    </h2>
  );

  if (reduceMotion) {
    return (
      <div className="head relative isolate w-full flex items-center justify-center">
        <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
          <PaintSplash width={width} animateDrips={false} />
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
        viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      >
        {/* Beat 1 — paint thrown FROM THE FRONT, at the wall. */}
        <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
          <motion.div
            className="origin-center will-change-transform"
            variants={smallScreen ? paintThrowSmall : paintThrow}
          >
            <PaintSplash width={width} animateDrips />
          </motion.div>
        </div>

        {/* Multicolour droplet burst along the wall at impact (~0.50s). */}
        <div className="absolute inset-0 z-[5] flex items-center justify-center pointer-events-none" aria-hidden="true">
          {DROPLET_SIZES.map((size, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={paintDroplet}
              className="absolute rounded-full"
              style={{ width: size, height: size, backgroundColor: `var(--paint-${DROPLET_COLORS[i]})` }}
            />
          ))}
        </div>

        {/* Beat 2 — heading falls onto the paint. */}
        <motion.h2
          variants={smallScreen ? headingFallSmall : headingFall}
          className="relative z-10 origin-bottom will-change-transform md:text-[4rem] text-[2.7rem] font-semibold font-[kalam]"
        >
          {name}
        </motion.h2>
      </motion.div>
    </div>
  );
};

export default Head;
