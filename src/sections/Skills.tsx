import { SectionHeading } from "../components/SectionHeading";
import { SkillCard } from "../components/SkillCard";
import { skillGroups } from "../data/skills";

export function Skills() {
  return (
    <section id="skills" className="section-padding border-t border-[#273449]/70">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Skills & Tools"
          description="Practical technologies I use to architect interfaces, backend APIs, data models, and production deployments."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <SkillCard key={group.id} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
