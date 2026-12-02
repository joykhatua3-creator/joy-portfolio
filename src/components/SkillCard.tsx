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
    <div className="rounded-[14px] bg-[#141D2E] border border-[#273449] p-6 transition-all duration-200 hover:border-[#63D6A5]/45 hover:bg-[#1E293B]/60">
      <div className="flex items-start gap-3.5 mb-4">
        <div className="inline-flex items-center justify-center w-11 h-11 rounded-[10px] bg-[#0B1120] border border-[#273449] text-[#63D6A5] shrink-0">
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-[#F1F5F9]">{group.title}</h3>
          <p className="text-sm text-[#A5B4C8] mt-0.5">{group.subtitle}</p>
        </div>
      </div>

      <ul className="flex flex-wrap gap-2 mt-4">
        {group.skills.map((skill) => (
          <li
            key={skill}
            className="px-3 py-1.5 rounded-[10px] text-sm font-medium bg-[#0B1120] text-[#F1F5F9] border border-[#273449]"
          >
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
