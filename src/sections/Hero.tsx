import { motion } from "framer-motion";
import { ArrowDownRight, Download, Sparkles } from "lucide-react";
import { Button } from "../components/Button";
import { SocialLinks } from "../components/SocialLinks";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-14 pb-20 md:pt-20 md:pb-24 lg:pt-24 lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#63D6A5]/10 blur-3xl"
      />

      <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141D2E] border border-[#273449] text-xs sm:text-sm font-medium text-[#63D6A5] mb-6">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>Available for Full-Stack Roles & Freelance Projects</span>
          </div>

          <p className="text-base sm:text-lg font-medium text-[#A5B4C8]">
            Hi, I&apos;m <span className="text-[#F1F5F9] font-semibold">Alex Carter</span>
          </p>

          <h1 className="mt-2 text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#F1F5F9] leading-[1.1]">
            Full-Stack Developer{" "}
            <span className="text-[#63D6A5]">building fast, reliable web apps.</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#A5B4C8] leading-relaxed max-w-2xl">
            I design and ship end-to-end products with React, TypeScript, Node.js, and
            PostgreSQL—turning complex product ideas into clean, accessible interfaces and
            well-structured APIs.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button href="#projects" variant="primary" size="lg">
              View Projects
              <ArrowDownRight className="w-4 h-4" />
            </Button>

            <Button
              href="/resume.pdf"
              download="Devfolio_Resume.pdf"
              variant="secondary"
              size="lg"
            >
              <Download className="w-4 h-4 text-[#63D6A5]" />
              Download Resume
            </Button>
          </div>

          <div className="mt-8 pt-6 border-t border-[#273449]/80 flex flex-wrap items-center gap-4">
            <span className="text-sm text-[#A5B4C8]">Connect:</span>
            <SocialLinks />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <div className="rounded-[14px] bg-[#141D2E] border border-[#273449] p-5 sm:p-6 shadow-2xl shadow-black/30">
            <div className="flex items-center justify-between pb-4 border-b border-[#273449]">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-400/80" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                <span className="w-3 h-3 rounded-full bg-[#63D6A5]/80" />
              </div>
              <span className="text-xs font-mono text-[#A5B4C8]">developer.profile.ts</span>
            </div>

            <div className="mt-5 flex items-center gap-4">
              <img
                src="/images/profile.webp"
                alt="Alex Carter developer portrait"
                className="w-20 h-20 rounded-[14px] object-cover border border-[#273449] bg-[#0B1120] shrink-0"
              />
              <div>
                <p className="text-lg font-semibold text-[#F1F5F9]">Alex Carter</p>
                <p className="text-sm text-[#63D6A5]">Full-Stack Engineer</p>
                <p className="text-xs text-[#A5B4C8] mt-1">React · TypeScript · Node.js · SQL</p>
              </div>
            </div>

            <div className="mt-5 rounded-[10px] bg-[#0B1120] border border-[#273449] p-4 font-mono text-xs sm:text-sm text-[#A5B4C8] space-y-1.5 overflow-x-auto">
              <p>
                <span className="text-[#63D6A5]">const</span>{" "}
                <span className="text-[#F1F5F9]">stack</span> = &#123;
              </p>
              <p className="pl-4">
                frontend: <span className="text-[#63D6A5]">&quot;React + TypeScript&quot;</span>,
              </p>
              <p className="pl-4">
                backend: <span className="text-[#63D6A5]">&quot;Node.js + Express&quot;</span>,
              </p>
              <p className="pl-4">
                database: <span className="text-[#63D6A5]">&quot;PostgreSQL &amp; MongoDB&quot;</span>,
              </p>
              <p className="pl-4">
                focus: <span className="text-[#63D6A5]">&quot;Clean UI &amp; Scalable APIs&quot;</span>
              </p>
              <p>&#125;;</p>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-[10px] bg-[#0B1120] border border-[#273449] py-3 px-2">
                <p className="text-xl font-bold text-[#F1F5F9]">7</p>
                <p className="text-xs text-[#A5B4C8]">Projects</p>
              </div>
              <div className="rounded-[10px] bg-[#0B1120] border border-[#273449] py-3 px-2">
                <p className="text-xl font-bold text-[#63D6A5]">3</p>
                <p className="text-xs text-[#A5B4C8]">Featured</p>
              </div>
              <div className="rounded-[10px] bg-[#0B1120] border border-[#273449] py-3 px-2">
                <p className="text-xl font-bold text-[#F1F5F9]">100%</p>
                <p className="text-xs text-[#A5B4C8]">Type-Safe</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
