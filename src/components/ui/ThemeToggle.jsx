// Phase 3.5 v19 — rebuilt theme toggle.
// Why the icon was not showing properly: Theme.css sized the
// sun/moon at font-size 26px, absolutely positioned inside a
// 60x25px pill (40x19px on mobile), with the active icon scaled
// 1.2 and pushed to left:36px — the glyph was taller than the
// pill, and the v15 overflow:hidden containment then clipped it.
// Rebuilt self-contained: 56x32px glass pill (44px touch target
// via padding), sliding knob with the active icon INSIDE it
// (sun in light, moon in dark), faint opposite icon on the
// track. No absolute glyphs, nothing to clip. Theme logic and
// persistence are unchanged — same theme/toggleTheme props.
import { FaSun, FaMoon } from "react-icons/fa";
import PropTypes from "prop-types";

const Theme = ({ theme, toggleTheme }) => {
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="group relative inline-flex h-11 w-[4.25rem] shrink-0 items-center justify-center rounded-full outline-none transition focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2"
    >
      <span className="relative flex h-8 w-14 items-center justify-between rounded-full border border-[var(--border-hairline)] bg-[var(--surface-glass)] px-[7px] shadow-[var(--shadow-xs)] backdrop-blur-md transition-colors duration-300">
        <FaSun
          aria-hidden="true"
          className={`h-3.5 w-3.5 transition-opacity duration-300 ${
            dark ? "text-[var(--text-muted)] opacity-50" : "opacity-0"
          }`}
        />
        <FaMoon
          aria-hidden="true"
          className={`h-3.5 w-3.5 transition-opacity duration-300 ${
            dark ? "opacity-0" : "text-[var(--text-muted)] opacity-50"
          }`}
        />
        <span
          aria-hidden="true"
          className={`absolute left-[3px] top-1/2 grid h-[26px] w-[26px] -translate-y-1/2 place-items-center rounded-full bg-[var(--accent-strong)] text-white shadow-[0_4px_12px_-2px_var(--accent-soft)] transition-transform duration-300 ease-out ${
            dark ? "translate-x-6" : "translate-x-0"
          }`}
        >
          {dark ? (
            <FaMoon className="h-3.5 w-3.5" />
          ) : (
            <FaSun className="h-3.5 w-3.5" />
          )}
        </span>
      </span>
    </button>
  );
};

Theme.propTypes = {
  theme: PropTypes.oneOf(["light", "dark"]).isRequired,
  toggleTheme: PropTypes.func.isRequired,
};

export default Theme;
