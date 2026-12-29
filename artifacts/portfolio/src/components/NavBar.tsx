import { useState, useEffect } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { smoothScrollTo } from "@/lib/utils";
import { Menu, X, Linkedin, Github } from "lucide-react";

const navLinks = [
  { href: "expertise", label: "Expertise" },
  { href: "projects", label: "Projects" },
  { href: "experience", label: "Experience" },
  { href: "about", label: "About" },
  { href: "contact", label: "Contact" },
];

export function NavBar() {
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const ids = ["home", ...navLinks.map((l) => l.href)];
      let current = "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          current = id;
        }
      }
      setActive(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (id: string) => {
    smoothScrollTo(id);
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bg/90 backdrop-blur-md border-b border-border">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => handleNav("home")}
          className="flex items-center gap-2.5 text-text hover:text-accent transition-colors focus-visible:outline-none group"
        >
          <span className="w-8 h-8 rounded-md bg-surface border border-border flex items-center justify-center font-mono text-xs font-semibold text-accent group-hover:border-accent transition-colors">
            AB
          </span>
          <span className="font-heading font-semibold text-sm sm:text-base tracking-tight">
            Ahmed Bourmeche
          </span>
        </button>

        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className={`text-sm font-medium transition-colors relative py-1 ${
                active === link.href
                  ? "text-text after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-accent"
                  : "text-text-muted hover:text-text"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/Bourmeche-Ahmed"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-md flex items-center justify-center text-text-muted hover:text-text hover:bg-surface transition-colors"
            aria-label="GitHub profile"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/ahmed-bourmeche/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-md flex items-center justify-center text-text-muted hover:text-text hover:bg-surface transition-colors"
            aria-label="LinkedIn profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <ThemeToggle />
          <button
            className="md:hidden w-9 h-9 rounded-md flex items-center justify-center text-text-muted hover:text-text hover:bg-surface transition-colors"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-bg px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                active === link.href
                  ? "text-accent bg-accent-soft"
                  : "text-text-muted hover:text-text hover:bg-surface"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
