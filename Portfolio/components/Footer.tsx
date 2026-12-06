"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { portfolioData } from "@/data/portfolio";
import { Magnetic } from "./Magnetic";

export function Footer() {
  const { identity } = portfolioData;
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-stone-200 bg-[#F6F7F9] py-12 dark:border-[#243550] dark:bg-[#0B1320]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8 lg:px-12">
        <div className="text-center sm:text-left">
          <div className="flex items-center justify-center gap-2.5 sm:justify-start">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#243550] bg-[#152238] font-heading text-xs text-[#E5B869]">
              {identity.initials}
            </span>
            <span className="font-heading text-base text-[#0B1320] dark:text-[#F4F6F9]">
              {identity.name}
            </span>
          </div>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#7B8BA3]">
            © {year} {identity.name} · Software Engineer
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={identity.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="focus-ring editorial-pill flex h-9 w-9 items-center justify-center text-stone-600 hover:border-[#9F6B1E] hover:text-[#9F6B1E] dark:text-[#A8B5C8] dark:hover:border-[#E5B869] dark:hover:text-[#E5B869]"
          >
            <FaGithub className="h-3.5 w-3.5" />
          </a>
          <a
            href={identity.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="focus-ring editorial-pill flex h-9 w-9 items-center justify-center text-stone-600 hover:border-[#9F6B1E] hover:text-[#9F6B1E] dark:text-[#A8B5C8] dark:hover:border-[#E5B869] dark:hover:text-[#E5B869]"
          >
            <FaLinkedinIn className="h-3.5 w-3.5" />
          </a>
          <a
            href={identity.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="focus-ring editorial-pill flex h-9 w-9 items-center justify-center text-stone-600 hover:border-[#9F6B1E] hover:text-[#9F6B1E] dark:text-[#A8B5C8] dark:hover:border-[#E5B869] dark:hover:text-[#E5B869]"
          >
            <SiLeetcode className="h-3.5 w-3.5" />
          </a>

          <Magnetic strength={0.25}>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="focus-ring ml-2 inline-flex items-center gap-1.5 rounded-full border border-[#E5B869]/40 bg-[#152238] px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-[#E5B869] transition hover:border-[#E5B869] hover:bg-[#1C2C47]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
