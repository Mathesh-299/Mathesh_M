"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface SectionHeadingProps {
  number?: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  number,
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "left",
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const isCentered = align === "center";

  return (
    <div
      className={`mb-14 md:mb-16 ${
        isCentered ? "mx-auto max-w-2xl text-center" : "w-full text-left"
      }`}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45 }}
        className={`mb-4 flex items-center gap-4 ${
          isCentered ? "justify-center" : "justify-between"
        }`}
      >
        <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#9F6B1E] dark:text-[#E5B869]">
          {number && (
            <span className="text-[#7B8BA3] dark:text-[#7B8BA3]">{number}</span>
          )}
          {number && <span className="h-px w-6 bg-[#243550]" />}
          <span>{eyebrow}</span>
        </div>

        {!isCentered && (
          <div className="hidden h-px flex-1 bg-stone-200 dark:bg-[#243550] sm:block" />
        )}
      </motion.div>

      <div
        className={`flex flex-col gap-4 ${
          isCentered
            ? "items-center"
            : "lg:flex-row lg:items-end lg:justify-between"
        }`}
      >
        <motion.h2
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-heading text-3xl font-normal tracking-tight text-[#0B1320] dark:text-[#F4F6F9] sm:text-4xl lg:text-[3rem] lg:leading-[1.1]"
        >
          {title}{" "}
          {highlight && (
            <span className="italic text-[#9F6B1E] dark:text-[#E5B869]">
              {highlight}
            </span>
          )}
        </motion.h2>

        {subtitle && (
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`max-w-md text-sm leading-relaxed text-stone-600 dark:text-[#A8B5C8] sm:text-base ${
              isCentered ? "mt-1" : "lg:text-right"
            }`}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </div>
  );
}
