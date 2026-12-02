"use client";

import { Moon, Sun } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const isDark = theme === "dark";

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="group relative flex h-9 w-9 items-center justify-center rounded-full bg-white/12 text-white border border-white/15 transition-colors duration-200 hover:bg-[#F5A623] hover:text-[#1E2420] hover:border-[#F5A623] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] cursor-pointer"
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-[#F5A623] transition-colors group-hover:text-[#1E2420]" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </motion.button>
  );
}
