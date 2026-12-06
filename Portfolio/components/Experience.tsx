"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, Calendar, Check, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative border-b border-stone-200 py-24 dark:border-[#243550] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          number="03"
          eyebrow="Experience"
          title="Professional"
          highlight="Practice"
          subtitle="Hands-on software quality assurance, functional validation, and Selenium WebDriver automation."
        />

        <div className="relative pl-7 sm:pl-11">
          {/* Vertical hairline timeline */}
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-2 left-2.5 top-2 w-px origin-top bg-stone-300 dark:bg-[#243550] sm:left-4"
          />

          <div className="space-y-8">
            {portfolioData.experience.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 0.1} direction="left">
                <article className="relative">
                  {/* Minimal timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[24px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-[#E5B869] bg-[#0B1320] sm:-left-[34px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E5B869]" />
                  </span>

                  <div className="editorial-card p-7 transition hover:-translate-y-0.5 hover:border-[#9F6B1E] dark:hover:border-[#E5B869]/60 sm:p-9">
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-6 dark:border-[#243550]">
                      <div>
                        <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9F6B1E] dark:text-[#E5B869]">
                          <Briefcase className="h-3.5 w-3.5" />
                          <span>{exp.type}</span>
                        </div>
                        <h3 className="mt-2.5 font-heading text-2xl text-[#0B1320] dark:text-[#F4F6F9] sm:text-[1.75rem]">
                          {exp.role}
                        </h3>
                        <p className="mt-1 text-base font-medium text-[#9F6B1E] dark:text-[#F2D29B]">
                          {exp.company}
                        </p>
                      </div>

                      <div className="flex flex-col items-start gap-1.5 font-mono text-xs text-stone-600 dark:text-[#A8B5C8] sm:items-end">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 dark:border-[#243550] dark:bg-[#101B2D]">
                          <Calendar className="h-3.5 w-3.5 text-[#E5B869]" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[#7B8BA3]">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-6 space-y-3.5">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-[1.75] text-stone-600 dark:text-[#A8B5C8] sm:text-base"
                        >
                          <Check className="mt-1 h-4 w-4 shrink-0 text-[#E5B869]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-1 font-mono text-[11px] text-[#0B1320] dark:border-[#243550] dark:bg-[#101B2D] dark:text-[#A8B5C8]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
