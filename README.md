# 🚀 Mathesh M | Full-Stack Developer & Software Engineer Portfolio

![Next.js](https://img.shields.io/badge/Framework-Next.js_14-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/UI-React_18-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Styling-Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Animation-Framer_Motion-0055FF?style=for-the-badge&logo=framer)
![Netlify](https://img.shields.io/badge/Forms_%26_Hosting-Netlify-00C7B7?style=for-the-badge&logo=netlify)

A modern, editorial **Full-Stack Developer & Software Engineer Portfolio** built with **Next.js 14 (App Router)**, **React 18**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.  
Configured for static site export (`output: "export"`) with centralized typed data, dark/light theme toggling, and static-compatible contact form handling via **Netlify Forms** or **Formspree**.

---

## 🌐 Live Demo

🔗 **[matheshmurugan.netlify.app](https://matheshmurugan.netlify.app/)**

---

## ✨ Features

- 🎨 **Midnight Navy & Warm Amber Editorial UI** — Custom Tailwind design tokens paired with `DM Serif Display`, `Manrope`, and `DM Mono` Google Fonts.
- 🌗 **Dark & Light Mode** — Smooth theme switching powered by `next-themes` (`dark` default).
- 🧭 **Collapsible Sidebar & Mobile Drawer** — Persistent desktop sidebar (`256px` / `80px` saved in `localStorage`), `IntersectionObserver` scroll spy, Projects submenu, and responsive mobile drawer.
- ✨ **Framer Motion Interactions** — Animated monogram preloader, scroll progress bar, subtle cursor glow, magnetic buttons, 3D tilt cards, count-up metrics, and `useReducedMotion` accessibility support.
- 🔍 **Filterable Skills & Project Modals** — Interactive skill category filtering (`All`, `Frontend`, `Backend`, `Testing`, `Tools`) and detailed architecture modals for showcased projects.
- 🧠 **Complete Engineering Showcase** — Hero, About, Skills, Experience, Projects (`Turf Hub`, `Smart Contact Book`, `Developer Portfolio`), DSA & Problem Solving (`150+` LeetCode problems), Education, Certifications, and Contact.
- 📬 **Contact Form & One-Click Copy** — Static-compatible form submission via Netlify Forms (`public/__forms.html`) or Formspree, plus click-to-copy email and phone with toast feedback.
- 📦 **Static Export & SEO Ready** — Pre-rendered static output (`Portfolio/out/`), OpenGraph & Twitter metadata, and Schema.org `Person` JSON-LD structured data.
- 📄 **Resume Download** — Direct PDF download available from both the navigation sidebar and hero section.

---

## 🛠 Tech Stack

### Core & Styling

- **Next.js 14** (App Router, `output: "export"`)
- **React 18**
- **TypeScript** (strict mode)
- **Tailwind CSS**, **PostCSS**, **Autoprefixer**
- **next/font/google** (`DM Serif Display`, `Manrope`, `DM Mono`)

### Animation, UI & Utilities

- **Framer Motion**
- **next-themes**
- **Lucide React** & **React Icons**
- **react-type-animation**
- **react-intersection-observer**

### Forms, Hosting & Quality

- **Netlify Forms** (`public/__forms.html`) / **Formspree**
- **ESLint** (`eslint-config-next`)
- **TypeScript Compiler** (`tsc --noEmit`)

---

## 📁 Project Structure

```text
Mathesh_M/
│
├── Portfolio/                              # Next.js 14 App Router application
│   ├── app/
│   │   ├── globals.css                     # Tailwind directives & custom editorial utilities
│   │   ├── layout.tsx                      # Root layout, Google Fonts, SEO metadata & JSON-LD
│   │   └── page.tsx                        # Main page assembling all portfolio sections
│   │
│   ├── components/
│   │   ├── About.tsx                       # Bio chapters, engineering pillars & stat counters
│   │   ├── Certifications.tsx              # Verified certifications section
│   │   ├── Contact.tsx                     # Contact form (Netlify/Formspree) & copy-to-clipboard
│   │   ├── CursorGlow.tsx                  # Subtle ambient cursor highlight
│   │   ├── Education.tsx                   # Academic history timeline
│   │   ├── Experience.tsx                  # Professional QA & engineering experience timeline
│   │   ├── Footer.tsx                      # Footer links & smooth back-to-top button
│   │   ├── Hero.tsx                        # Hero section, typing roles & profile index card
│   │   ├── Magnetic.tsx                    # Magnetic hover interaction wrapper
│   │   ├── Navbar.tsx                      # Collapsible desktop sidebar, scroll spy & mobile drawer
│   │   ├── PageTransition.tsx              # Page transition container
│   │   ├── Preloader.tsx                   # Initial monogram loading overlay
│   │   ├── ProblemSolving.tsx              # LeetCode & DSA topic breakdown
│   │   ├── Projects.tsx                    # Project cards & interactive architecture modal
│   │   ├── Reveal.tsx                      # Scroll-triggered reveal animation wrappers
│   │   ├── ScrollProgress.tsx              # Top reading/scroll progress bar
│   │   ├── SectionHeading.tsx              # Numbered editorial section headings
│   │   ├── SidebarContext.tsx              # Sidebar collapse state persisted in localStorage
│   │   ├── Skills.tsx                      # Filterable skill discipline cards
│   │   ├── ThemeProvider.tsx               # next-themes provider wrapper
│   │   └── ThemeToggle.tsx                 # Dark/light theme toggle button
│   │
│   ├── data/
│   │   └── portfolio.ts                    # Centralized typed portfolio content & form settings
│   │
│   ├── public/
│   │   ├── projects/                       # Project preview SVGs
│   │   │   ├── portfolio.svg
│   │   │   ├── smart-contact-book.svg
│   │   │   └── turf-hub.svg
│   │   ├── __forms.html                    # Hidden form definition for Netlify Forms detection
│   │   ├── favicon.svg                     # Brand favicon
│   │   ├── Mathesh_software_developer.pdf  # Downloadable resume PDF
│   │   ├── profile.png                     # Primary portrait image
│   │   ├── profile1.jpg                    # Secondary portrait asset
│   │   └── resume.pdf                      # Resume PDF asset
│   │
│   ├── .eslintrc.json
│   ├── .gitignore
│   ├── next.config.js                      # Static export (`output: "export"`) config
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.ts                  # Custom palette, fonts & shadow tokens
│   └── tsconfig.json
│
└── README.md                               # Main repository documentation
```

---

## 🏗 Architecture Flow

```text
Portfolio/data/portfolio.ts (Typed Content & Config)
        ↓
app/layout.tsx (Fonts, SEO Metadata, JSON-LD, ThemeProvider)
        ↓
app/page.tsx (Navbar + Section Components)
        ↓
next build (output: "export") ──▶ Static Bundle (Portfolio/out/)
        ↓
Contact Form Submission ──▶ /__forms.html (Netlify Forms) or Formspree Endpoint
```

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Mathesh-299/Mathesh_M.git
cd Mathesh_M/Portfolio
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Available Scripts

Run inside `Portfolio/`:

| Command             | Description                                               |
| :------------------ | :-------------------------------------------------------- |
| `npm run dev`       | Starts the Next.js development server (uses `.next-dev`)  |
| `npm run build`     | Builds the static production export into `Portfolio/out/` |
| `npm run lint`      | Runs ESLint (`next lint`)                                 |
| `npm run typecheck` | Runs TypeScript type checking (`tsc --noEmit`)            |

---

## ⚙️ Customization & Contact Form Setup

- **Update Portfolio Content:** Edit `Portfolio/data/portfolio.ts` to update identity details, skills, experience, projects, DSA stats, education, certifications, and SEO metadata.
- **Contact Form Provider:** In `Portfolio/data/portfolio.ts` under `contact`:
  - `formProvider: "netlify"` _(default)_ — Works out of the box on Netlify via `Portfolio/public/__forms.html`.
  - `formProvider: "formspree"` — Switch `formProvider` to `"formspree"` and set your `formspreeEndpoint` URL.
- **Deployment (Netlify):**
  - **Base directory:** `Portfolio`
  - **Build command:** `npm run build`
  - **Publish directory:** `Portfolio/out` _(or `out` when base directory is `Portfolio`)_

---

## 📬 Connect

- **GitHub:** [github.com/Mathesh-299](https://github.com/Mathesh-299)
- **LinkedIn:** [linkedin.com/in/matheshm29](https://linkedin.com/in/matheshm29)
- **LeetCode:** [leetcode.com/u/matheshm29](https://leetcode.com/u/matheshm29)
- **Email:** [matheshm2909@gmail.com](mailto:matheshm2909@gmail.com)
