import { Suspense } from "react";
import { About } from "@/components/landing/about";
import { Bookshelf } from "@/components/landing/bookshelf";
import { CardBeamBanner } from "@/components/landing/card-beam-banner";
import { CTA } from "@/components/landing/cta";
import { Experience } from "@/components/landing/experience";
import { Footer } from "@/components/landing/footer";
import { GitHubSection } from "@/components/landing/github-section";
import { Hero } from "@/components/landing/hero";
import { HomeProjectExplorer } from "@/components/landing/home-project-explorer";
import { LabTeaser } from "@/components/landing/lab-teaser";
import { Skills } from "@/components/landing/skills";
import Social from "@/components/landing/social";
import { HomeSectionRail } from "@/components/landing/home-section-rail";
import { GitSkeleton } from "@/components/skeletons/github-skeleton";
import { getEnabledBooks } from "@/config/books";
import { projectsConfig, projectsSectionConfig } from "@/config/projects";
import type { ProjectExplorerItem } from "@/components/project-explorer";

const explorerProjects: ProjectExplorerItem[] = projectsConfig.map(
  (project) => ({
    id: project.id,
    title: project.title,
    subtitle: project.tagline,
    year: project.year,
    description: project.description,
    category: project.category,
    liveUrl: project.liveUrl,
    githubUrl: project.githubUrl,
    image: project.image,
    imageAlt: project.imageAlt,
    enabled: project.enabled,
    order: project.order,
  }),
);

const sections = [
  { id: "hero", label: "Top" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Stack" },
  { id: "about", label: "About" },
  { id: "bookshelf", label: "Books" },
  { id: "lab", label: "Lab" },
  { id: "contact", label: "Contact" },
  { id: "socials", label: "Elsewhere" },
  { id: "github", label: "GitHub" },
];

export default function Home() {
  return (
    <>
      <main
        id="main-content"
        className="relative flex min-h-dvh flex-col gap-y-4 overflow-x-clip border-x bg-background pt-0 xl:overflow-x-visible"
      >
        <div id="hero" className="bg-background scroll-mt-20">
          <CardBeamBanner />
          <Hero />
        </div>

        <div id="projects" className="relative bg-background scroll-mt-20">
          <HomeProjectExplorer
            projects={explorerProjects}
            title={projectsSectionConfig.title}
          />
        </div>

        <div id="experience" className="relative bg-background scroll-mt-20">
          <Experience />
        </div>

        <div id="skills" className="relative bg-background scroll-mt-20">
          <Skills />
        </div>

        <div id="about" className="relative bg-background scroll-mt-20">
          <About />
        </div>

        <div id="bookshelf" className="relative bg-background scroll-mt-20">
          <Bookshelf books={getEnabledBooks()} />
        </div>

        <div id="lab" className="relative bg-background scroll-mt-20">
          <LabTeaser />
        </div>

        <div id="contact" className="relative bg-background scroll-mt-20">
          <CTA />
        </div>

        <div id="socials" className="relative bg-background scroll-mt-20">
          <Social />
        </div>

        <div id="github" className="relative bg-background scroll-mt-20">
          <Suspense fallback={<GitSkeleton />}>
            <GitHubSection />
          </Suspense>
        </div>
      </main>

      <Footer />
      <HomeSectionRail items={sections} />
    </>
  );
}
