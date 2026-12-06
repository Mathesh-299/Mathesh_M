"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Maximize2, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { Reveal, RevealItem } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function EditorialProjectCard({
  project,
  index,
  featuredLayout,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  featuredLayout?: boolean;
  onSelect: (project: ProjectItem) => void;
}) {
  return (
    <article
      className={`editorial-card group relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#9F6B1E] dark:hover:border-[#E5B869]/70 ${
        featuredLayout
          ? "grid lg:grid-cols-12"
          : "flex h-full flex-col"
      }`}
    >
      {/* Preview image container */}
      <div
        className={`relative overflow-hidden border-stone-200 bg-[#101B2D] dark:border-[#243550] ${
          featuredLayout
            ? "aspect-[16/10] border-b lg:col-span-6 lg:aspect-auto lg:min-h-[340px] lg:border-b-0 lg:border-r"
            : "aspect-[16/10] w-full border-b"
        }`}
      >
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes={
            featuredLayout
              ? "(max-width: 1024px) 100vw, 50vw"
              : "(max-width: 768px) 100vw, 48vw"
          }
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1320]/75 via-[#0B1320]/15 to-transparent" />

        <div className="absolute left-5 top-5 flex items-center gap-2.5">
          <span className="rounded-full border border-[#243550] bg-[#0B1320]/85 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#E5B869] backdrop-blur-md">
            0{index + 1} · {project.category}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Inspect architecture for ${project.title}`}
          className="focus-ring absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-[#243550] bg-[#0B1320]/85 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F4F6F9] backdrop-blur-md transition hover:border-[#E5B869] hover:text-[#E5B869]"
        >
          <Maximize2 className="h-3 w-3" />
          Details
        </button>
      </div>

      {/* Card Body */}
      <div
        className={`flex flex-1 flex-col justify-between p-7 sm:p-8 ${
          featuredLayout ? "lg:col-span-6 lg:p-10" : ""
        }`}
      >
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9F6B1E] dark:text-[#F2D29B]">
            {project.subtitle}
          </div>
          <h3 className="mt-2 font-heading text-2xl text-[#0B1320] dark:text-[#F4F6F9] sm:text-[1.9rem]">
            {project.title}
          </h3>

          <p className="mt-3.5 text-sm leading-[1.75] text-stone-600 dark:text-[#A8B5C8] sm:text-base">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((chip) => (
              <span
                key={chip}
                className="rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 font-mono text-[11px] text-[#0B1320] dark:border-[#243550] dark:bg-[#101B2D] dark:text-[#A8B5C8]"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-5 dark:border-[#243550]">
          <div className="flex items-center gap-2.5">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="focus-ring editorial-pill inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0B1320] hover:border-[#9F6B1E] hover:text-[#9F6B1E] dark:text-[#F4F6F9] dark:hover:border-[#E5B869] dark:hover:text-[#E5B869]"
            >
              <FaGithub className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className="focus-ring inline-flex items-center gap-1.5 rounded-full bg-[#E5B869] px-4 py-2 text-xs font-semibold text-[#0B1320] transition hover:bg-[#F2D29B]"
            >
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="focus-ring rounded-md font-mono text-xs uppercase tracking-wider text-[#9F6B1E] hover:underline dark:text-[#E5B869]"
          >
            Architecture →
          </button>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const [leadProject, ...secondaryProjects] = portfolioData.projects;

  return (
    <section
      id="projects"
      className="relative border-b border-stone-200 bg-stone-100/50 py-24 dark:border-[#243550] dark:bg-[#101B2D]/50 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          number="04"
          eyebrow="Selected Work"
          title="Engineered"
          highlight="Applications"
          subtitle="Production-focused MERN systems with modular REST APIs, JWT security, indexed MongoDB schemas, and clean React UIs."
        />

        {/* Lead Full-Width Editorial Showcase */}
        {leadProject && (
          <Reveal className="mb-8">
            <EditorialProjectCard
              project={leadProject}
              index={0}
              featuredLayout
              onSelect={setSelectedProject}
            />
          </Reveal>
        )}

        {/* Secondary Projects 2-Column Editorial Grid */}
        <Reveal
          staggerChildren={0.1}
          className="grid gap-8 md:grid-cols-2"
        >
          {secondaryProjects.map((project, idx) => (
            <RevealItem key={project.id} className="h-full">
              <EditorialProjectCard
                project={project}
                index={idx + 1}
                onSelect={setSelectedProject}
              />
            </RevealItem>
          ))}
        </Reveal>
      </div>

      {/* Architecture Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B1320]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 14 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, scale: 0.96, y: 10 }
              }
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="editorial-card-elevated relative max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="focus-ring editorial-pill absolute right-5 top-5 flex h-9 w-9 items-center justify-center text-[#7B8BA3] hover:text-[#F4F6F9]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E5B869]">
                {selectedProject.category}
              </span>

              <h3
                id="project-modal-title"
                className="mt-2 font-heading text-3xl text-[#0B1320] dark:text-[#F4F6F9]"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#9F6B1E] dark:text-[#F2D29B]">
                {selectedProject.subtitle}
              </p>

              <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-xl border border-stone-200 dark:border-[#243550]">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 768px) 95vw, 640px"
                  className="object-cover"
                />
              </div>

              <p className="mt-6 text-sm leading-[1.75] text-stone-600 dark:text-[#A8B5C8] sm:text-base">
                {selectedProject.summary}
              </p>

              <div className="mt-6 border-t border-stone-200 pt-5 dark:border-[#243550]">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7B8BA3]">
                  Key Engineering Highlights
                </h4>
                <ul className="mt-3.5 space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0B1320] dark:text-[#F4F6F9]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B869]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedProject.tech.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-1 font-mono text-[11px] text-[#0B1320] dark:border-[#243550] dark:bg-[#101B2D] dark:text-[#A8B5C8]"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-stone-200 pt-5 dark:border-[#243550]">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring editorial-pill inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B1320] hover:border-[#9F6B1E] dark:text-[#F4F6F9] dark:hover:border-[#E5B869]"
                >
                  <FaGithub className="h-4 w-4" />
                  View Source
                </a>
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#E5B869] px-5 py-2.5 text-sm font-semibold text-[#0B1320] transition hover:bg-[#F2D29B]"
                >
                  Open Live Demo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
