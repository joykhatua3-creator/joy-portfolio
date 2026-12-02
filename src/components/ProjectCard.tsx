import { ArrowRight, ExternalLink, Star } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../types/project";
import { GitHubIcon } from "./SocialLinks";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col rounded-[14px] bg-[#141D2E] border border-[#273449] overflow-hidden transition-all duration-200 hover:bg-[#1E293B]/80 hover:border-[#63D6A5]/45 hover:-translate-y-1">
      <Link
        to={`/projects/${project.slug}`}
        className="relative block aspect-video w-full overflow-hidden bg-[#0B1120] border-b border-[#273449]"
      >
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          {project.featured && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#0B1120]/90 text-[#63D6A5] border border-[#63D6A5]/40 backdrop-blur-sm">
              <Star className="w-3 h-3 fill-current" />
              Featured
            </span>
          )}
          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#0B1120]/85 text-[#A5B4C8] border border-[#273449] backdrop-blur-sm">
            {project.category}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-semibold text-[#F1F5F9] group-hover:text-[#63D6A5] transition-colors">
          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="mt-2.5 text-sm sm:text-base text-[#A5B4C8] leading-relaxed flex-1">
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.technologies.slice(0, 5).map((tech) => (
            <li
              key={tech}
              className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#0B1120] text-[#A5B4C8] border border-[#273449]"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 pt-4 border-t border-[#273449] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-[10px] text-sm font-medium text-[#A5B4C8] hover:text-[#F1F5F9] hover:bg-[#0B1120] transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
              Code
            </a>
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-[10px] text-sm font-medium text-[#A5B4C8] hover:text-[#63D6A5] hover:bg-[#0B1120] transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Demo
            </a>
          </div>

          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-[10px] text-sm font-semibold text-[#63D6A5] hover:bg-[#63D6A5]/10 transition-colors"
          >
            Case Study
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
