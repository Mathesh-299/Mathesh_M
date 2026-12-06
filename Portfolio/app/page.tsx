import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { ProblemSolving } from "@/components/ProblemSolving";
import { Education } from "@/components/Education";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import {
  SidebarContentWrapper,
  SidebarProvider,
} from "@/components/SidebarContext";

export default function HomePage() {
  return (
    <PageTransition>
      <SidebarProvider>
        <a
          href="#main-content"
          className="focus-ring sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-accent-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar />

        <SidebarContentWrapper>
          <main id="main-content" className="relative overflow-x-hidden">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <ProblemSolving />
            <Education />
            <Certifications />
            <Contact />
          </main>

          <Footer />
        </SidebarContentWrapper>
      </SidebarProvider>
    </PageTransition>
  );
}
