"use client";

import React from "react";
import { ArrowUpRight, Check, Code2, Trophy } from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import { portfolioData } from "@/data/portfolio";
import { Magnetic } from "./Magnetic";
import { Reveal, RevealItem } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function ProblemSolving() {
  const { problemSolving } = portfolioData;

  return (
    <section
      id="problem-solving"
      className="relative border-b border-stone-200 py-24 dark:border-[#243550] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          number="05"
          eyebrow="Algorithmic Rigor"
          title="DSA &"
          highlight="Problem Solving"
          subtitle={problemSolving.tagline}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left summary editorial card */}
          <Reveal direction="right" className="lg:col-span-5">
            <div className="editorial-card flex h-full flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-[#9F6B1E] dark:border-[#243550] dark:bg-[#1C2C47] dark:text-[#E5B869]">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <span className="editorial-pill inline-flex items-center gap-1.5 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#9F6B1E] dark:text-[#F2D29B]">
                    <SiLeetcode className="h-3.5 w-3.5" />
                    {problemSolving.platform}
                  </span>
                </div>

                <div className="mt-7">
                  <div className="font-heading text-5xl text-[#9F6B1E] dark:text-[#E5B869]">
                    {problemSolving.totalSolved}
                    {problemSolving.suffix}
                  </div>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-[#7B8BA3]">
                    DSA Problems Solved
                  </p>
                </div>

                <p className="mt-5 text-sm leading-[1.75] text-stone-600 dark:text-[#A8B5C8] sm:text-base">
                  {problemSolving.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-stone-200 pt-5 dark:border-[#243550]">
                  {problemSolving.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#0B1320] dark:text-[#F4F6F9]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B869]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <Magnetic>
                  <a
                    href={problemSolving.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#E5B869] px-6 py-3 text-sm font-semibold text-[#0B1320] transition hover:bg-[#F2D29B]"
                  >
                    <SiLeetcode className="h-4 w-4" />
                    View LeetCode Profile
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Magnetic>
              </div>
            </div>
          </Reveal>

          {/* Right topic cards (clean editorial layout, no fake progress bars) */}
          <Reveal
            direction="left"
            staggerChildren={0.1}
            className="grid gap-5 lg:col-span-7"
          >
            {problemSolving.topics.map((topic, idx) => (
              <RevealItem key={topic.name}>
                <div className="editorial-card flex flex-col justify-between gap-4 p-6 transition hover:-translate-y-0.5 hover:border-[#9F6B1E] dark:hover:border-[#E5B869]/60 sm:flex-row sm:items-center sm:p-7">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-[#9F6B1E] dark:border-[#243550] dark:bg-[#1C2C47] dark:text-[#E5B869]">
                      <Code2 className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7B8BA3]">
                        Focus 0{idx + 1}
                      </span>
                      <h3 className="mt-0.5 font-heading text-xl text-[#0B1320] dark:text-[#F4F6F9]">
                        {topic.name}
                      </h3>
                      <p className="mt-1 text-sm text-stone-600 dark:text-[#A8B5C8]">
                        {topic.focus}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 self-start rounded-full border border-stone-200 bg-stone-50 px-4 py-1.5 font-mono text-xs font-medium text-[#9F6B1E] dark:border-[#243550] dark:bg-[#101B2D] dark:text-[#E5B869] sm:self-center">
                    {topic.solved}+ Solved
                  </span>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
