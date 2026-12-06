"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  ChevronDown,
  ChevronLeft,
  Code2,
  Cpu,
  Download,
  FolderGit2,
  GraduationCap,
  Home,
  Mail,
  Menu,
  User,
  X,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { portfolioData } from "@/data/portfolio";
import { useSidebar } from "./SidebarContext";
import { ThemeToggle } from "./ThemeToggle";

const navIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  hero: Home,
  about: User,
  skills: Cpu,
  experience: Briefcase,
  projects: FolderGit2,
  "problem-solving": Code2,
  education: GraduationCap,
  contact: Mail,
};

function SidebarTooltip({
  label,
  show,
  visible,
}: {
  label: string;
  show: boolean;
  visible: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {show && visible && (
        <motion.span
          role="tooltip"
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, x: -6, scale: 0.96 }
          }
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={
            prefersReducedMotion
              ? undefined
              : { opacity: 0, x: -4, scale: 0.96 }
          }
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="pointer-events-none absolute left-[calc(100%+14px)] top-1/2 z-[70] -translate-y-1/2 whitespace-nowrap rounded-lg border border-[#243550] bg-[#101B2D] px-3 py-1.5 font-mono text-[11px] font-medium tracking-wide text-[#F4F6F9] shadow-editorial-md"
        >
          <span
            aria-hidden="true"
            className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border-b border-l border-[#243550] bg-[#101B2D]"
          />
          {label}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const { isCollapsed, toggleCollapsed, mobileOpen, setMobileOpen } =
    useSidebar();

  const [activeId, setActiveId] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [projectsSubmenuOpen, setProjectsSubmenuOpen] = useState(false);

  const { identity, navigation, projects } = portfolioData;
  const sidebarItems = [
    { label: "Home", href: "#hero", id: "hero" },
    ...navigation,
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll spy with IntersectionObserver
  useEffect(() => {
    const sectionIds = [
      "hero",
      ...portfolioData.navigation.map((item) => item.id),
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -50% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Close mobile drawer on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setMobileOpen]);

  const handleMobileNavClick = () => {
    setMobileOpen(false);
  };

  const sidebarTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <>
      {/* Tablet & Desktop Collapsible Left Sidebar (md+) */}
      <motion.aside
        aria-label="Primary Sidebar Navigation"
        initial={false}
        animate={{ width: isCollapsed ? 80 : 256 }}
        transition={sidebarTransition}
        className="fixed inset-y-0 left-0 z-50 hidden flex-col justify-between border-r border-stone-200 bg-[#F6F7F9]/90 py-7 backdrop-blur-xl dark:border-[#243550] dark:bg-[#0B1320]/90 md:flex"
      >
        {/* Edge Collapse / Expand Toggle Button */}
        <button
          type="button"
          onClick={toggleCollapsed}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!isCollapsed}
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="focus-ring absolute -right-3.5 top-8 z-20 flex h-7 w-7 items-center justify-center rounded-full border border-stone-300 bg-white text-[#0B1320] shadow-sm transition hover:border-[#9F6B1E] hover:text-[#9F6B1E] dark:border-[#243550] dark:bg-[#152238] dark:text-[#A8B5C8] dark:hover:border-[#E5B869] dark:hover:text-[#E5B869]"
        >
          <motion.span
            animate={{ rotate: isCollapsed ? 180 : 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
            }
            className="flex items-center justify-center"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </motion.span>
        </button>

        {/* Top Brand + Nav Links */}
        <div
          className={`flex min-h-0 flex-1 flex-col ${
            isCollapsed ? "px-3" : "px-5"
          }`}
        >
          {/* Brand Header */}
          <div
            className="relative"
            onMouseEnter={() => setHoveredItem("brand")}
            onMouseLeave={() => setHoveredItem(null)}
          >
            <a
              href="#hero"
              onFocus={() => setHoveredItem("brand")}
              onBlur={() => setHoveredItem(null)}
              aria-label={`${identity.name} Home`}
              className={`focus-ring group flex items-center rounded-xl p-1 transition-all ${
                isCollapsed ? "justify-center" : "gap-3"
              }`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#243550] bg-[#152238] font-heading text-base tracking-wide text-[#E5B869] transition-colors duration-200 group-hover:border-[#E5B869]">
                {identity.initials}
              </span>

              <AnimatePresence initial={false}>
                {!isCollapsed && (
                  <motion.div
                    key="brand-text"
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: -8 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, x: -8 }
                    }
                    transition={{ duration: 0.2 }}
                    className="min-w-0 overflow-hidden whitespace-nowrap"
                  >
                    <div className="truncate font-heading text-lg leading-tight text-[#0B1320] dark:text-[#F4F6F9]">
                      {identity.name}
                    </div>
                    <div className="truncate font-mono text-[10px] uppercase tracking-[0.18em] text-[#7B8BA3]">
                      Software Dev
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </a>

            <SidebarTooltip
              label={identity.name}
              show={isCollapsed}
              visible={hoveredItem === "brand"}
            />
          </div>

          <div className="editorial-divider my-6" />

          {/* Dynamic Vertical Navigation */}
          <nav
            aria-label="Section links"
            className="flex-1 overflow-y-auto overflow-x-visible pr-0.5 [scrollbar-width:none]"
          >
            <ul className="space-y-1.5">
              {sidebarItems.map((item) => {
                const isActive = activeId === item.id;
                const Icon = navIconMap[item.id] || Code2;
                const isProjects = item.id === "projects";

                return (
                  <li key={item.id} className="relative">
                    <div
                      className="relative flex items-center"
                      onMouseEnter={() => setHoveredItem(item.id)}
                      onMouseLeave={() => setHoveredItem(null)}
                    >
                      <a
                        href={item.href}
                        onFocus={() => setHoveredItem(item.id)}
                        onBlur={() => setHoveredItem(null)}
                        aria-label={item.label}
                        className={`focus-ring group relative flex h-10 items-center rounded-xl text-sm font-medium transition-colors ${
                          isCollapsed
                            ? "mx-auto w-10 justify-center px-0"
                            : "w-full gap-3 px-3.5"
                        } ${
                          isActive
                            ? "text-[#0B1320] dark:text-[#E5B869]"
                            : "text-stone-600 hover:bg-stone-200/70 hover:text-[#0B1320] dark:text-[#A8B5C8] dark:hover:bg-[#152238]/70 dark:hover:text-[#F4F6F9]"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="sidebar-active-pill"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : { type: "spring", stiffness: 360, damping: 32 }
                            }
                            className="absolute inset-0 -z-10 rounded-xl border border-[#9F6B1E]/30 bg-[#E5B869]/15 dark:border-[#243550] dark:bg-[#1C2C47]"
                          >
                            <span
                              aria-hidden="true"
                              className="absolute bottom-2 left-0 top-2 w-[2px] rounded-full bg-[#9F6B1E] dark:bg-[#E5B869]"
                            />
                          </motion.span>
                        )}

                        <Icon
                          className={`h-[17px] w-[17px] shrink-0 transition-colors duration-200 ${
                            isActive
                              ? "text-[#9F6B1E] dark:text-[#E5B869]"
                              : "text-stone-500 group-hover:text-[#9F6B1E] dark:text-[#7B8BA3] dark:group-hover:text-[#F2D29B]"
                          }`}
                        />

                        <AnimatePresence initial={false}>
                          {!isCollapsed && (
                            <motion.span
                              key={`label-${item.id}`}
                              initial={
                                prefersReducedMotion
                                  ? false
                                  : { opacity: 0, x: -6 }
                              }
                              animate={{ opacity: 1, x: 0 }}
                              exit={
                                prefersReducedMotion
                                  ? undefined
                                  : { opacity: 0, x: -6 }
                              }
                              transition={{ duration: 0.18 }}
                              className="flex-1 truncate whitespace-nowrap tracking-wide"
                            >
                              {item.label}
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </a>

                      {/* Interactive submenu toggle on Projects when expanded */}
                      {isProjects && !isCollapsed && (
                        <button
                          type="button"
                          onClick={() =>
                            setProjectsSubmenuOpen((prev) => !prev)
                          }
                          aria-label={
                            projectsSubmenuOpen
                              ? "Collapse projects submenu"
                              : "Expand projects submenu"
                          }
                          aria-expanded={projectsSubmenuOpen}
                          className="focus-ring absolute right-2 flex h-7 w-7 items-center justify-center rounded-lg text-[#7B8BA3] transition hover:bg-[#152238] hover:text-[#E5B869]"
                        >
                          <motion.span
                            animate={{ rotate: projectsSubmenuOpen ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ChevronDown className="h-3.5 w-3.5" />
                          </motion.span>
                        </button>
                      )}

                      <SidebarTooltip
                        label={item.label}
                        show={isCollapsed}
                        visible={hoveredItem === item.id}
                      />
                    </div>

                    {/* Projects Submenu (Expanded mode only) */}
                    <AnimatePresence initial={false}>
                      {isProjects && !isCollapsed && projectsSubmenuOpen && (
                        <motion.ul
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: "auto" }}
                          exit={
                            prefersReducedMotion
                              ? undefined
                              : { opacity: 0, height: 0 }
                          }
                          transition={{ duration: 0.22, ease: "easeInOut" }}
                          className="mt-1 ml-5 space-y-1 overflow-hidden border-l border-stone-200 pl-3 dark:border-[#243550]"
                        >
                          {projects.map((proj) => (
                            <li key={proj.id}>
                              <a
                                href="#projects"
                                className="focus-ring flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-stone-600 transition hover:text-[#9F6B1E] dark:text-[#A8B5C8] dark:hover:text-[#E5B869]"
                              >
                                <span className="h-1 w-1 rounded-full bg-[#E5B869]" />
                                <span className="truncate">{proj.title}</span>
                              </a>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Bottom Resume CTA, Socials & Theme Toggle */}
        <div
          className={`mt-4 space-y-3.5 ${isCollapsed ? "px-3" : "px-5"}`}
        >
          <div
            className="relative"
            onMouseEnter={() => setHoveredItem("resume")}
            onMouseLeave={() => setHoveredItem(null)}
          >
            <a
              href={identity.resumeUrl}
              download
              onFocus={() => setHoveredItem("resume")}
              onBlur={() => setHoveredItem(null)}
              aria-label="Download Resume"
              className={`focus-ring flex items-center justify-center rounded-xl border border-[#E5B869]/40 bg-[#E5B869] text-xs font-semibold tracking-wide text-[#0B1320] transition hover:bg-[#F2D29B] ${
                isCollapsed
                  ? "mx-auto h-10 w-10 px-0"
                  : "w-full gap-2 px-4 py-2.5"
              }`}
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              <AnimatePresence initial={false}>
                {!isCollapsed && (
                  <motion.span
                    key="resume-label"
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, width: 0 }
                    }
                    animate={{ opacity: 1, width: "auto" }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, width: 0 }
                    }
                    transition={{ duration: 0.18 }}
                    className="overflow-hidden whitespace-nowrap"
                  >
                    Resume CV
                  </motion.span>
                )}
              </AnimatePresence>
            </a>

            <SidebarTooltip
              label="Download Resume"
              show={isCollapsed}
              visible={hoveredItem === "resume"}
            />
          </div>

          <div
            className={`border-t border-stone-200 pt-3.5 dark:border-[#243550] ${
              isCollapsed
                ? "flex flex-col items-center gap-2"
                : "flex items-center justify-between gap-2"
            }`}
          >
            {!isCollapsed && (
              <div className="flex items-center gap-1.5">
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
              </div>
            )}

            <div
              className="relative"
              onMouseEnter={() => setHoveredItem("theme")}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <ThemeToggle />
              <SidebarTooltip
                label="Toggle Theme"
                show={isCollapsed}
                visible={hoveredItem === "theme"}
              />
            </div>
          </div>
        </div>
      </motion.aside>

      {/* Mobile Top Navbar (< md) */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 md:hidden ${
          scrolled
            ? "border-b border-stone-200 bg-[#F6F7F9]/90 py-3 backdrop-blur-xl dark:border-[#243550] dark:bg-[#0B1320]/90"
            : "bg-transparent py-4"
        }`}
      >
        <nav
          aria-label="Mobile Navigation"
          className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6"
        >
          <a
            href="#hero"
            className="focus-ring group flex items-center gap-2.5 rounded-lg py-1"
            aria-label={`${identity.name} Home`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#243550] bg-[#152238] font-heading text-sm text-[#E5B869]">
              {identity.initials}
            </span>
            <span className="font-heading text-lg tracking-tight text-[#0B1320] dark:text-[#F4F6F9]">
              {identity.name}
            </span>
          </a>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen
                  ? "Close navigation drawer"
                  : "Open navigation drawer"
              }
              aria-expanded={mobileOpen}
              aria-controls="mobile-sidebar-drawer"
              className="focus-ring editorial-pill flex h-9 w-9 items-center justify-center text-[#0B1320] dark:text-[#F4F6F9]"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Slide-Over Sidebar Drawer (< md) */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[60] md:hidden">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#0B1320]/75 backdrop-blur-sm"
            />

            <motion.aside
              id="mobile-sidebar-drawer"
              aria-label="Mobile Sidebar Navigation"
              initial={prefersReducedMotion ? false : { x: "-100%" }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? undefined : { x: "-100%" }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
              }
              className="relative flex h-full w-[276px] max-w-[85vw] flex-col justify-between border-r border-stone-200 bg-[#F6F7F9] p-5 shadow-editorial-md dark:border-[#243550] dark:bg-[#0B1320]"
            >
              <div className="flex min-h-0 flex-1 flex-col">
                <div className="flex items-center justify-between">
                  <a
                    href="#hero"
                    onClick={handleMobileNavClick}
                    className="flex items-center gap-2.5"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#243550] bg-[#152238] font-heading text-sm text-[#E5B869]">
                      {identity.initials}
                    </span>
                    <div>
                      <div className="font-heading text-base text-[#0B1320] dark:text-[#F4F6F9]">
                        {identity.name}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7B8BA3]">
                        Software Dev
                      </div>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation drawer"
                    className="focus-ring editorial-pill flex h-8 w-8 items-center justify-center text-[#7B8BA3]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="editorial-divider my-5" />

                <nav className="flex-1 overflow-y-auto">
                  <ul className="space-y-1">
                    {sidebarItems.map((item, idx) => {
                      const isActive = activeId === item.id;
                      const Icon = navIconMap[item.id] || Code2;
                      return (
                        <motion.li
                          key={item.id}
                          initial={
                            prefersReducedMotion ? false : { opacity: 0, x: -12 }
                          }
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: prefersReducedMotion ? 0 : idx * 0.03,
                          }}
                        >
                          <a
                            href={item.href}
                            onClick={handleMobileNavClick}
                            className={`focus-ring flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                              isActive
                                ? "border border-[#243550] bg-[#1C2C47] text-[#E5B869]"
                                : "text-stone-700 hover:bg-stone-200/60 dark:text-[#A8B5C8] dark:hover:bg-[#152238]/60"
                            }`}
                          >
                            <Icon className="h-4 w-4 shrink-0" />
                            <span>{item.label}</span>
                          </a>
                        </motion.li>
                      );
                    })}
                  </ul>
                </nav>
              </div>

              <div className="space-y-3 border-t border-stone-200 pt-4 dark:border-[#243550]">
                <a
                  href={identity.resumeUrl}
                  download
                  onClick={handleMobileNavClick}
                  className="focus-ring flex w-full items-center justify-center gap-2 rounded-xl bg-[#E5B869] px-4 py-2.5 text-xs font-semibold text-[#0B1320] transition hover:bg-[#F2D29B]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Resume
                </a>

                <div className="flex items-center justify-center gap-2">
                  <a
                    href={identity.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="focus-ring editorial-pill flex h-9 w-9 items-center justify-center"
                  >
                    <FaGithub className="h-4 w-4" />
                  </a>
                  <a
                    href={identity.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="focus-ring editorial-pill flex h-9 w-9 items-center justify-center"
                  >
                    <FaLinkedinIn className="h-4 w-4" />
                  </a>
                  <a
                    href={identity.socials.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LeetCode"
                    className="focus-ring editorial-pill flex h-9 w-9 items-center justify-center"
                  >
                    <SiLeetcode className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
