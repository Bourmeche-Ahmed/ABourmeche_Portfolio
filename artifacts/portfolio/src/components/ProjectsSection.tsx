import { useState, useMemo, useEffect } from "react";
import { Search, X, ArrowUpRight, CheckCircle2, Wrench, AlertTriangle } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { ProjectImage } from "./ProjectImage";
import { getAssetPath } from "@/lib/paths";
import {
  featuredProjects,
  additionalProjects,
  type Project,
} from "@/data/projects";

const ALL = "All";
const ADDITIONAL_CATEGORIES = [
  "Hardware / PCB Design",
  "Embedded Systems / Robotics",
  "Control Systems / Simulation",
  "Robotics / AI",
  "Real-time / Control",
  "IIoT / Analytics",
  "Computer Vision / HCI",
  "Web Apps",
  "Browser Extension",
  "Experimental",
] as const;

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<string>(ALL);
  const [search, setSearch] = useState("");
  const [showAllAdditional, setShowAllAdditional] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);

  const availableCategories = useMemo(() => {
    const present = new Set(additionalProjects.map((p) => p.category));
    return ADDITIONAL_CATEGORIES.filter((c) => present.has(c));
  }, []);

  const filteredAdditional = useMemo(() => {
    return additionalProjects.filter((p) => {
      const matchCat = activeCategory === ALL || p.category === activeCategory;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.techBadges.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  useEffect(() => {
    if (activeCategory !== ALL || search.trim() !== "") {
      setShowAllAdditional(true);
    }
  }, [activeCategory, search]);

  const visibleAdditional = showAllAdditional
    ? filteredAdditional
    : filteredAdditional.slice(0, 6);

  return (
    <section id="projects" className="py-16 sm:py-20 border-b border-border bg-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* ================= FEATURED ENGINEERING PROJECTS ================= */}
        <SectionHeader
          eyebrow="Featured Engineering Projects"
          title="Flagship Hardware, Firmware & Robotics Work"
          subtitle="Three end-to-end projects demonstrating multidisciplinary capability across PCB design, bare-metal firmware, autonomous navigation, and industrial edge communication."
        />

        <div className="space-y-8">
          {featuredProjects.map((project, index) => {
            const coverFile = project.cover || project.gallery?.[0]?.file;
            const coverSrc = coverFile
              ? getAssetPath(`projects/${project.id}/${coverFile}`)
              : undefined;
            const expectedCoverPath = coverFile
              ? `public/projects/${project.id}/${coverFile}`
              : undefined;
            const isEven = index % 2 === 1;

            return (
              <article
                key={project.id}
                onClick={() => setSelected(project)}
                className="group rounded-lg border border-border bg-surface overflow-hidden shadow-card hover:border-accent/60 transition-colors cursor-pointer"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Visual / Blueprint Column */}
                  <div
                    className={`lg:col-span-5 relative bg-bg-alt border-b lg:border-b-0 border-border min-h-[220px] lg:min-h-full ${
                      isEven ? "lg:order-2 lg:border-l" : "lg:border-r"
                    }`}
                  >
                    <div className="w-full h-full aspect-[16/10] lg:aspect-auto">
                      <ProjectImage
                        src={coverSrc}
                        alt={project.title}
                        category={project.category}
                        fit="cover"
                        isCover
                        expectedPath={expectedCoverPath}
                        imgClassName="motion-safe:group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-bg/90 backdrop-blur-sm border border-border font-mono text-[11px] font-semibold text-accent">
                      0{index + 1} · {project.category}
                    </span>
                  </div>

                  {/* Structured Case-Study Content Column */}
                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-text-muted mb-1.5">
                        {project.year && <span>{project.year}</span>}
                        {project.role && (
                          <>
                            <span className="text-border">|</span>
                            <span>{project.role}</span>
                          </>
                        )}
                      </div>
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-text group-hover:text-accent transition-colors leading-snug">
                        {project.title}
                      </h3>
                      {project.subtitle && (
                        <p className="text-sm font-medium text-accent/90 mt-1">
                          {project.subtitle}
                        </p>
                      )}
                    </div>

                    <p className="text-sm text-text-muted leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key Metrics Row */}
                    {project.metrics && project.metrics.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {project.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-md bg-bg-alt border border-border px-3 py-2"
                          >
                            <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                              {m.label}
                            </p>
                            <p className="font-mono text-sm font-semibold text-text mt-0.5">
                              {m.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Compact Structured Engineering Highlights */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-relaxed">
                      {project.contribution && (
                        <div className="rounded-md bg-bg-alt/60 border border-border/70 p-3">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-accent flex items-center gap-1.5 mb-1">
                            <Wrench className="w-3 h-3" />
                            <span>My Contribution</span>
                          </p>
                          <p className="text-text-muted line-clamp-3">
                            {project.contribution}
                          </p>
                        </div>
                      )}
                      {project.challenges && (
                        <div className="rounded-md bg-bg-alt/60 border border-border/70 p-3">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-accent flex items-center gap-1.5 mb-1">
                            <AlertTriangle className="w-3 h-3" />
                            <span>Key Engineering Decision</span>
                          </p>
                          <p className="text-text-muted line-clamp-3">
                            {project.challenges}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Measured Results */}
                    {project.results && project.results.length > 0 && (
                      <ul className="space-y-1 text-xs text-text">
                        {project.results.slice(0, 3).map((res) => (
                          <li key={res} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                            <span>{res}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Tech Badges + Action */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 mt-auto border-t border-border/80">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techBadges.slice(0, 6).map((badge) => (
                          <span key={badge} className="tech-chip">
                            {badge}
                          </span>
                        ))}
                        {project.techBadges.length > 6 && (
                          <span className="font-mono text-[11px] text-text-muted self-center px-1">
                            +{project.techBadges.length - 6}
                          </span>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent group-hover:translate-x-0.5 transition-transform shrink-0">
                        <span>Full Case Study</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* ================= ADDITIONAL PROJECTS ================= */}
        <div className="mt-20 pt-14 border-t border-border">
          <SectionHeader
            eyebrow="Additional Projects"
            title="More Hardware, Control & Software Work"
            subtitle="Supporting projects across PCB design, real-time control, reinforcement learning, hardware-in-the-loop simulation, and web engineering."
          />

          {/* Compact Search & Filter Bar */}
          <div className="space-y-4 mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-muted pointer-events-none" />
                <input
                  type="search"
                  placeholder="Filter by tech, protocol, or keyword (e.g. CAN, STM32, PID)..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-8 py-2 rounded-md bg-surface border border-border text-sm text-text placeholder:text-text-muted focus-visible:outline-none focus-visible:border-accent"
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <p className="font-mono text-xs text-text-muted">
                Showing {visibleAdditional.length} of {filteredAdditional.length} projects
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setActiveCategory(ALL)}
                className={`px-3 py-1 rounded-md text-xs font-medium border transition-colors ${
                  activeCategory === ALL
                    ? "bg-accent text-on-accent border-accent"
                    : "bg-surface text-text-muted border-border hover:text-text hover:border-accent/50"
                }`}
              >
                All ({additionalProjects.length})
              </button>
              {availableCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1 rounded-md text-xs font-medium border transition-colors ${
                    activeCategory === cat
                      ? "bg-accent text-on-accent border-accent"
                      : "bg-surface text-text-muted border-border hover:text-text hover:border-accent/50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredAdditional.length === 0 ? (
            <div className="rounded-lg border border-border bg-surface p-10 text-center">
              <p className="text-sm font-semibold text-text mb-1">
                No matching projects found
              </p>
              <p className="text-xs text-text-muted mb-4">
                Try clearing your search or selecting a different category.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory(ALL);
                }}
                className="btn-secondary text-xs"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleAdditional.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  onClick={() => setSelected(project)}
                />
              ))}
            </div>
          )}

          {filteredAdditional.length > 6 && (
            <div className="mt-8 text-center">
              <button
                onClick={() => setShowAllAdditional((prev) => !prev)}
                className="btn-secondary text-sm"
              >
                {showAllAdditional
                  ? "Show Fewer Projects"
                  : `View All ${filteredAdditional.length} Additional Projects`}
              </button>
            </div>
          )}
        </div>

        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      </div>
    </section>
  );
}
