import { Code2, Database, Layers, Sparkles, Wrench } from "lucide-react";
import type { SkillGroup } from "../types/project";

interface SkillCardProps {
  group: SkillGroup;
}

const iconMap: Record<string, typeof Code2> = {
  frontend: Code2,
  backend: Layers,
  database: Database,
  tools: Wrench,
  learning: Sparkles,
};

export function SkillCard({ group }: SkillCardProps) {
  const Icon = iconMap[group.id] ?? Code2;

  return (
    <div className="h-full rounded-[14px] bg-surface border border-line p-6 transition-all duration-200 hover:border-accent/45 hover:bg-elevated/60">
      <div className="flex items-start gap-3.5 mb-4">
        <div className="inline-flex items-center justify-center w-11 h-11 rounded-[10px] bg-page border border-line text-accent shrink-0">
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-ink">{group.title}</h3>
          <p className="text-sm text-muted mt-0.5">{group.subtitle}</p>
        </div>
      </div>

      <ul className="flex flex-wrap gap-2 mt-4">
        {group.skills.map((skill) => (
          <li
            key={skill}
            className="px-3 py-1.5 rounded-[10px] text-sm font-medium bg-page text-ink border border-line"
          >
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
