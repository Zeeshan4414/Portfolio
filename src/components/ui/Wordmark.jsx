// Phase 3.5 v17 — premium CSS wordmark (PREPARATION ONLY).
//
// Replaces the Logo.png <img> in navbar + footer. QA v16: the
// raster logo rendered tiny/mushy at every size tried (asset has
// baked-in transparent padding, so height classes never made the
// glyph legible, and dark:invert muddied it further). A type
// wordmark is the premium answer here: crisp at any size, follows
// the accent switcher, no asset weight, no invert hacks.
//   - "Z" monogram in an accent rounded square (accent-strong
//     fill, white glyph — same pairing as the primary CTA);
//   - "Zeeshan" bold tight tracking + "Ahmad" muted medium.
// Not a link (the img it replaces was not a link either — links
// unchanged). role="img" + aria-label gives screen readers the
// same name the img alt gave; the visual spans are aria-hidden.

import React from "react";

const Wordmark = ({ size = "md", tone = "auto" }) => {
  const large = size === "lg";
  return (
    <span
      role="img"
      aria-label="Zeeshan Ahmad"
      className="inline-flex shrink-0 select-none items-center gap-2.5"
    >
      <span
        aria-hidden="true"
        className={`grid place-items-center rounded-[10px] bg-[var(--accent-strong)] font-black leading-none text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16),0_6px_16px_-6px_var(--accent-soft)] transition-colors duration-500 ${
          large ? "h-11 w-11 text-[1.35rem]" : "h-9 w-9 text-lg"
        }`}
      >
        Z
      </span>
      <span
        aria-hidden="true"
        className={`leading-none tracking-[-0.02em] ${
          tone === "dark" ? "text-white" : "text-gray-900 dark:text-white"
        } ${large ? "text-[1.375rem]" : "text-[1.0625rem]"}`}
      >
        <span className="font-bold">Zeeshan</span>{" "}
        <span className="font-medium opacity-55">Ahmad</span>
      </span>
    </span>
  );
};

export default Wordmark;
