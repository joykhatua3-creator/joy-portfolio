import { ArrowUp, Terminal } from "lucide-react";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#273449] bg-[#0B1120]">
      <div className="container-shell py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2.5 text-[#F1F5F9] font-bold text-lg">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-[10px] bg-[#141D2E] border border-[#273449] text-[#63D6A5]">
              <Terminal className="w-4 h-4" />
            </span>
            <span style={{ fontFamily: "var(--font-heading)" }}>
              DEV<span className="text-[#63D6A5]">FOLIO</span>
            </span>
          </div>
          <p className="mt-2 text-sm text-[#A5B4C8]">
            Full-Stack Developer · Built with React, TypeScript & Tailwind CSS.
          </p>
          <p className="mt-1 text-xs text-[#A5B4C8]/80">
            © {new Date().getFullYear()} DEVFOLIO. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <SocialLinks />
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[10px] bg-[#141D2E] border border-[#273449] text-sm font-medium text-[#F1F5F9] hover:border-[#63D6A5]/50 hover:text-[#63D6A5] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
