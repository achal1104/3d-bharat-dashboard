"use client";
import { Moon, Sun } from "lucide-react";
import { useDarkMode } from "@/hooks/useDarkMode";

export default function ThemeToggle() {
  const { darkMode, toggle } = useDarkMode();
  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-slate-200/70 text-slate-600 transition-colors duration-200 hover:bg-slate-900/5 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"
    >
      <Sun
        size={16}
        className={`absolute transition-all duration-500 ease-out-back ${
          darkMode ? "-translate-y-6 rotate-90 opacity-0" : "translate-y-0 rotate-0 text-gold-500 opacity-100"
        }`}
      />
      <Moon
        size={16}
        className={`absolute transition-all duration-500 ease-out-back ${
          darkMode ? "translate-y-0 rotate-0 text-brand-300 opacity-100" : "translate-y-6 -rotate-90 opacity-0"
        }`}
      />
    </button>
  );
}
