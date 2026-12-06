"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  ArrowDownRight,
  Download,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { portfolioData, type StatCounter } from "@/data/portfolio";
import { Magnetic } from "./Magnetic";

function HeroCountUp({
  value,
  suffix,
  decimals,
}: {
  value: number;
  suffix: string;
  decimals?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState<string>(
    decimals ? value.toFixed(decimals) : String(value)
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(decimals ? value.toFixed(decimals) : String(value));
      return;
    }

    const duration = 1100;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = value * eased;
      setDisplay(
        decimals ? current.toFixed(decimals) : String(Math.round(current))
      );
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    const delayTimer = window.setTimeout(() => {
      frameId = window.requestAnimationFrame(tick);
    }, 320);

    return () => {
      window.clearTimeout(delayTimer);
      window.cancelAnimationFrame(frameId);
    };
  }, [decimals, prefersReducedMotion, value]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

function HeroProfileCard({
  identity,
  stats,
}: {
  identity: typeof portfolioData.identity;
  stats: StatCounter[];
}) {
  const prefersReducedMotion = useReducedMotion();
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [activeStatIdx, setActiveStatIdx] = useState<number>(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const smoothRotateX = useSpring(useTransform(tiltY, [-0.5, 0.5], [5, -5]), {
    stiffness: 200,
    damping: 26,
    mass: 0.6,
  });
  const smoothRotateY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 200,
    damping: 26,
    mass: 0.6,
  });

  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(229, 184, 105, 0.16), transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    tiltX.set((e.clientX - rect.left) / rect.width - 0.5);
    tiltY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setIsCardHovered(false);
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 26, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.75,
        delay: 0.2,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative lg:col-span-5"
    >
      {/* Subtle ambient warm-amber halo behind the card */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                opacity: isCardHovered ? 0.55 : [0.24, 0.38, 0.24],
                scale: isCardHovered ? 1.03 : [0.98, 1.02, 0.98],
              }
        }
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-[#E5B869]/20 via-[#152238]/10 to-[#F2D29B]/20 blur-2xl"
      />

      {/* Interactive 3D Tilt Container */}
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsCardHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
                transformPerspective: 1100,
              }
        }
        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        className="editorial-card group relative overflow-hidden p-5 shadow-editorial-md transition-colors duration-300 hover:border-[#9F6B1E] dark:hover:border-[#E5B869]/60 sm:p-6"
      >
        {/* Top animated warm-amber hairline sweep */}
        <motion.span
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-accent-gradient"
        />

        {/* Cursor-tracking warm spotlight */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBg }}
            animate={{ opacity: isCardHovered ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute inset-0"
          />
        )}

        {/* Header Strip */}
        <div className="relative z-10 mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#7B8BA3]">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E5B869]" />
            Profile Index
          </span>
          <span className="rounded-full border border-stone-200 bg-stone-50/80 px-2.5 py-0.5 text-[10px] font-medium text-[#9F6B1E] dark:border-[#243550] dark:bg-[#101B2D] dark:text-[#E5B869]">
            B.Tech IT &apos;26
          </span>
        </div>

        {/* Portrait Frame with Architectural Corners & Smooth Hover Zoom */}
        <div className="relative z-10 aspect-[4/4] w-full overflow-hidden rounded-xl border border-stone-200 bg-[#101B2D] dark:border-[#243550]">
          <Image
            src={identity.profileImage}
            alt={`${identity.name} — ${identity.headline}`}
            fill
            sizes="(max-width: 768px) 90vw, 420px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
            priority
          />

          {/* Subtle gradient scrim for legibility */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1320]/85 via-[#0B1320]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

          {/* Architectural corner brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l border-t border-[#E5B869]/60 transition-all duration-300 group-hover:h-5 group-hover:w-5 group-hover:border-[#E5B869]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r border-t border-[#E5B869]/60 transition-all duration-300 group-hover:h-5 group-hover:w-5 group-hover:border-[#E5B869]"
          />

          {/* Floating Glassmorphic Identity Caption */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0B1320]/75 px-3.5 py-2.5 backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5"
          >
            <div className="min-w-0">
              <div className="truncate font-heading text-base leading-tight text-[#F4F6F9]">
                {identity.name}
              </div>
              <div className="truncate font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8B5C8]">
                MERN · Java DSA · QA
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E5B869]/35 bg-[#152238]/90 px-2.5 py-1 font-mono text-[10px] text-[#E5B869]">
              <Sparkles className="h-3 w-3" />
              Chennai
            </span>
          </motion.div>
        </div>

        {/* Interactive Staggered Metrics Grid */}
        <div className="relative z-10 mt-5 grid grid-cols-2 divide-x divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 dark:divide-[#243550] dark:border-[#243550]">
          {stats.map((stat, idx) => {
            const isSelected = activeStatIdx === idx;
            return (
              <motion.button
                key={stat.label}
                type="button"
                onMouseEnter={() => setActiveStatIdx(idx)}
                onFocus={() => setActiveStatIdx(idx)}
                onClick={() => setActiveStatIdx(idx)}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: prefersReducedMotion ? 0 : 0.35 + idx * 0.07,
                }}
                className={`focus-ring relative p-3.5 text-left transition-colors duration-200 ${
                  isSelected
                    ? "bg-white dark:bg-[#1C2C47]/80"
                    : "bg-stone-50/70 hover:bg-white/90 dark:bg-[#101B2D]/75 dark:hover:bg-[#152238]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="hero-stat-indicator"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 360, damping: 28 }
                    }
                    className="absolute inset-x-0 top-0 h-[2px] bg-accent-gradient"
                  />
                )}
                <div className="font-heading text-2xl text-[#0B1320] dark:text-[#E5B869]">
                  <HeroCountUp
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[#7B8BA3]">
                  {stat.label}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Dynamic Hint Footer matching hovered/selected metric */}
        <div className="relative z-10 mt-3 flex min-h-[1.25rem] items-center justify-between px-1 font-mono text-[11px] text-[#7B8BA3]">
          <AnimatePresence mode="wait">
            <motion.span
              key={stats[activeStatIdx]?.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="truncate text-[#9F6B1E] dark:text-[#F2D29B]"
            >
              ↳ {stats[activeStatIdx]?.hint}
            </motion.span>
          </AnimatePresence>
          <span className="shrink-0 pl-2 text-[10px] uppercase tracking-widest opacity-70">
            0{activeStatIdx + 1}/0{stats.length}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const parallaxOpacity = useTransform(scrollYProgress, [0, 0.92], [1, 0.25]);

  const { identity, stats } = portfolioData;
  const typingSequence = identity.roles.flatMap((role) => [role, 2000]);

  const socialLinks = [
    { name: "GitHub", href: identity.socials.github, icon: FaGithub },
    { name: "LinkedIn", href: identity.socials.linkedin, icon: FaLinkedinIn },
    { name: "LeetCode", href: identity.socials.leetcode, icon: SiLeetcode },
  ];

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[92vh] flex-col justify-center overflow-hidden border-b border-stone-200 bg-hero-radial pt-24 pb-16 dark:border-[#243550] md:pt-14 md:pb-20"
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: parallaxY, opacity: parallaxOpacity }
        }
        className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-12"
      >
        {/* Top Editorial Metadata Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-5 dark:border-[#243550]"
        >
          <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#9F6B1E] dark:text-[#A8B5C8]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E5B869] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E5B869]" />
            </span>
            <span>{identity.availability}</span>
          </div>

          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#7B8BA3]">
            <MapPin className="h-3.5 w-3.5 text-[#E5B869]" />
            <span>{identity.location}</span>
          </div>
        </motion.div>

        {/* Asymmetric Editorial Composition */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Oversized Editorial Headline & Actions */}
          <div className="lg:col-span-7">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="font-mono text-xs uppercase tracking-[0.24em] text-[#9F6B1E] dark:text-[#E5B869]"
            >
              Software Developer &amp; Full-Stack Engineer
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 font-heading text-5xl font-normal leading-[1.03] tracking-tight text-[#0B1320] dark:text-[#F4F6F9] sm:text-6xl lg:text-[4.4rem]"
            >
              {identity.name} —{" "}
              <span className="block sm:inline">
                crafting{" "}
                <em className="italic text-[#9F6B1E] dark:text-[#E5B869]">
                  resilient
                </em>{" "}
                web systems &amp;{" "}
                <em className="italic text-[#9F6B1E] dark:text-[#F2D29B]">
                  verified
                </em>{" "}
                software.
              </span>
            </motion.h1>

            {/* Role Typing Line */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-6 flex items-center gap-3 font-mono text-xs tracking-wider text-stone-600 dark:text-[#F2D29B] sm:text-sm"
            >
              <span className="h-px w-8 bg-[#E5B869]" />
              {prefersReducedMotion ? (
                <span>{identity.roles[0]}</span>
              ) : (
                <TypeAnimation
                  sequence={typingSequence}
                  wrapper="span"
                  speed={55}
                  deletionSpeed={68}
                  repeat={Infinity}
                  cursor={true}
                />
              )}
            </motion.div>

            {/* Concise Introduction */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-6 max-w-xl text-base leading-[1.75] text-stone-600 dark:text-[#A8B5C8] sm:text-[1.0625rem]"
            >
              {identity.summary}
            </motion.p>

            {/* Prominent Projects & Contact Buttons */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36 }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic>
                <a
                  href="#projects"
                  className="focus-ring inline-flex items-center gap-2.5 rounded-full bg-[#E5B869] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#0B1320] transition hover:bg-[#F2D29B]"
                >
                  View Projects
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href="#contact"
                  className="focus-ring inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1320] transition hover:border-[#9F6B1E] hover:text-[#9F6B1E] dark:border-[#243550] dark:bg-[#152238] dark:text-[#F4F6F9] dark:hover:border-[#E5B869] dark:hover:text-[#E5B869]"
                >
                  <Mail className="h-4 w-4" />
                  Contact Me
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={identity.resumeUrl}
                  download
                  className="focus-ring inline-flex items-center gap-2 rounded-full border border-transparent px-4 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-stone-600 transition hover:text-[#9F6B1E] dark:text-[#A8B5C8] dark:hover:text-[#E5B869]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Resume
                </a>
              </Magnetic>
            </motion.div>

            {/* Minimal Social Links */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.44 }}
              className="mt-8 flex items-center gap-4"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7B8BA3]">
                Connect
              </span>
              <span className="h-px w-6 bg-stone-300 dark:bg-[#243550]" />
              <div className="flex items-center gap-2.5">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${identity.name} on ${social.name}`}
                      title={social.name}
                      className="focus-ring editorial-pill flex h-9 w-9 items-center justify-center text-stone-600 transition hover:border-[#9F6B1E] hover:text-[#9F6B1E] dark:text-[#A8B5C8] dark:hover:border-[#E5B869] dark:hover:text-[#E5B869]"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Profile Index Card */}
          <HeroProfileCard identity={identity} stats={stats} />
        </div>
      </motion.div>
    </section>
  );
}
