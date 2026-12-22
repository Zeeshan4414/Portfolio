// Phase 3.5 v15 Part A — theme toggle (PREPARATION ONLY).
// Pill/knob styling stays in Theme.css; this fixes two details:
// 1. Unique id per instance via useId — Navbar renders the toggle
//    twice (desktop + mobile) and both used id="toggle", so the
//    mobile label activated the hidden desktop checkbox.
// 2. Icon overflow: icons are sized to 16px and the pill clips
//    (overflow rules in index.css), so sun/moon cannot spill out.
import React, { useId } from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';
import '../../styles/Theme.css';

const Theme = ({ theme, toggleTheme }) => {
  const toggleId = `theme-toggle-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <div className="toggle-container shrink-0 overflow-hidden rounded-full">
      <input
        type="checkbox"
        className="toggle-checkbox"
        id={toggleId}
        onChange={toggleTheme}
        checked={theme === 'dark'}
        aria-label="Toggle dark mode"
      />
      <label className="toggle-label overflow-hidden" htmlFor={toggleId}>
        <FaSun className={`icon sun h-4 w-4 shrink-0 ${theme === 'light' ? 'active' : ''}`} />
        <FaMoon className={`icon moon h-4 w-4 shrink-0 ${theme === 'dark' ? 'active' : ''}`} />
      </label>
    </div>
  );
};

export default Theme;
