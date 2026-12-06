"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="relative border-b border-stone-200 bg-stone-100/50 py-24 dark:border-[#243550] dark:bg-[#101B2D]/50 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          number="06"
          eyebrow="Academic Background"
          title="Education"
          highlight="History"
          subtitle="Computer science & IT fundamentals built across university and higher secondary studies."
        />

        <div className="relative pl-7 sm:pl-11">
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-2 left-2.5 top-2 w-px origin-top bg-stone-300 dark:bg-[#243550] sm:left-4"
          />

          <div className="space-y-8">
            {portfolioData.education.map((edu, idx) => (
              <Reveal key={edu.id} delay={idx * 0.1} direction="left">
                <article className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[24px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-[#E5B869] bg-[#0B1320] sm:-left-[34px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E5B869]" />
                  </span>

                  <div className="editorial-card p-7 transition hover:-translate-y-0.5 hover:border-[#9F6B1E] dark:hover:border-[#E5B869]/60 sm:p-9">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#9F6B1E] dark:border-[#243550] dark:bg-[#101B2D] dark:text-[#E5B869]">
                          <GraduationCap className="h-3.5 w-3.5" />
                          {edu.score}
                        </span>
                        <h3 className="mt-3 font-heading text-2xl text-[#0B1320] dark:text-[#F4F6F9]">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-base font-medium text-stone-700 dark:text-[#A8B5C8]">
                          {edu.institution}
                          {edu.affiliation && (
                            <span className="text-[#9F6B1E] dark:text-[#F2D29B]">
                              {" "}
                              ({edu.affiliation})
                            </span>
                          )}
                        </p>
                      </div>

                      <div className="flex flex-col items-start gap-1.5 font-mono text-xs text-stone-600 dark:text-[#A8B5C8] sm:items-end">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#E5B869]" />
                          {edu.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[#7B8BA3]">
                          <MapPin className="h-3.5 w-3.5" />
                          {edu.location}
                        </span>
                      </div>
                    </div>

                    {edu.highlights.length > 0 && (
                      <ul className="mt-5 space-y-2 border-t border-stone-200 pt-5 text-sm leading-[1.75] text-stone-600 dark:border-[#243550] dark:text-[#A8B5C8]">
                        {edu.highlights.map((h) => (
                          <li key={h}>• {h}</li>
                        ))}
                      </ul>
                    )}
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
