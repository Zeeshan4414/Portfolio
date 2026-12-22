// Phase 3.5 v20 — editorial tech marquee (PREPARATION ONLY).
//
// A quiet, infinite ticker of the existing resume stack along the
// hero's bottom edge: mono tracked uppercase items, accent-dot
// separators, hairline top/bottom borders, edge-fade mask.
// One accent only (the dot reads --accent-mid, so it recolors
// with the accent switcher); text stays neutral for contrast.
//
// Motion: pure CSS keyframes in the component's own <style> tag
// (no dependency, transform-only). The list is rendered twice;
// the track translates -50% so the loop is seamless, and the
// duplicate is aria-hidden so assistive tech reads the stack
// once. Hover pauses the track. Under prefers-reduced-motion
// the animation is removed entirely, the duplicate is hidden,
// and the single list wraps centred — fully static, nothing
// clipped by the overflow mask.


import PropTypes from "prop-types";

// Existing skills only (resume stack; also the About skill lists).
const TECH = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "NestJS",
  "MongoDB",
  "TypeScript",
  "Tailwind CSS",
  "React Native",
  "REST APIs",
];

const MARQUEE_CSS = `
@keyframes tm-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
.tm-track {
  animation: tm-scroll 36s linear infinite;
  will-change: transform;
}
.tm-root:hover .tm-track,
.tm-root:focus-within .tm-track {
  animation-play-state: paused;
}
.tm-viewport {
  -webkit-mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);
  mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);
}
@media (prefers-reduced-motion: reduce) {
  .tm-track {
    animation: none;
    will-change: auto;
    width: auto;
    flex-wrap: wrap;
    justify-content: center;
  }
  .tm-duplicate { display: none; }
  .tm-viewport {
    -webkit-mask-image: none;
    mask-image: none;
  }
}
`;

const TechList = ({ duplicate = false }) => (
  <ul
    aria-hidden={duplicate || undefined}
    aria-label={duplicate ? undefined : "Technologies I work with"}
    className={`flex shrink-0 items-center ${duplicate ? "tm-duplicate" : ""}`}
  >
    {TECH.map((tech) => (
      <li
        key={tech}
        className="flex items-center whitespace-nowrap font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-gray-500 dark:text-gray-400 sm:text-xs"
      >
        {tech}
        <span
          aria-hidden="true"
          className="mx-6 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-mid)] opacity-70 sm:mx-8"
        />
      </li>
    ))}
  </ul>
);

TechList.propTypes = {
  duplicate: PropTypes.bool,
};

const TechMarquee = () => (
  <div className="tm-root w-full border-y border-black/[0.08] py-4 dark:border-white/10">
    <style>{MARQUEE_CSS}</style>
    <div className="tm-viewport overflow-hidden">
      <div className="tm-track flex w-max">
        <TechList />
        <TechList duplicate />
      </div>
    </div>
  </div>
);

export default TechMarquee;
