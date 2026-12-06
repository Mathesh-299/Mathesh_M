"use client";

import React, { useMemo, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Database,
  Layout,
  Server,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { portfolioData, type SkillFilterCategory } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

interface EditorialSkillCategory {
  id: string;
  title: string;
  filterCategory: Exclude<SkillFilterCategory, "All">;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  skills: string[];
}

function SkillCategoryCard({
  category,
  index,
}: {
  category: EditorialSkillCategory;
  index: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const smoothRotateX = useSpring(useTransform(tiltY, [-0.5, 0.5], [4.5, -4.5]), {
    stiffness: 240,
    damping: 24,
  });
  const smoothRotateY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 240,
    damping: 24,
  });

  const spotlightBg = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(229, 184, 105, 0.14), transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    tiltX.set((e.clientX - rect.left) / rect.width - 0.5);
    tiltY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    tiltX.set(0);
    tiltY.set(0);
  };

  const Icon = category.icon;

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={
        prefersReducedMotion
          ? undefined
          : { opacity: 0, scale: 0.96, y: -8 }
      }
      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.38,
        delay: prefersReducedMotion ? 0 : index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={
        prefersReducedMotion
          ? undefined
          : {
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
              transformPerspective: 1000,
            }
      }
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="editorial-card group relative flex flex-col justify-between overflow-hidden p-7 transition-colors duration-300 hover:border-[#9F6B1E] hover:shadow-editorial-md dark:hover:border-[#E5B869]/70"
    >
      {/* Top animated mint hairline accent */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
        }
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-accent-gradient"
      />

      {/* Cursor-tracking Midnight Navy & Warm Amber spotlight wash */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute inset-0"
        />
      )}

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          {/* Animated Icon Medallion */}
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : isHovered
                  ? { scale: 1.08, rotate: -5 }
                  : { scale: 1, rotate: 0 }
            }
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-[#9F6B1E] transition-colors duration-300 group-hover:border-[#E5B869]/70 group-hover:bg-[#E5B869]/15 dark:border-[#243550] dark:bg-[#1C2C47] dark:text-[#E5B869] dark:group-hover:border-[#E5B869]/70 dark:group-hover:bg-[#9F6B1E]/30"
          >
            <Icon className="h-5 w-5" />
          </motion.div>

          {/* Animated Index + Skill Count Badge */}
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]">
            <motion.span
              animate={
                prefersReducedMotion
                  ? undefined
                  : isHovered
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0.75, x: 4 }
              }
              transition={{ duration: 0.22 }}
              className="text-[#7B8BA3] group-hover:text-[#E5B869]"
            >
              0{index + 1} · {category.skills.length}
            </motion.span>
            <motion.span
              animate={
                prefersReducedMotion
                  ? undefined
                  : isHovered
                    ? { opacity: 1, x: 0, y: 0 }
                    : { opacity: 0, x: -4, y: 4 }
              }
              transition={{ duration: 0.22 }}
              className="text-[#E5B869]"
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
            </motion.span>
          </div>
        </div>

        <h3 className="mt-5 font-heading text-[1.35rem] leading-snug text-[#0B1320] transition-colors duration-300 group-hover:text-[#9F6B1E] dark:text-[#F4F6F9] dark:group-hover:text-[#F2D29B]">
          {category.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-[#A8B5C8]">
          {category.description}
        </p>
      </div>

      {/* Interactive Staggered Skill Tags */}
      <div className="relative z-10 mt-6 flex flex-wrap gap-2 border-t border-stone-200 pt-5 transition-colors duration-300 group-hover:border-[#9F6B1E]/40 dark:border-[#243550] dark:group-hover:border-[#E5B869]/35">
        {category.skills.map((skill, skillIdx) => (
          <motion.span
            key={skill}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            whileHover={
              prefersReducedMotion
                ? undefined
                : { y: -2, scale: 1.04 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.22,
              delay: prefersReducedMotion ? 0 : skillIdx * 0.025,
            }}
            className="inline-flex cursor-default items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-[#0B1320] transition-colors duration-200 hover:border-[#9F6B1E] hover:bg-[#E5B869]/15 dark:border-[#243550] dark:bg-[#101B2D] dark:text-[#F4F6F9] dark:hover:border-[#E5B869] dark:hover:bg-[#1C2C47] dark:hover:text-[#F2D29B]"
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                isHovered
                  ? "bg-[#E5B869]"
                  : "bg-stone-300 dark:bg-[#243550]"
              }`}
            />
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.article>
  );
}

export function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<SkillFilterCategory>("All");

  // Map existing portfolioData.skillGroups cleanly into the 6 editorial categories
  const categories = useMemo<EditorialSkillCategory[]>(() => {
    const byId = Object.fromEntries(
      portfolioData.skillGroups.map((g) => [g.id, g])
    );

    const toolsCombined = [
      ...(byId["tools"]?.items.map((i) => i.name) ?? []),
      ...(byId["systems"]?.items.map((i) => i.name) ?? []),
      ...(byId["ai-tools"]?.items.map((i) => i.name) ?? []),
    ];

    return [
      {
        id: "languages",
        title: "Programming Languages",
        filterCategory: "Backend",
        icon: Code2,
        description:
          byId["languages"]?.description ??
          "Core languages for OOP, DSA, and full-stack development.",
        skills: byId["languages"]?.items.map((i) => i.name) ?? [],
      },
      {
        id: "frontend",
        title: "Frontend Development",
        filterCategory: "Frontend",
        icon: Layout,
        description:
          byId["frontend"]?.description ??
          "Responsive, component-driven interfaces with modern styling.",
        skills: byId["frontend"]?.items.map((i) => i.name) ?? [],
      },
      {
        id: "backend",
        title: "Backend Development",
        filterCategory: "Backend",
        icon: Server,
        description:
          byId["backend"]?.description ??
          "Scalable server architectures, authentication, and access control.",
        skills: byId["backend"]?.items.map((i) => i.name) ?? [],
      },
      {
        id: "databases",
        title: "Databases",
        filterCategory: "Backend",
        icon: Database,
        description:
          byId["databases"]?.description ??
          "Schema design, indexing, and relational + NoSQL querying.",
        skills: byId["databases"]?.items.map((i) => i.name) ?? [],
      },
      {
        id: "tools",
        title: "Tools and Technologies",
        filterCategory: "Tools",
        icon: Wrench,
        description:
          "Version control, Linux systems, networking protocols, deployment & AI workflows.",
        skills: toolsCombined,
      },
      {
        id: "testing",
        title: "Testing and Automation",
        filterCategory: "Testing",
        icon: ShieldCheck,
        description:
          byId["testing"]?.description ??
          "Manual & automated QA workflows ensuring defect-free releases.",
        skills: byId["testing"]?.items.map((i) => i.name) ?? [],
      },
    ];
  }, []);

  const filteredCategories =
    activeFilter === "All"
      ? categories
      : categories.filter((cat) => cat.filterCategory === activeFilter);

  return (
    <section
      id="skills"
      className="relative border-b border-stone-200 bg-stone-100/50 py-24 dark:border-[#243550] dark:bg-[#101B2D]/50 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          number="02"
          eyebrow="Capabilities"
          title="Technical"
          highlight="Disciplines"
          subtitle="Technologies across full-stack MERN engineering, systems, and automated quality assurance."
        />

        {/* Refined Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-10 flex flex-wrap items-center gap-2"
        >
          {portfolioData.skillFilters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`focus-ring relative isolate rounded-full px-5 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? "text-[#0B1320]"
                    : "editorial-pill text-stone-600 hover:border-[#9F6B1E] hover:text-[#0B1320] dark:text-[#A8B5C8] dark:hover:border-[#E5B869] dark:hover:text-[#F4F6F9]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 360, damping: 30 }
                    }
                    className="absolute inset-0 z-0 rounded-full bg-[#E5B869]"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>

        {/* 6 Interactive Editorial Skill Category Cards */}
        <motion.div
          layout={!prefersReducedMotion}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((category, idx) => (
              <SkillCategoryCard
                key={category.id}
                category={category}
                index={idx}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
