import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Download, Menu, Terminal, X } from "lucide-react";
import { useActiveSection } from "../hooks/useActiveSection";
import { Button } from "./Button";

const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/";
  const activeSection = useActiveSection(navLinks.map((item) => item.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    if (!isHomePage) {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
      return;
    }

    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "bg-[#0B1120]/90 backdrop-blur-md border-b border-[#273449] shadow-lg shadow-black/20"
          : "bg-[#0B1120]/70 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="container-shell flex items-center justify-between h-16 md:h-[72px]">
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          className="inline-flex items-center gap-2.5 text-[#F1F5F9] font-bold text-lg tracking-tight cursor-pointer min-h-[44px]"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-[#141D2E] border border-[#273449] text-[#63D6A5]">
            <Terminal className="w-5 h-5" />
          </span>
          <span style={{ fontFamily: "var(--font-heading)" }}>
            DEV<span className="text-[#63D6A5]">FOLIO</span>
          </span>
        </button>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = isHomePage && activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`px-3.5 py-2 min-h-[44px] rounded-[10px] text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? "text-[#63D6A5] bg-[#141D2E]"
                    : "text-[#A5B4C8] hover:text-[#F1F5F9] hover:bg-[#141D2E]/60"
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button
            href="/resume.pdf"
            download="Devfolio_Resume.pdf"
            variant="secondary"
            size="sm"
          >
            <Download className="w-4 h-4 text-[#63D6A5]" />
            Resume
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[10px] bg-[#141D2E] border border-[#273449] text-[#F1F5F9] hover:border-[#63D6A5]/50 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#273449] bg-[#0B1120]/98 backdrop-blur-md">
          <nav aria-label="Mobile Navigation" className="container-shell py-4 flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = isHomePage && activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full text-left px-4 py-3 min-h-[44px] rounded-[10px] text-base font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#63D6A5] bg-[#141D2E]"
                      : "text-[#A5B4C8] hover:text-[#F1F5F9] hover:bg-[#141D2E]/60"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#273449]">
              <Button
                href="/resume.pdf"
                download="Devfolio_Resume.pdf"
                variant="primary"
                className="w-full"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
