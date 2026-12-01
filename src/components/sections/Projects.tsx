"use client";

import { projects, projectsByCompany } from "@/lib/data/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { ProjectCard } from "./ProjectCard";

export const Projects = () => {
  const companies = Object.keys(projectsByCompany);
  let globalIndex = -1;

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      <SectionBackdrop ghost="WORK" ghostAlign="right" glow="tr" glowTone="a" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10 z-[1]">
        <SectionHeading
          eyebrow="03 · Projects"
          title={`${projects.length} projects, shipped.`}
          description="Client and product work from the last few years. Previews pull live from each site, so what you see is what's actually running. Scroll sideways to browse each company."
        />
      </div>

      <div className="relative mt-16 space-y-16 z-[1]">
        {companies.map((company) => {
          const list = projectsByCompany[company];
          return (
            <div key={company}>
              <div className="mx-auto max-w-7xl px-6 md:px-10 mb-6 flex items-baseline gap-4">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
                  {company}
                </h3>
                <span className="text-xs text-muted/60">
                  {list.length} {list.length === 1 ? "project" : "projects"}
                </span>
                <div className="h-px flex-1 bg-gradient-to-r from-foreground/10 to-transparent" />
              </div>

              <div className="relative">
                <div
                  className="flex gap-5 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-px-6 md:scroll-px-10 px-6 md:px-10 pb-4 [scrollbar-width:thin]"
                  style={{ scrollbarColor: "var(--border) transparent" }}
                >
                  {list.map((p) => {
                    globalIndex += 1;
                    return (
                      <div
                        key={p.id}
                        className="snap-start shrink-0 w-[85vw] sm:w-[60vw] md:w-[420px] lg:w-[440px]"
                      >
                        <ProjectCard project={p} index={globalIndex} />
                      </div>
                    );
                  })}
                  <div className="shrink-0 w-6 md:w-10" aria-hidden />
                </div>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-24 bg-gradient-to-l from-background to-transparent"
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
