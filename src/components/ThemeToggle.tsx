import { useEffect, useState } from "react";

import {
  applyTheme,
  getInitialTheme,
  persistTheme,
  type Theme,
} from "../app/theme";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "dark";
    return getInitialTheme();
  });

  useEffect(() => {
    applyTheme(theme);
    persistTheme(theme);
  }, [theme]);

  return (
    <button
      type="button"
      onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      className="rounded-xl border border-(--border) bg-(--panel) px-3 py-2 text-xs font-semibold text-(--fg) hover:border-(--border-strong)"
      aria-label="Toggle theme"
      title="Toggle theme"
    >
      {theme === "dark" ? "Dark" : "Light"}
    </button>
  );
}
