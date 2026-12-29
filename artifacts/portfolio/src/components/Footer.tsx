import { smoothScrollTo } from "@/lib/utils";

const links = [
  { label: "Expertise", id: "expertise" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border py-10 bg-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <button
              onClick={() => smoothScrollTo("home")}
              className="font-heading font-semibold text-base text-text hover:text-accent transition-colors"
            >
              Ahmed Bourmeche
            </button>
            <p className="text-xs text-text-muted mt-0.5">
              Embedded Systems &amp; Electronics Engineer · INSAT (2022–2027)
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => smoothScrollTo(l.id)}
                className="text-xs sm:text-sm text-text-muted hover:text-text transition-colors"
              >
                {l.label}
              </button>
            ))}
          </nav>

          <p className="text-xs text-text-muted font-mono">
            © {new Date().getFullYear()} Ahmed Bourmeche
          </p>
        </div>
      </div>
    </footer>
  );
}
