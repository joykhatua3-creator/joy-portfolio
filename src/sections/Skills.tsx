import { ScrollReveal } from "../components/ScrollReveal";
import { SectionHeading } from "../components/SectionHeading";
import { SkillCard } from "../components/SkillCard";
import { skillGroups } from "../data/skills";

export function Skills() {
  return (
    <section id="skills" className="section-padding scroll-mt-20 border-t border-line/70">
      <div className="container-shell">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Technical Stack"
            title="Skills & Tools"
            description="Practical technologies I use to architect interfaces, backend APIs, data models, and production deployments."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, idx) => (
            <ScrollReveal key={group.id} delay={idx * 0.05} className="h-full">
              <SkillCard group={group} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
