// Phase 3.5 v21 — admin theme/accent, same persistence as the
// public site (Portfolio.jsx): localStorage "theme" + "accent",
// applied as html.dark / data-theme / data-accent so the premium
// tokens and accent switcher choice carry into the admin panel.
// The admin routes mount without Portfolio.jsx, so without this
// the panel would always render in the default light/indigo.
import { useEffect, useState } from "react";

const useAdminTheme = () => {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    const savedAccent = localStorage.getItem("accent");
    if (["indigo", "emerald", "rose"].includes(savedAccent)) {
      document.documentElement.setAttribute("data-accent", savedAccent);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("theme", next);
  };

  return { theme, toggleTheme };
};

export default useAdminTheme;
