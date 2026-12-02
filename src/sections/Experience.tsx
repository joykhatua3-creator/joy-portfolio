import { ScrollReveal } from "../components/ScrollReveal";
import { SectionHeading } from "../components/SectionHeading";
import { Timeline } from "../components/Timeline";
import { timelineItems } from "../data/experience";

export function Experience() {
  return (
    <section id="experience" className="section-padding scroll-mt-20 border-t border-line/70">
      <div className="container-shell">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Background"
            title="Experience & Education"
            description="Hands-on engineering experience, computer science fundamentals, and continuous technical growth."
          />
        </ScrollReveal>

        <div className="max-w-3xl">
          <Timeline items={timelineItems} />
        </div>
      </div>
    </section>
  );
}
