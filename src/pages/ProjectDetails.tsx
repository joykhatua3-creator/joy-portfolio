import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Lightbulb,
  Wrench,
} from "lucide-react";
import { Button } from "../components/Button";
import { GitHubIcon } from "../components/SocialLinks";
import { projects } from "../data/projects";

export function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0 });
    document.title = project
      ? `${project.title} | DEVFOLIO Case Study`
      : "Project Not Found | DEVFOLIO";
  }, [project]);

  if (!project) {
    return (
      <main className="section-padding">
        <div className="container-shell max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#63D6A5]">
            Case Study Not Found
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-[#F1F5F9]">
            We couldn&apos;t find that project.
          </h1>
          <p className="mt-4 text-[#A5B4C8]">
            The project slug may have changed or doesn&apos;t exist in the portfolio showcase.
          </p>
          <div className="mt-8">
            <Button to="/" variant="primary">
              <ArrowLeft className="w-4 h-4" />
              Back to Portfolio
            </Button>
          </div>
        </div>
      </main>
    );
  }

  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  return (
    <main className="py-12 md:py-16 lg:py-20">
      <div className="container-shell max-w-4xl">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[#A5B4C8] hover:text-[#63D6A5] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Projects
        </Link>

        <div className="flex flex-wrap items-center gap-2.5 mb-4">
          {project.featured && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#63D6A5]/15 text-[#63D6A5] border border-[#63D6A5]/40">
              Featured Case Study
            </span>
          )}
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#141D2E] text-[#A5B4C8] border border-[#273449]">
            {project.category}
          </span>
          <span className="text-xs sm:text-sm text-[#A5B4C8]">
            {project.role} · {project.timeline}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F1F5F9] leading-tight">
          {project.title}
        </h1>

        <p className="mt-4 text-base sm:text-lg text-[#A5B4C8] leading-relaxed">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
          >
            <ExternalLink className="w-4 h-4" />
            Live Demo
          </Button>
          <Button
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
          >
            <GitHubIcon className="w-4 h-4" />
            Source Code
          </Button>
        </div>

        <div className="mt-8 rounded-[14px] overflow-hidden border border-[#273449] bg-[#141D2E]">
          <img
            src={project.image}
            alt={`${project.title} case study preview`}
            className="w-full aspect-video object-cover bg-[#0B1120]"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="rounded-[14px] bg-[#141D2E] border border-[#273449] p-6">
            <h2 className="text-xl font-semibold text-[#F1F5F9] mb-3">The Problem</h2>
            <p className="text-sm sm:text-base text-[#A5B4C8] leading-relaxed">
              {project.problem}
            </p>
          </section>

          <section className="rounded-[14px] bg-[#141D2E] border border-[#273449] p-6">
            <h2 className="text-xl font-semibold text-[#F1F5F9] mb-3">The Solution</h2>
            <p className="text-sm sm:text-base text-[#A5B4C8] leading-relaxed">
              {project.solution}
            </p>
          </section>
        </div>

        <section className="mt-6 rounded-[14px] bg-[#141D2E] border border-[#273449] p-6">
          <h2 className="text-xl font-semibold text-[#F1F5F9] mb-4">Core Features</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm sm:text-base text-[#A5B4C8]">
                <CheckCircle2 className="w-5 h-5 text-[#63D6A5] shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="rounded-[14px] bg-[#141D2E] border border-[#273449] p-6">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-[#F1F5F9] mb-4">
              <Wrench className="w-5 h-5 text-[#63D6A5]" />
              Technical Decisions
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-[#A5B4C8]">
              {project.technicalDecisions.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#63D6A5] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-[14px] bg-[#141D2E] border border-[#273449] p-6">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-[#F1F5F9] mb-4">
              <Lightbulb className="w-5 h-5 text-[#63D6A5]" />
              Lessons Learned
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-[#A5B4C8]">
              {project.lessonsLearned.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#63D6A5] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-6 rounded-[14px] bg-[#141D2E] border border-[#273449] p-6">
          <h2 className="text-lg font-semibold text-[#F1F5F9] mb-3">Technology Stack</h2>
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="px-3 py-1.5 rounded-[10px] text-sm font-medium bg-[#0B1120] text-[#F1F5F9] border border-[#273449]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        <nav
          aria-label="Case study pagination"
          className="mt-10 pt-8 border-t border-[#273449] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
        >
          {prevProject ? (
            <Button to={`/projects/${prevProject.slug}`} variant="secondary">
              <ArrowLeft className="w-4 h-4" />
              {prevProject.title}
            </Button>
          ) : (
            <div />
          )}

          {nextProject && (
            <Button to={`/projects/${nextProject.slug}`} variant="secondary">
              {nextProject.title}
              <ArrowRight className="w-4 h-4" />
            </Button>
          )}
        </nav>
      </div>
    </main>
  );
}
