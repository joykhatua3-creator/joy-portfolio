import { useMemo, useState } from "react";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectFilter } from "../components/ProjectFilter";
import { ScrollReveal } from "../components/ScrollReveal";
import { SectionHeading } from "../components/SectionHeading";
import { projects } from "../data/projects";
import type { ProjectCategory } from "../types/project";

const categories: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Real-Time",
  "Frontend & Analytics",
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const counts = useMemo<Record<ProjectCategory, number>>(
    () => ({
      All: projects.length,
      "Full-Stack": projects.filter((p) => p.category === "Full-Stack").length,
      "Real-Time": projects.filter((p) => p.category === "Real-Time").length,
      "Frontend & Analytics": projects.filter((p) => p.category === "Frontend & Analytics").length,
    }),
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const additionalProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-padding scroll-mt-20 border-t border-line/70">
      <div className="container-shell">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Portfolio Showcase"
            title="Selected Projects"
            description="Seven full-stack and product-focused applications—including three featured case studies—demonstrating auth, databases, real-time sockets, and clean UI."
          />

          <ProjectFilter
            categories={categories}
            activeCategory={activeCategory}
            onSelect={setActiveCategory}
            counts={counts}
          />
        </ScrollReveal>

        {activeCategory === "All" ? (
          <div className="space-y-12">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-5">
                Featured Projects (3)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredProjects.map((project, idx) => (
                  <ScrollReveal key={project.id} delay={idx * 0.06} className="h-full">
                    <ProjectCard project={project} />
                  </ScrollReveal>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted mb-5">
                More Projects (4)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {additionalProjects.map((project, idx) => (
                  <ScrollReveal key={project.id} delay={idx * 0.05} className="h-full">
                    <ProjectCard project={project} />
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => (
              <ScrollReveal key={project.id} delay={idx * 0.05} className="h-full">
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
