import { Download } from "lucide-react";
import { Button } from "../components/Button";
import { ScrollReveal } from "../components/ScrollReveal";
import { SectionHeading } from "../components/SectionHeading";

export function About() {
  return (
    <section id="about" className="section-padding scroll-mt-20 border-t border-line/70">
      <div className="container-shell">
        <ScrollReveal>
          <SectionHeading
            eyebrow="About Me"
            title="Engineering products from database schema to polished UI"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <ScrollReveal className="lg:col-span-5" delay={0.05}>
            <div className="rounded-[14px] bg-surface border border-line p-3">
              <img
                src="/images/profile.webp"
                alt="Dev Joy profile visual"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover rounded-[10px] bg-page"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-7 space-y-5" delay={0.1}>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              I am a Computer Science graduate and Full-Stack Developer passionate about building
              software that feels effortless to use and stays maintainable under the hood. My
              journey started with crafting responsive interfaces and quickly expanded into
              designing REST APIs, relational databases, and real-time WebSocket systems.
            </p>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Whether implementing transactional checkout flows, drag-and-drop task workspaces, or
              accessible component libraries, I care deeply about type safety, predictable state
              management, and clean deployment workflows. My goal is to join a product-focused
              engineering team—or partner with freelance clients—where I can contribute across the
              entire stack and ship measurable value.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-[14px] bg-surface border border-line p-4">
                <p className="text-xs uppercase tracking-wider text-accent font-semibold">
                  Core Focus
                </p>
                <p className="mt-1 text-sm sm:text-base text-ink font-medium">
                  React, TypeScript, Node.js &amp; PostgreSQL
                </p>
              </div>
              <div className="rounded-[14px] bg-surface border border-line p-4">
                <p className="text-xs uppercase tracking-wider text-accent font-semibold">
                  Education &amp; Goal
                </p>
                <p className="mt-1 text-sm sm:text-base text-ink font-medium">
                  B.Tech CS · Seeking Full-Stack Roles
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Button href="/resume.pdf" download="DevJoy_Resume.pdf" variant="secondary">
                <Download className="w-4 h-4 text-accent" />
                Download Full Resume
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
