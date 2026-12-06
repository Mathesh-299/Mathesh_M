"use client";

import React from "react";
import { ArrowUpRight, Award } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, RevealItem } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="relative border-b border-stone-200 py-24 dark:border-[#243550] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          number="07"
          eyebrow="Credentials"
          title="Verified"
          highlight="Certifications"
          subtitle="Continuous hands-on learning across modern full-stack development and collaborative Git workflows."
        />

        <Reveal staggerChildren={0.1} className="grid gap-6">
          {portfolioData.certifications.map((cert) => (
            <RevealItem key={cert.id}>
              <article className="editorial-card p-7 transition hover:-translate-y-0.5 hover:border-[#9F6B1E] dark:hover:border-[#E5B869]/60 sm:p-9">
                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-[#9F6B1E] dark:border-[#243550] dark:bg-[#1C2C47] dark:text-[#E5B869]">
                      <Award className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9F6B1E] dark:text-[#E5B869]">
                        {cert.issuer} · {cert.date}
                      </span>
                      <h3 className="mt-1.5 font-heading text-2xl text-[#0B1320] dark:text-[#F4F6F9]">
                        {cert.title}
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-[1.75] text-stone-600 dark:text-[#A8B5C8]">
                        {cert.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {cert.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-1 font-mono text-[11px] text-[#0B1320] dark:border-[#243550] dark:bg-[#101B2D] dark:text-[#A8B5C8]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring editorial-pill inline-flex shrink-0 items-center gap-2 self-start px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B1320] hover:border-[#9F6B1E] hover:text-[#9F6B1E] dark:text-[#F4F6F9] dark:hover:border-[#E5B869] dark:hover:text-[#E5B869] sm:self-center"
                  >
                    Credential
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
