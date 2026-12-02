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
                ? "bg-accent text-accent-fg font-semibold"
                : "bg-surface text-muted border border-line hover:text-ink hover:border-accent/45"
            }`}
          >
            <span>{category}</span>
            <span
              className={`text-xs px-1.5 py-0.5 rounded-md ${
                isSelected ? "bg-accent-fg/15 text-accent-fg" : "bg-page text-muted"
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
