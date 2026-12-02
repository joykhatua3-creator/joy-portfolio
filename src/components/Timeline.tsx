import { Award, Briefcase, GraduationCap } from "lucide-react";
import type { TimelineItem } from "../types/project";
import { ScrollReveal } from "./ScrollReveal";

interface TimelineProps {
  items: TimelineItem[];
}

const typeMeta: Record<
  TimelineItem["type"],
  { label: string; icon: typeof Briefcase }
> = {
  experience: { label: "Experience", icon: Briefcase },
  education: { label: "Education", icon: GraduationCap },
  certification: { label: "Certification", icon: Award },
};

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative space-y-6 before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-px before:bg-line">
      {items.map((item, idx) => {
        const meta = typeMeta[item.type];
        const Icon = meta.icon;

        return (
          <ScrollReveal key={item.id} delay={idx * 0.06}>
            <article className="relative pl-14">
              <div className="absolute left-0 top-1 flex items-center justify-center w-10 h-10 rounded-[10px] bg-surface border border-line text-accent">
                <Icon className="w-4 h-4" />
              </div>

              <div className="rounded-[14px] bg-surface border border-line p-5 sm:p-6 hover:border-accent/40 transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-accent/10 text-accent border border-accent/30">
                    {meta.label}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-muted">
                    {item.period} · {item.location}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-semibold text-ink">{item.title}</h3>
                <p className="text-sm font-medium text-accent mt-0.5">{item.organization}</p>

                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  {item.description}
                </p>

                {item.highlights.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-sm text-muted">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          </ScrollReveal>
        );
      })}
    </div>
  );
}
