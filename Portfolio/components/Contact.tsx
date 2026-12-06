"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { portfolioData } from "@/data/portfolio";
import { Magnetic } from "./Magnetic";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const { identity, contact } = portfolioData;

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [toast, setToast] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      showToast(
        `${field === "email" ? "Email" : "Phone number"} copied to clipboard!`
      );
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      showToast("Unable to copy automatically. Please copy manually.");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      if (contact.formProvider === "formspree") {
        const res = await fetch(contact.formspreeEndpoint, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formState),
        });
        if (!res.ok) throw new Error("Formspree submission failed");
      } else {
        // Netlify Forms submission against static /__forms.html
        const body = new URLSearchParams({
          "form-name": "contact",
          ...formState,
        }).toString();

        const res = await fetch("/__forms.html", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body,
        });
        if (!res.ok) throw new Error("Netlify form submission failed");
      }

      setStatus("success");
      setFormState({ name: "", email: "", subject: "", message: "" });
      showToast("Message sent successfully! I'll get back to you soon.");
    } catch {
      setStatus("error");
      showToast("Submission failed locally or offline — try email directly.");
    }
  };

  const socialLinks = [
    { name: "GitHub", href: identity.socials.github, icon: FaGithub },
    { name: "LinkedIn", href: identity.socials.linkedin, icon: FaLinkedinIn },
    { name: "LeetCode", href: identity.socials.leetcode, icon: SiLeetcode },
  ];

  return (
    <section
      id="contact"
      className="relative bg-stone-100/50 py-24 dark:bg-[#101B2D]/50 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          number="08"
          eyebrow="Get In Touch"
          title="Let's build something"
          highlight="meaningful"
          subtitle={contact.subheading}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Info & Click-to-Copy */}
          <Reveal direction="right" className="lg:col-span-5">
            <div className="editorial-card flex h-full flex-col justify-between p-7 sm:p-9">
              <div>
                <h3 className="font-heading text-2xl text-[#0B1320] dark:text-[#F4F6F9]">
                  {contact.heading}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.75] text-stone-600 dark:text-[#A8B5C8]">
                  Prefer direct outreach? Click below to copy my email or phone
                  number in one tap.
                </p>

                <div className="mt-7 space-y-3.5">
                  {/* Copy Email */}
                  <button
                    type="button"
                    onClick={() => handleCopy(identity.email, "email")}
                    aria-label={`Copy email address ${identity.email}`}
                    className="focus-ring flex w-full items-center justify-between rounded-xl border border-stone-200 bg-stone-50/80 px-4 py-3.5 text-left transition hover:border-[#9F6B1E] dark:border-[#243550] dark:bg-[#101B2D] dark:hover:border-[#E5B869]"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-stone-200 bg-white text-[#9F6B1E] dark:border-[#243550] dark:bg-[#152238] dark:text-[#E5B869]">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7B8BA3]">
                          Email (click to copy)
                        </div>
                        <div className="truncate text-sm font-medium text-[#0B1320] dark:text-[#F4F6F9]">
                          {identity.email}
                        </div>
                      </div>
                    </div>
                    {copiedField === "email" ? (
                      <Check className="h-4 w-4 shrink-0 text-[#E5B869]" />
                    ) : (
                      <Copy className="h-4 w-4 shrink-0 text-[#7B8BA3]" />
                    )}
                  </button>

                  {/* Copy Phone */}
                  <button
                    type="button"
                    onClick={() => handleCopy(identity.phone, "phone")}
                    aria-label={`Copy phone number ${identity.phone}`}
                    className="focus-ring flex w-full items-center justify-between rounded-xl border border-stone-200 bg-stone-50/80 px-4 py-3.5 text-left transition hover:border-[#9F6B1E] dark:border-[#243550] dark:bg-[#101B2D] dark:hover:border-[#E5B869]"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-stone-200 bg-white text-[#9F6B1E] dark:border-[#243550] dark:bg-[#152238] dark:text-[#E5B869]">
                        <Phone className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7B8BA3]">
                          Phone (click to copy)
                        </div>
                        <div className="truncate text-sm font-medium text-[#0B1320] dark:text-[#F4F6F9]">
                          {identity.phone}
                        </div>
                      </div>
                    </div>
                    {copiedField === "phone" ? (
                      <Check className="h-4 w-4 shrink-0 text-[#E5B869]" />
                    ) : (
                      <Copy className="h-4 w-4 shrink-0 text-[#7B8BA3]" />
                    )}
                  </button>

                  {/* Location */}
                  <div className="flex items-center gap-3.5 rounded-xl border border-stone-200 bg-stone-50/80 px-4 py-3.5 dark:border-[#243550] dark:bg-[#101B2D]">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-stone-200 bg-white text-[#9F6B1E] dark:border-[#243550] dark:bg-[#152238] dark:text-[#E5B869]">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7B8BA3]">
                        Location
                      </div>
                      <div className="text-sm font-medium text-[#0B1320] dark:text-[#F4F6F9]">
                        {identity.location}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Minimal Social Links */}
              <div className="mt-8 border-t border-stone-200 pt-6 dark:border-[#243550]">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7B8BA3]">
                  Profiles
                </p>
                <div className="flex items-center gap-2.5">
                  {socialLinks.map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.name}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.name}
                        className="focus-ring editorial-pill flex h-10 w-10 items-center justify-center text-stone-600 transition hover:-translate-y-0.5 hover:border-[#9F6B1E] hover:text-[#9F6B1E] dark:text-[#A8B5C8] dark:hover:border-[#E5B869] dark:hover:text-[#E5B869]"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact Form (Preserves Netlify Forms & Formspree logic) */}
          <Reveal direction="left" className="lg:col-span-7">
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="editorial-card p-7 sm:p-9"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Don&apos;t fill this out: <input name="bot-field" />
                </label>
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[#7B8BA3]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    placeholder="Mathesh M"
                    className="focus-ring w-full rounded-xl border border-stone-200 bg-stone-50/70 px-4 py-3 text-sm text-[#0B1320] placeholder:text-[#7B8BA3] dark:border-[#243550] dark:bg-[#101B2D] dark:text-[#F4F6F9]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[#7B8BA3]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                    placeholder="you@example.com"
                    className="focus-ring w-full rounded-xl border border-stone-200 bg-stone-50/70 px-4 py-3 text-sm text-[#0B1320] placeholder:text-[#7B8BA3] dark:border-[#243550] dark:bg-[#101B2D] dark:text-[#F4F6F9]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[#7B8BA3]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formState.subject}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, subject: e.target.value }))
                  }
                  placeholder="Full-Stack / Software Engineer Opportunity"
                  className="focus-ring w-full rounded-xl border border-stone-200 bg-stone-50/70 px-4 py-3 text-sm text-[#0B1320] placeholder:text-[#7B8BA3] dark:border-[#243550] dark:bg-[#101B2D] dark:text-[#F4F6F9]"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[#7B8BA3]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, message: e.target.value }))
                  }
                  placeholder="Tell me about your team, role, or project..."
                  className="focus-ring w-full resize-none rounded-xl border border-stone-200 bg-stone-50/70 px-4 py-3 text-sm text-[#0B1320] placeholder:text-[#7B8BA3] dark:border-[#243550] dark:bg-[#101B2D] dark:text-[#F4F6F9]"
                />
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <Magnetic>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#E5B869] px-7 py-3.5 text-sm font-semibold text-[#0B1320] transition hover:bg-[#F2D29B] disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {status === "submitting" ? "Sending..." : "Send Message"}
                  </button>
                </Magnetic>

                {status === "success" && (
                  <span className="font-mono text-xs text-[#E5B869]">
                    Thank you — message delivered.
                  </span>
                )}
                {status === "error" && (
                  <span className="font-mono text-xs text-[#F2D29B]">
                    Could not submit locally — works live on Netlify/Formspree,
                    or email directly.
                  </span>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, y: 10, scale: 0.96 }
            }
            className="fixed bottom-6 right-6 z-[80] flex items-center gap-2.5 rounded-full border border-[#243550] bg-[#101B2D] px-5 py-3 text-xs font-medium text-[#F4F6F9] shadow-editorial-md"
          >
            <Check className="h-4 w-4 text-[#E5B869]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
