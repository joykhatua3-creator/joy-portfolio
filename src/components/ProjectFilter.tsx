import type { ProjectCategory } from "../types/project";

interface ProjectFilterProps {
  categories: ProjectCategory[];
  activeCategory: ProjectCategory;
  onSelect: (category: ProjectCategory) => void;
  counts: Record<ProjectCategory, number>;
}

export function ProjectFilter({
  categories,
  activeCategory,
  onSelect,
  counts,
}: ProjectFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="flex flex-wrap items-center gap-2.5 mb-8"
    >
      {categories.map((category) => {
        const isSelected = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(category)}
            className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[10px] text-sm font-medium transition-all duration-200 cursor-pointer ${
              isSelected
                ? "bg-[#63D6A5] text-[#0B1120] font-semibold"
                : "bg-[#141D2E] text-[#A5B4C8] border border-[#273449] hover:text-[#F1F5F9] hover:border-[#63D6A5]/45"
            }`}
          >
            <span>{category}</span>
            <span
              className={`text-xs px-1.5 py-0.5 rounded-md ${
                isSelected ? "bg-[#0B1120]/15 text-[#0B1120]" : "bg-[#0B1120] text-[#A5B4C8]"
              }`}
            >
              {counts[category]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
