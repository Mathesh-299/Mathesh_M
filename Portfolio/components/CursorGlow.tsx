"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function CursorGlow() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const springX = useSpring(mouseX, { stiffness: 180, damping: 30, mass: 0.6 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 30, mass: 0.6 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(pointer: fine) and (min-width: 768px)");
    const updateEnabled = () => setEnabled(mediaQuery.matches);
    updateEnabled();

    mediaQuery.addEventListener("change", updateEnabled);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 200);
      mouseY.set(e.clientY - 200);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      mediaQuery.removeEventListener("change", updateEnabled);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY, prefersReducedMotion]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed left-0 top-0 z-30 hidden h-[400px] w-[400px] rounded-full opacity-20 blur-3xl md:block dark:opacity-15"
    >
      <div className="h-full w-full rounded-full bg-radial from-[#E5B869]/30 via-[#F2D29B]/10 to-transparent bg-[#E5B869]/20" />
    </motion.div>
  );
}
