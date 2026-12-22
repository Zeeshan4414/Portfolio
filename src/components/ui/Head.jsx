// Phase 3.5 v12 — URGENT visibility fix for the paint heading.
//
// v11 QA (live, both themes/widths): no splash/heading visible
// behind any section, blank heading zones, headings in DOM but
// invisible after waits. Root cause: implicit variant
// propagation — parent motion.div with initial/whileInView
// strings but NO variants of its own, children with variants +
// initial="hidden" (opacity 0) waiting for the parent's label
// through intermediate plain divs and a nested component. If
// that propagation/IO handoff fails, children stay hidden
// forever: no explicit animate, no mount/hash check, no
// timeout. Invisible content with no recovery path.
//
// v12 guarantee (content first, animation second):
//  1. Explicit control: useRef + useInView, phase state
//     ("hidden"|"visible"|"settled"), animate={phase} passed
//     DIRECTLY to both animated children. No propagation.
//  2. Mount/hash rect check: already near viewport -> trigger.
//  3. Rect-poll failsafe (500ms, viewport +240px): covers IO
//     failure while scrolling.
//  4. Hard failsafe: 6s -> "settled" final values, no
//     transition. Worst case throw skipped below fold; heading
//     and paint NEVER left invisible.
//  5. smallScreen initialised synchronously (no variant swap
//     after mount resetting children).
//  6. Paint img eager: one shared 122KB asset, cached; lazy
//     could leave a triggered heading over empty paint.
// v11 proportion/design/timing unchanged.

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  paintThrow,
  paintThrowSmall,
  headingFall,
  headingFallSmall,
} from "../../lib/motion";
import paintSplash from "../../assets/paint-splash.webp";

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
    loading="eager"
    decoding="async"
    className="head-paint w-full h-full object-cover object-center select-none pointer-events-none"
  />
);

const headingClass =
  "origin-bottom md:text-[4rem] text-[2.7rem] leading-none font-semibold font-[kalam] text-center";

// `size` from callers (Contact) intentionally ignored: one
// proportion system driven by `width` + breakpoint height.
const Head = ({ name, width }) => {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef(null);
  const inView = useInView(rootRef, {
    once: true,
    margin: "0px 0px -40px 0px",
    amount: 0.1,
  });
  const [phase, setPhase] = useState("hidden");
  const [smallScreen, setSmallScreen] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 639px)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setSmallScreen(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (inView) setPhase((p) => (p === "hidden" ? "visible" : p));
  }, [inView]);

  useEffect(() => {
    if (phase !== "hidden") return undefined;
    const nearViewport = () => {
      const el = rootRef.current;
      if (!el) return false;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 0;
      return r.bottom > -240 && r.top < vh + 240;
    };
    if (nearViewport()) {
      setPhase("visible");
      return undefined;
    }
    const poll = window.setInterval(() => {
      if (nearViewport()) setPhase("visible");
    }, 500);
    const hard = window.setTimeout(() => setPhase("settled"), 6000);
    return () => {
      window.clearInterval(poll);
      window.clearTimeout(hard);
    };
  }, [phase]);

  const box = splashBox(width);
  const root =
    "head relative isolate w-full overflow-x-clip flex justify-center -my-8 md:-my-10";

  if (reduceMotion) {
    return (
      <div ref={rootRef} className={root}>
        <div className={box}>
          <div className="absolute inset-0 z-0 pointer-events-none">
            <SplashImage />
          </div>
          <div className="absolute inset-0 z-10 flex items-center justify-center px-6">
            <h2 className={headingClass}>{name}</h2>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={rootRef} className={root}>
      <div className={box}>
        <div className="absolute inset-0 z-0 pointer-events-none">
          <motion.div
            className="w-full h-full origin-center"
            variants={smallScreen ? paintThrowSmall : paintThrow}
            initial="hidden"
            animate={phase}
          >
            <SplashImage />
          </motion.div>
        </div>
        <div className="absolute inset-0 z-10 overflow-hidden flex items-center justify-center px-6">
          <motion.h2
            className={headingClass}
            variants={smallScreen ? headingFallSmall : headingFall}
            initial="hidden"
            animate={phase}
          >
            {name}
          </motion.h2>
        </div>
      </div>
    </div>
  );
};

export default Head;
