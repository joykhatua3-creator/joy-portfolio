import { Award, Briefcase, GraduationCap } from "lucide-react";
import type { TimelineItem } from "../types/project";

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
    <div className="relative space-y-6 before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-px before:bg-[#273449]">
      {items.map((item) => {
        const meta = typeMeta[item.type];
        const Icon = meta.icon;

        return (
          <article key={item.id} className="relative pl-14">
            <div className="absolute left-0 top-1 flex items-center justify-center w-10 h-10 rounded-[10px] bg-[#141D2E] border border-[#273449] text-[#63D6A5]">
              <Icon className="w-4 h-4" />
            </div>

            <div className="rounded-[14px] bg-[#141D2E] border border-[#273449] p-5 sm:p-6 hover:border-[#63D6A5]/40 transition-colors">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#63D6A5]/10 text-[#63D6A5] border border-[#63D6A5]/30">
                  {meta.label}
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#A5B4C8]">
                  {item.period} · {item.location}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-semibold text-[#F1F5F9]">{item.title}</h3>
              <p className="text-sm font-medium text-[#63D6A5] mt-0.5">{item.organization}</p>

              <p className="mt-3 text-sm sm:text-base text-[#A5B4C8] leading-relaxed">
                {item.description}
              </p>

              {item.highlights.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-sm text-[#A5B4C8]">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#63D6A5] shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
