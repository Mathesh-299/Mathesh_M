"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = !mounted || resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="focus-ring editorial-pill relative flex h-9 w-9 items-center justify-center text-[#0B1320] transition hover:border-[#9F6B1E] hover:text-[#9F6B1E] dark:border-[#243550] dark:bg-[#152238] dark:text-[#A8B5C8] dark:hover:border-[#E5B869] dark:hover:text-[#E5B869]"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={
              prefersReducedMotion ? false : { rotate: -35, opacity: 0, scale: 0.8 }
            }
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { rotate: 35, opacity: 0, scale: 0.8 }
            }
            transition={{ duration: 0.18 }}
          >
            <Sun className="h-4 w-4 text-[#F2D29B]" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={
              prefersReducedMotion ? false : { rotate: 35, opacity: 0, scale: 0.8 }
            }
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { rotate: -35, opacity: 0, scale: 0.8 }
            }
            transition={{ duration: 0.18 }}
          >
            <Moon className="h-4 w-4 text-[#9F6B1E]" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
