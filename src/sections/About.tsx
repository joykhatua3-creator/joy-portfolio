import { Download } from "lucide-react";
import { Button } from "../components/Button";
import { SectionHeading } from "../components/SectionHeading";

export function About() {
  return (
    <section id="about" className="section-padding border-t border-[#273449]/70">
      <div className="container-shell">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering products from database schema to polished UI"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-[14px] bg-[#141D2E] border border-[#273449] p-3">
              <img
                src="/images/profile.webp"
                alt="Developer profile portrait"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover rounded-[10px] bg-[#0B1120]"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-base sm:text-lg text-[#A5B4C8] leading-relaxed">
              I am a Computer Science graduate and Full-Stack Developer passionate about building
              software that feels effortless to use and stays maintainable under the hood. My
              journey started with crafting responsive interfaces and quickly expanded into
              designing REST APIs, relational databases, and real-time WebSocket systems.
            </p>
            <p className="text-base sm:text-lg text-[#A5B4C8] leading-relaxed">
              Whether implementing transactional checkout flows, drag-and-drop task workspaces, or
              accessible component libraries, I care deeply about type safety, predictable state
              management, and clean deployment workflows. My goal is to join a product-focused
              engineering team—or partner with freelance clients—where I can contribute across the
              entire stack and ship measurable value.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-[14px] bg-[#141D2E] border border-[#273449] p-4">
                <p className="text-xs uppercase tracking-wider text-[#63D6A5] font-semibold">
                  Core Focus
                </p>
                <p className="mt-1 text-sm sm:text-base text-[#F1F5F9] font-medium">
                  React, TypeScript, Node.js & PostgreSQL
                </p>
              </div>
              <div className="rounded-[14px] bg-[#141D2E] border border-[#273449] p-4">
                <p className="text-xs uppercase tracking-wider text-[#63D6A5] font-semibold">
                  Education & Goal
                </p>
                <p className="mt-1 text-sm sm:text-base text-[#F1F5F9] font-medium">
                  B.Tech CS · Seeking Full-Stack Roles
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Button href="/resume.pdf" download="Devfolio_Resume.pdf" variant="secondary">
                <Download className="w-4 h-4 text-[#63D6A5]" />
                Download Full Resume
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
