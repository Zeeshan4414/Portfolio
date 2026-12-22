// Phase 3.5 v9 — clean multicolour splat, front throw, heading fall.
// User wants previous-image colours, thrown FROM THE FRONT, heading
// falls onto the paint, outstanding wow. v8 QA: throw sold, but the
// settled splash was muddy — translucent layers blended into brown/
// olive zones, flattened spiky puddle ~800px wide, drips overlapped
// content below, pale ghost heading peeked pre-trigger.
//
// v9 art fix: ONE organic splat silhouette (rounded lobes, viewBox
// 560x300) used as a clip; inside it, OPAQUE colour regions sit side
// by side like mixed paint thrown together — no translucent overlap,
// no mud. Satellites single-colour opaque. Drips short and contained
// inside the splash bounds. Settled size 560px desktop / <=330px
// mobile (was ~800px wide flat). Heading is fully hidden (opacity 0,
// explicit initial, clipped fall wrapper) until its fall beat.
// Self-made inline SVG, no old image file, multicolour --paint-*.

import React, { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  paintThrow,
  paintThrowSmall,
  headingFall,
  headingFallSmall,
  paintDroplet,
  paintDrip,
} from "../../lib/motion";

// Organic rounded-lobe silhouette; also the clip for colour regions.
const SPLAT_SILHOUETTE = "M519.6,150.0 C518.8,158.8 515.0,167.6 511.1,176.1 C507.2,184.6 504.5,193.8 496.3,201.2 C488.0,208.5 474.0,214.7 461.6,220.1 C449.2,225.6 434.0,228.7 422.0,233.8 C409.9,238.9 401.7,246.0 389.5,250.8 C377.3,255.6 363.6,261.6 348.9,262.7 C334.2,263.8 316.1,259.4 301.2,257.4 C286.4,255.5 274.6,250.9 260.0,251.0 C245.5,251.1 230.8,256.3 213.9,258.2 C196.9,260.0 175.1,263.6 158.3,262.0 C141.6,260.4 125.9,254.4 113.3,248.4 C100.6,242.5 90.7,234.2 82.3,226.4 C73.8,218.5 64.9,210.2 62.7,201.4 C60.5,192.7 64.8,182.4 69.2,173.8 C73.6,165.2 86.2,157.6 89.1,150.0 C92.0,142.4 88.8,136.2 86.7,128.2 C84.6,120.1 74.7,110.0 76.4,101.8 C78.1,93.7 86.9,85.4 96.9,79.3 C106.8,73.2 124.2,70.3 136.2,65.1 C148.3,59.9 157.5,53.9 169.2,48.0 C180.8,42.0 191.9,33.5 206.2,29.3 C220.5,25.1 238.5,23.5 254.9,22.9 C271.3,22.3 288.4,24.1 304.6,25.6 C320.8,27.1 338.3,27.6 352.3,31.7 C366.4,35.7 379.9,42.5 388.7,49.9 C397.5,57.3 398.6,69.0 405.3,76.0 C412.0,83.1 417.0,87.9 429.2,92.4 C441.3,96.9 463.6,98.0 478.1,103.1 C492.6,108.3 509.3,115.5 516.2,123.3 C523.1,131.1 520.5,141.2 519.6,150.0 Z";

// Opaque colour regions clipped to the silhouette, painted in order.
// Each region fully covers what is beneath it (opacity 1), so colours
// meet at clean boundaries instead of blending into mud.
const PAINT_REGIONS = [
  { d: "M562.5,150.0 C558.4,164.8 542.2,179.3 530.6,192.5 C519.0,205.6 507.2,217.7 492.8,228.9 C478.3,240.0 464.3,253.1 444.1,259.3 C423.9,265.4 393.7,262.3 371.7,265.9 C349.8,269.4 334.9,271.5 312.5,280.6 C290.2,289.6 265.1,314.0 237.6,320.1 C210.2,326.1 170.2,325.7 147.9,316.9 C125.6,308.1 115.3,282.7 104.0,267.2 C92.7,251.7 88.1,237.3 80.1,224.1 C72.2,210.9 62.5,200.3 56.2,187.9 C49.9,175.6 46.6,163.3 42.5,150.0 C38.4,136.7 29.5,121.8 31.7,107.9 C33.8,94.0 43.3,79.3 55.3,66.7 C67.3,54.1 86.8,44.8 103.6,32.5 C120.3,20.3 133.2,1.2 155.7,-7.0 C178.2,-15.1 212.6,-21.4 238.5,-16.4 C264.5,-11.3 290.7,13.1 311.6,23.1 C332.5,33.2 341.7,41.1 363.9,44.0 C386.0,46.9 418.9,37.5 444.5,40.5 C470.1,43.5 499.1,51.4 517.6,61.9 C536.0,72.4 547.7,88.7 555.2,103.4 C562.6,118.1 566.6,135.2 562.5,150.0 Z", c: 7 }, // violet base
  { d: "M307.4,102.0 C313.7,111.4 308.6,124.9 301.8,134.1 C295.0,143.3 278.0,150.2 266.7,157.0 C255.4,163.9 245.7,170.6 234.0,175.3 C222.3,180.1 209.0,183.1 196.5,185.6 C184.0,188.2 171.5,189.5 158.9,190.8 C146.2,192.1 133.2,194.1 120.6,193.3 C108.0,192.5 96.8,188.0 83.4,185.8 C70.0,183.5 55.7,183.0 40.1,179.9 C24.6,176.8 -0.6,174.9 -9.7,167.0 C-18.9,159.2 -19.2,143.5 -14.7,132.7 C-10.2,121.9 11.0,111.0 17.4,102.0 C23.7,93.0 22.7,87.4 23.6,78.9 C24.4,70.4 19.3,59.7 22.7,51.1 C26.2,42.5 35.2,34.5 44.1,27.2 C53.0,19.9 63.8,12.4 76.0,7.3 C88.3,2.3 103.3,-1.9 117.6,-3.2 C131.9,-4.6 147.5,-2.5 161.8,-0.7 C176.2,1.1 192.5,2.1 203.9,7.5 C215.2,12.9 225.0,22.8 230.1,31.8 C235.1,40.7 228.6,53.5 234.2,61.1 C239.8,68.7 251.4,70.7 263.6,77.5 C275.8,84.3 301.0,92.6 307.4,102.0 Z", c: 2 }, // teal
  { d: "M453.5,72.0 C452.1,80.7 454.5,89.8 449.6,97.4 C444.6,105.1 435.1,113.2 423.6,117.8 C412.0,122.4 391.5,120.9 380.4,125.1 C369.4,129.3 366.3,135.2 357.3,143.1 C348.4,151.0 340.1,167.3 326.7,172.7 C313.2,178.0 291.7,178.2 276.7,175.4 C261.7,172.6 248.1,162.5 236.7,155.9 C225.3,149.2 216.1,142.4 208.2,135.5 C200.3,128.6 195.7,121.3 189.3,114.5 C182.9,107.7 176.0,101.8 170.1,94.7 C164.1,87.6 154.9,79.8 153.5,72.0 C152.1,64.2 158.8,56.1 161.7,47.8 C164.7,39.6 167.5,32.0 171.2,22.7 C174.9,13.4 173.7,-1.3 184.0,-7.9 C194.2,-14.5 216.1,-18.1 232.7,-17.0 C249.4,-15.9 269.5,-4.6 284.0,-1.6 C298.4,1.5 306.5,1.6 319.4,1.2 C332.3,0.7 347.1,-4.5 361.3,-4.2 C375.6,-4.0 391.3,-1.4 404.7,2.5 C418.0,6.4 432.8,12.2 441.7,19.3 C450.5,26.4 455.9,36.4 457.9,45.1 C459.9,53.9 454.9,63.3 453.5,72.0 Z", c: 1 }, // magenta
  { d: "M563.1,142.0 C556.4,150.5 548.8,154.7 547.5,163.0 C546.2,171.3 555.7,181.9 555.3,191.8 C554.8,201.6 551.8,214.0 544.7,222.3 C537.6,230.5 524.7,237.6 512.6,241.5 C500.4,245.4 484.9,246.9 471.8,245.5 C458.8,244.1 446.1,236.8 434.5,233.1 C423.0,229.4 413.4,226.5 402.6,223.1 C391.9,219.7 378.0,218.6 370.2,212.8 C362.4,207.0 360.4,196.2 355.7,188.4 C351.0,180.7 350.1,174.0 342.0,166.2 C333.9,158.5 313.8,151.5 307.1,142.0 C300.4,132.5 296.3,117.9 301.8,108.9 C307.3,99.9 327.4,93.3 339.9,88.0 C352.5,82.7 366.0,80.7 377.1,77.2 C388.1,73.6 396.5,70.4 406.2,66.8 C415.9,63.2 424.6,59.4 435.4,55.5 C446.2,51.5 458.7,44.2 471.0,43.1 C483.2,41.9 497.8,44.3 509.0,48.4 C520.1,52.5 527.5,61.7 537.8,67.7 C548.2,73.7 562.7,77.2 571.0,84.6 C579.3,92.0 589.0,102.6 587.7,112.1 C586.3,121.7 569.8,133.5 563.1,142.0 Z", c: 5 }, // orange
  { d: "M366.9,222.0 C365.2,230.9 360.2,240.0 353.4,247.8 C346.6,255.6 336.6,262.8 326.3,268.6 C316.0,274.5 303.0,278.5 291.5,283.1 C280.1,287.6 270.0,293.3 257.7,295.9 C245.3,298.5 230.7,298.4 217.5,298.8 C204.3,299.2 193.6,296.6 178.6,298.3 C163.6,300.1 145.0,308.5 127.5,309.3 C110.1,310.1 84.6,309.4 74.1,302.9 C63.6,296.4 65.0,280.5 64.7,270.5 C64.3,260.5 72.1,251.0 71.8,243.0 C71.5,234.9 64.6,229.3 62.9,222.0 C61.2,214.7 60.4,207.1 61.7,199.4 C63.0,191.6 65.4,183.4 70.6,175.7 C75.7,167.9 82.3,159.1 92.4,153.1 C102.6,147.0 117.7,143.5 131.4,139.5 C145.0,135.4 159.2,130.4 174.2,128.5 C189.3,126.6 208.6,124.0 221.9,128.1 C235.1,132.1 245.3,145.4 253.8,152.8 C262.4,160.3 262.1,168.8 273.2,172.9 C284.3,177.0 305.3,173.9 320.4,177.5 C335.4,181.1 355.8,187.1 363.5,194.5 C371.3,201.9 368.6,213.1 366.9,222.0 Z", c: 4 }, // green
  { d: "M553.4,226.0 C551.3,233.6 538.5,242.1 528.2,247.7 C517.9,253.4 499.0,254.3 491.7,260.0 C484.5,265.8 488.8,273.9 484.7,282.4 C480.6,290.9 477.4,304.7 467.1,310.9 C456.9,317.1 438.1,319.3 423.3,319.7 C408.5,320.1 391.7,316.8 378.3,313.3 C364.8,309.8 352.7,304.1 342.5,298.8 C332.2,293.4 326.0,286.6 316.8,281.4 C307.7,276.3 295.6,273.2 287.6,267.7 C279.5,262.2 271.5,255.3 268.5,248.3 C265.5,241.3 271.6,233.8 269.4,226.0 C267.3,218.2 258.4,210.6 255.7,201.5 C252.9,192.4 245.6,178.5 252.8,171.4 C260.0,164.2 282.6,160.1 298.7,158.5 C314.7,156.9 335.1,161.9 349.2,161.7 C363.2,161.5 371.3,159.1 382.9,157.4 C394.5,155.6 405.8,152.3 418.7,151.0 C431.6,149.7 446.4,148.5 460.4,149.6 C474.5,150.7 491.8,152.6 502.8,157.5 C513.8,162.4 520.1,171.6 526.5,179.1 C532.9,186.5 536.5,194.3 541.0,202.1 C545.5,209.9 555.6,218.4 553.4,226.0 Z", c: 6 }, // blue
  { d: "M342.4,150.0 C344.6,155.0 349.2,160.5 350.4,166.5 C351.5,172.4 351.9,179.6 349.3,185.6 C346.7,191.5 341.7,198.6 334.7,202.1 C327.7,205.6 316.0,205.9 307.2,206.8 C298.3,207.6 290.0,206.6 281.8,207.1 C273.5,207.7 265.1,211.1 257.6,210.1 C250.1,209.0 242.3,204.6 236.8,200.7 C231.2,196.8 230.5,190.0 224.3,186.8 C218.1,183.6 208.3,184.4 199.5,181.6 C190.8,178.8 176.8,175.3 172.0,170.1 C167.1,164.8 168.2,156.2 170.4,150.0 C172.6,143.8 179.7,137.5 185.4,132.7 C191.1,127.8 198.5,124.2 204.6,120.7 C210.7,117.1 216.9,115.3 222.1,111.4 C227.3,107.6 229.8,101.5 235.7,97.6 C241.6,93.8 249.6,89.4 257.3,88.4 C265.0,87.3 273.6,90.8 282.1,91.3 C290.6,91.8 299.1,90.8 308.2,91.6 C317.4,92.4 331.0,91.9 337.0,96.1 C342.9,100.3 344.2,110.0 344.2,116.7 C344.2,123.4 337.3,130.7 337.0,136.3 C336.7,141.8 340.2,145.0 342.4,150.0 Z", c: 3 }, // cyan centre
  { d: "M169.1,196.0 C168.0,200.5 165.0,204.7 163.0,208.8 C160.9,212.9 160.1,217.7 156.7,220.8 C153.3,224.0 147.4,226.1 142.5,227.6 C137.6,229.1 131.8,227.5 127.5,229.8 C123.1,232.1 121.1,237.7 116.2,241.3 C111.3,244.9 103.9,251.2 97.9,251.6 C92.0,252.0 85.0,247.4 80.5,243.8 C76.0,240.2 73.7,234.2 70.9,230.0 C68.0,225.8 65.5,222.5 63.4,218.7 C61.3,215.0 60.1,211.3 58.4,207.6 C56.7,203.8 54.2,200.1 53.1,196.0 C52.0,191.9 50.7,187.0 51.7,182.9 C52.7,178.7 56.7,175.2 59.1,171.1 C61.6,166.9 63.2,162.2 66.5,158.0 C69.9,153.9 73.7,147.4 79.3,146.1 C84.8,144.8 93.8,147.8 99.7,150.2 C105.6,152.6 109.6,158.9 114.4,160.5 C119.3,162.1 123.3,160.1 128.7,160.1 C134.1,160.1 141.4,159.0 146.8,160.5 C152.2,161.9 157.1,165.5 161.0,169.0 C164.8,172.5 168.3,177.1 169.7,181.6 C171.1,186.1 170.2,191.5 169.1,196.0 Z", c: 7 }, // violet patch
];

// Satellite spots, single-colour, inside the splash bounds.
const SATELLITES = [
  [36, 66, 11, 1], [80, 30, 7, 5], [490, 44, 9, 2], [524, 150, 8, 6],
  [32, 212, 8, 3], [108, 272, 7, 7], [456, 268, 8, 4], [302, 18, 6, 5],
];

// Short drips contained within the splash (end y <= 274 of 300),
// never reaching content below the heading.
const DRIPS = [
  { x: 172, w: 11, len: 26, delay: 0, c: 2 },
  { x: 288, w: 10, len: 20, delay: 0.14, c: 1 },
  { x: 402, w: 11, len: 24, delay: 0.07, c: 5 },
];

const DROPLET_SIZES = [13, 9, 16, 10, 15, 9, 12, 10];
const DROPLET_COLORS = [1, 2, 4, 5, 3, 6, 7, 1];

const PaintSplash = ({ animateDrips }) => {
  const clipId = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg
      viewBox="0 0 560 300"
      aria-hidden="true"
      focusable="false"
      className="w-[min(88vw,330px)] md:w-[560px] h-auto select-none pointer-events-none overflow-visible"
    >
      <defs>
        <clipPath id={clipId}>
          <path d={SPLAT_SILHOUETTE} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {PAINT_REGIONS.map((r, i) => (
          <path key={i} d={r.d} style={{ fill: `var(--paint-${r.c})` }} />
        ))}
      </g>
      {SATELLITES.map(([cx, cy, r, c], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} style={{ fill: `var(--paint-${c})` }} />
      ))}
      {DRIPS.map((d, i) => {
        const dripPath = `M${d.x - d.w / 2},248 h${d.w} v${d.len} a${d.w / 2},${d.w / 2} 0 0 1 -${d.w},0 Z`;
        return animateDrips ? (
          <motion.path
            key={i}
            d={dripPath}
            custom={d.delay}
            variants={paintDrip}
            initial="hidden"
            style={{ fill: `var(--paint-${d.c})`, transformBox: "fill-box", transformOrigin: "50% 0%" }}
          />
        ) : (
          <path key={i} d={dripPath} style={{ fill: `var(--paint-${d.c})` }} />
        );
      })}
    </svg>
  );
};

// `width` prop kept for API compatibility; v9 sizes the splash
// internally (560px desktop) so every heading frames consistently.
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
      <div className="head relative isolate w-full flex items-center justify-center">
        <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
          <PaintSplash animateDrips={false} />
        </div>
        <h2 className="relative z-10 md:text-[4rem] text-[2.7rem] font-semibold font-[kalam]">
          {name}
        </h2>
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
            initial="hidden"
          >
            <PaintSplash animateDrips />
          </motion.div>
        </div>

        {/* Droplet burst along the wall at impact, inside bounds. */}
        <div className="absolute inset-0 z-[5] flex items-center justify-center pointer-events-none" aria-hidden="true">
          {DROPLET_SIZES.map((size, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={paintDroplet}
              initial="hidden"
              className="absolute rounded-full"
              style={{ width: size, height: size, backgroundColor: `var(--paint-${DROPLET_COLORS[i]})` }}
            />
          ))}
        </div>

        {/* Beat 2 — heading falls onto the paint. Clipped wrapper +
            explicit hidden initial: no ghost peek before the fall,
            fall start never reaches under the navbar. */}
        <div className="relative z-10 overflow-hidden px-6 py-10 -my-10">
          <motion.h2
            variants={smallScreen ? headingFallSmall : headingFall}
            initial="hidden"
            className="origin-bottom will-change-transform md:text-[4rem] text-[2.7rem] font-semibold font-[kalam]"
          >
            {name}
          </motion.h2>
        </div>
      </motion.div>
    </div>
  );
};

export default Head;
