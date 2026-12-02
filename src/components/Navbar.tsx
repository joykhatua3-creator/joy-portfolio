import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Download, Menu, Moon, Sun, Terminal, X } from "lucide-react";
import { useActiveSection } from "../hooks/useActiveSection";
import { useTheme } from "../hooks/useTheme";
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
  const { theme, toggleTheme } = useTheme();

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

  const themeLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "bg-page/90 backdrop-blur-md border-b border-line shadow-lg shadow-black/10"
          : "bg-page/75 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="container-shell flex items-center justify-between h-16 md:h-[72px]">
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          className="inline-flex items-center gap-2.5 text-ink font-bold text-lg tracking-tight cursor-pointer min-h-[44px]"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-surface border border-line text-accent">
            <Terminal className="w-5 h-5" />
          </span>
          <span style={{ fontFamily: "var(--font-heading)" }}>
            DEV <span className="text-accent">JOY</span>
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
                    ? "text-accent bg-surface"
                    : "text-muted hover:text-ink hover:bg-surface/60"
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            aria-pressed={theme === "light"}
            title={themeLabel}
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[10px] bg-surface border border-line text-muted hover:text-accent hover:border-accent/50 hover:bg-elevated transition-colors cursor-pointer"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <Button
            href="/resume.pdf"
            download="DevJoy_Resume.pdf"
            variant="secondary"
            size="sm"
          >
            <Download className="w-4 h-4 text-accent" />
            Resume
          </Button>
        </div>

        <div className="lg:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            aria-pressed={theme === "light"}
            title={themeLabel}
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[10px] bg-surface border border-line text-muted hover:text-accent hover:border-accent/50 transition-colors cursor-pointer"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[10px] bg-surface border border-line text-ink hover:border-accent/50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-line bg-page/98 backdrop-blur-md">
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
                      ? "text-accent bg-surface"
                      : "text-muted hover:text-ink hover:bg-surface/60"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <div className="pt-3 mt-2 border-t border-line">
              <Button
                href="/resume.pdf"
                download="DevJoy_Resume.pdf"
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
