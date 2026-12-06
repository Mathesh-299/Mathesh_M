"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Code2,
  GraduationCap,
  MapPin,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { portfolioData, type StatCounter } from "@/data/portfolio";
import { Reveal, RevealItem } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function AnimatedCounter({
  stat,
  index,
}: {
  stat: StatCounter;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [display, setDisplay] = useState<string>(
    stat.decimals ? stat.value.toFixed(stat.decimals) : String(stat.value)
  );

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      setDisplay(
        stat.decimals ? stat.value.toFixed(stat.decimals) : String(stat.value)
      );
      return;
    }

    const duration = 1150;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = stat.value * eased;
      setDisplay(
        stat.decimals
          ? current.toFixed(stat.decimals)
          : String(Math.round(current))
      );

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [inView, prefersReducedMotion, stat.decimals, stat.value]);

  return (
    <motion.div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={prefersReducedMotion ? undefined : { y: -5 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className="editorial-card group relative overflow-hidden p-6 transition-colors duration-300 hover:border-[#9F6B1E] hover:shadow-editorial-md dark:hover:border-[#E5B869]/70"
    >
      {/* Top accent line that draws when in view and brightens on hover */}
      <motion.span
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.7,
          delay: prefersReducedMotion ? 0 : index * 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`absolute inset-x-0 top-0 h-[2px] origin-left bg-accent-gradient transition-opacity duration-300 ${
          hovered ? "opacity-100" : "opacity-45"
        }`}
      />

      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#7B8BA3]">
        <span>Metric</span>
        <span className="transition-colors group-hover:text-[#E5B869]">
          0{index + 1}
        </span>
      </div>

      <div className="mt-3 font-heading text-3xl text-[#9F6B1E] transition-transform duration-300 group-hover:translate-x-0.5 dark:text-[#E5B869] sm:text-4xl">
        {display}
        {stat.suffix}
      </div>
      <div className="mt-2 text-sm font-semibold text-[#0B1320] dark:text-[#F4F6F9]">
        {stat.label}
      </div>
      <div className="mt-1 font-mono text-[11px] text-[#7B8BA3]">
        {stat.hint}
      </div>
    </motion.div>
  );
}

function AboutPortraitCard({
  identity,
}: {
  identity: typeof portfolioData.identity;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const smoothRotateX = useSpring(useTransform(tiltY, [-0.5, 0.5], [4.5, -4.5]), {
    stiffness: 210,
    damping: 25,
  });
  const smoothRotateY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 210,
    damping: 25,
  });

  const spotlightBg = useMotionTemplate`radial-gradient(340px circle at ${mouseX}px ${mouseY}px, rgba(229, 184, 105, 0.14), transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    tiltX.set((e.clientX - rect.left) / rect.width - 0.5);
    tiltY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <div className="relative">
      {/* Soft ambient warm-amber halo */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                opacity: isHovered ? 0.5 : [0.2, 0.32, 0.2],
                scale: isHovered ? 1.02 : [0.98, 1.01, 0.98],
              }
        }
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-[#E5B869]/18 via-[#152238]/10 to-[#F2D29B]/18 blur-2xl"
      />

      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
                transformPerspective: 1050,
              }
        }
        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        className="editorial-card group relative overflow-hidden p-5 shadow-editorial-md transition-colors duration-300 hover:border-[#9F6B1E] dark:hover:border-[#E5B869]/65 sm:p-6"
      >
        {/* Top animated hairline */}
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ scaleX: isHovered ? 1 : 0.35 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
          }
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-accent-gradient"
        />

        {/* Cursor-tracking warm spotlight */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBg }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute inset-0"
          />
        )}

        {/* Top Meta Header */}
        <div className="relative z-10 mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#7B8BA3]">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E5B869]" />
            Dossier · 01
          </span>
          <span className="text-[#9F6B1E] dark:text-[#E5B869]">
            Class of 2026
          </span>
        </div>

        {/* Portrait Frame */}
        <div className="relative z-10 aspect-[4/4] w-full overflow-hidden rounded-xl border border-stone-200 bg-[#101B2D] dark:border-[#243550]">
          <Image
            src={identity.profileImage}
            alt={`${identity.name} — ${identity.headline}`}
            fill
            sizes="(max-width: 768px) 90vw, 400px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1320]/85 via-[#0B1320]/10 to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-95" />

          {/* Architectural expanding corner brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l border-t border-[#E5B869]/55 transition-all duration-300 group-hover:h-5 group-hover:w-5 group-hover:border-[#E5B869]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r border-t border-[#E5B869]/55 transition-all duration-300 group-hover:h-5 group-hover:w-5 group-hover:border-[#E5B869]"
          />

          {/* Floating Portrait Overlay Tag */}
          <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0B1320]/75 px-3.5 py-2.5 backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
            <div>
              <div className="font-heading text-sm text-[#F4F6F9]">
                {identity.name}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#A8B5C8]">
                B.Tech Information Technology
              </div>
            </div>
            <span className="rounded-full border border-[#E5B869]/35 bg-[#152238] px-2.5 py-1 font-mono text-[10px] text-[#E5B869]">
              8.2 CGPA
            </span>
          </div>
        </div>

        {/* Clean Structured Metadata Footer */}
        <div className="relative z-10 mt-5 space-y-3 border-t border-stone-200 pt-4 dark:border-[#243550]">
          <div className="flex items-start gap-2.5 font-mono text-xs text-stone-600 dark:text-[#A8B5C8]">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E5B869]" />
            <span>{identity.location}</span>
          </div>

          <div className="flex items-start gap-2.5 font-mono text-xs text-[#9F6B1E] dark:text-[#F2D29B]">
            <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E5B869]" />
            <span className="leading-relaxed">
              Sri Shakthi Institute of Engineering and Technology &apos;26
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

const engineeringPillars = [
  {
    tag: "DSA",
    title: "Java, OOP & 150+ DSA Problems",
    detail: "Arrays, Strings & edge-case resilience",
    icon: Code2,
  },
  {
    tag: "MERN",
    title: "Secure MERN APIs (JWT & RBAC)",
    detail: "Modular Express routes & MongoDB indexing",
    icon: Server,
  },
  {
    tag: "QA",
    title: "Selenium WebDriver Automation",
    detail: "Functional, regression & defect validation",
    icon: ShieldCheck,
  },
  {
    tag: "CRAFT",
    title: "Clean Code & Edge-Case Focus",
    detail: "Predictable APIs & maintainable UI state",
    icon: Sparkles,
  },
];

export function About() {
  const prefersReducedMotion = useReducedMotion();
  const [activePara, setActivePara] = useState<number>(0);
  const { identity, stats } = portfolioData;

  return (
    <section
      id="about"
      className="relative border-b border-stone-200 py-24 dark:border-[#243550] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          number="01"
          eyebrow="About"
          title="Engineering with"
          highlight="clarity & precision"
          subtitle="Bridging full-stack MERN development, Java DSA rigor, and automated QA testing."
        />

        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Interactive Architectural Portrait Dossier */}
          <Reveal direction="right" className="lg:col-span-5">
            <AboutPortraitCard identity={identity} />
          </Reveal>

          {/* Right: Editorial Narrative + Interactive Pillar Cards */}
          <Reveal
            direction="left"
            staggerChildren={0.08}
            className="space-y-6 lg:col-span-7"
          >
            {/* Interactive Numbered Editorial Bio Chapters */}
            <div className="space-y-4">
              {identity.aboutParagraphs.map((paragraph, idx) => {
                const isLead = idx === 0;
                const isFocused = activePara === idx;
                return (
                  <RevealItem key={idx}>
                    <motion.div
                      onMouseEnter={() => setActivePara(idx)}
                      onFocus={() => setActivePara(idx)}
                      whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                      transition={{ duration: 0.22 }}
                      className={`group relative rounded-2xl border p-5 pl-6 transition-colors duration-300 ${
                        isFocused
                          ? "border-stone-300 bg-white/80 dark:border-[#E5B869]/45 dark:bg-[#152238]/90"
                          : "border-transparent bg-transparent hover:border-stone-200 hover:bg-white/40 dark:hover:border-[#243550] dark:hover:bg-[#101B2D]/60"
                      }`}
                    >
                      {/* Animated left accent hairline */}
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-4 left-2.5 top-4 w-[2px] rounded-full transition-colors duration-300 ${
                          isFocused
                            ? "bg-[#E5B869]"
                            : "bg-stone-300 dark:bg-[#243550]"
                        }`}
                      />

                      <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                        <span
                          className={
                            isFocused
                              ? "text-[#9F6B1E] dark:text-[#E5B869]"
                              : "text-[#7B8BA3]"
                          }
                        >
                          {idx === 0
                            ? "01 · Academic Foundation"
                            : idx === 1
                              ? "02 · Full-Stack Architecture"
                              : "03 · Quality & Automation"}
                        </span>
                      </div>

                      <p
                        className={`leading-[1.8] ${
                          isLead
                            ? "text-lg font-medium text-[#0B1320] dark:text-[#F4F6F9] sm:text-[1.18rem]"
                            : "text-sm text-stone-600 dark:text-[#A8B5C8] sm:text-base"
                        }`}
                      >
                        {paragraph}
                      </p>
                    </motion.div>
                  </RevealItem>
                );
              })}
            </div>

            {/* Interactive 4 Engineering Pillar Cards */}
            <RevealItem>
              <div className="editorial-divider my-2" />
              <div className="grid gap-3.5 pt-4 sm:grid-cols-2">
                {engineeringPillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <motion.div
                      key={pillar.title}
                      whileHover={
                        prefersReducedMotion ? undefined : { y: -3 }
                      }
                      transition={{ type: "spring", stiffness: 300, damping: 22 }}
                      className="editorial-card group relative overflow-hidden p-4 transition-colors duration-250 hover:border-[#9F6B1E] dark:hover:border-[#E5B869]/65"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-[#9F6B1E] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#E5B869]/60 dark:border-[#243550] dark:bg-[#101B2D] dark:text-[#E5B869]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7B8BA3] transition-colors group-hover:text-[#E5B869]">
                              {pillar.tag}
                            </span>
                          </div>
                          <div className="mt-0.5 text-sm font-semibold leading-snug text-[#0B1320] dark:text-[#F4F6F9]">
                            {pillar.title}
                          </div>
                          <div className="mt-1 text-xs text-stone-500 dark:text-[#A8B5C8]">
                            {pillar.detail}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </RevealItem>
          </Reveal>
        </div>

        {/* Animated Stat Strip */}
        <Reveal
          staggerChildren={0.08}
          className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
        >
          {stats.map((stat, idx) => (
            <RevealItem key={stat.label}>
              <AnimatedCounter stat={stat} index={idx} />
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
