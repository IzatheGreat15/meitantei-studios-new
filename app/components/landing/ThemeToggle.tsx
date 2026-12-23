"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Sliding light/dark switch. Its look is driven purely by the `.dark` class on
 * <html> (set before paint in app/layout.tsx), so server and client markup match.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    root.classList.toggle("dark", next === "dark");
    root.style.colorScheme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable: theme still switches for this visit */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark mode"
      title="Switch light / dark mode"
      className={`relative inline-flex h-9 w-[4.25rem] shrink-0 items-center rounded-full border border-line bg-subtle p-1 transition-colors hover:border-accent-bright ${className}`}
    >
      {/* Sliding knob */}
      <span
        aria-hidden="true"
        className="absolute top-1 left-1 h-7 w-7 rounded-full bg-accent shadow-md shadow-accent/30 transition-transform duration-300 dark:translate-x-[1.875rem]"
      />
      <span className="relative z-10 flex w-full items-center justify-between px-[0.4rem]">
        <Sun className="h-4 w-4 text-white transition-colors dark:text-body" />
        <Moon className="h-4 w-4 text-body transition-colors dark:text-white" />
      </span>
    </button>
  );
}
