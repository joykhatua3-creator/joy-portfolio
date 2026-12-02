import { SectionHeading } from "../components/SectionHeading";
import { Timeline } from "../components/Timeline";
import { timelineItems } from "../data/experience";

export function Experience() {
  return (
    <section id="experience" className="section-padding border-t border-[#273449]/70">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Background"
          title="Experience & Education"
          description="Hands-on engineering experience, computer science fundamentals, and continuous technical growth."
        />

        <div className="max-w-3xl">
          <Timeline items={timelineItems} />
        </div>
      </div>
    </section>
  );
}
