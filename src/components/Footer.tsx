import { ArrowUp, Terminal } from "lucide-react";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-line bg-page transition-colors duration-200">
      <div className="container-shell py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2.5 text-ink font-bold text-lg">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-[10px] bg-surface border border-line text-accent">
              <Terminal className="w-4 h-4" />
            </span>
            <span style={{ fontFamily: "var(--font-heading)" }}>
              DEV <span className="text-accent">JOY</span>
            </span>
          </div>
          <p className="mt-2 text-sm text-muted">
            Full-Stack Developer · Built with React, TypeScript &amp; Tailwind CSS.
          </p>
          <p className="mt-1 text-xs text-muted/80">
            © {new Date().getFullYear()} DEV JOY. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <SocialLinks />
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[10px] bg-surface border border-line text-sm font-medium text-ink hover:border-accent/50 hover:text-accent transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
