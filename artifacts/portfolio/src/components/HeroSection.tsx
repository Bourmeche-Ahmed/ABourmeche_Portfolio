import { smoothScrollTo } from "@/lib/utils";
import { ASSET_PATHS, triggerResumeDownload } from "@/lib/paths";
import { Download, ArrowRight, Mail, MapPin } from "lucide-react";

const lifecycleSteps = [
  "Mechanical Design",
  "Electronics & PCB",
  "Embedded Firmware",
  "Communication",
  "System Integration",
  "Testing & Debugging",
];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative pt-24 sm:pt-28 pb-14 sm:pb-18 border-b border-border"
    >
      {/* Subtle architectural grid background (very low contrast, no heavy glow) */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Clear Positioning & CTAs */}
          <div className="lg:col-span-8 space-y-5">
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-accent-soft border border-accent/25 text-xs font-mono text-text">
              <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
              <span>Available for a 6-month PFE internship · February 2027</span>
            </div>

            {/* Identity + Headline */}
            <div className="space-y-2.5">
              <p className="font-mono text-xs sm:text-sm font-medium uppercase tracking-[0.12em] text-accent">
                Embedded Systems &amp; Electronics Engineer
              </p>
              <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-text leading-[1.1] max-w-3xl">
                Building Intelligent Embedded Systems, From Hardware to Firmware.
              </h1>
            </div>

            {/* Supporting Description */}
            <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-2xl">
              Final-year Industrial IT &amp; Automation Engineering student passionate about embedded hardware, firmware development, PCB design and robotics. I build and integrate intelligent systems combining electronics, software and mechanical engineering.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => smoothScrollTo("projects")}
                className="btn-primary"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={ASSET_PATHS.cv()}
                download="Ahmed_Bourmeche_RESUME.pdf"
                onClick={triggerResumeDownload}
                className="btn-secondary"
              >
                <Download className="w-4 h-4 text-accent" />
                <span>Download My CV</span>
              </a>

              <button
                onClick={() => smoothScrollTo("contact")}
                className="btn-secondary"
              >
                <Mail className="w-4 h-4 text-text-muted" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* End-to-End Engineering Lifecycle Strip */}
            <div className="pt-5 border-t border-border/80">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-text-muted mb-2.5">
                Full Embedded Product Development Lifecycle
              </p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs font-mono text-text">
                {lifecycleSteps.map((step, i) => (
                  <span key={step} className="inline-flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-surface border border-border">
                      {step}
                    </span>
                    {i < lifecycleSteps.length - 1 && (
                      <span className="text-accent" aria-hidden="true">→</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Clean Engineering Profile Card */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="w-full max-w-[280px] rounded-lg border border-border bg-surface p-3 shadow-card">
              <div className="overflow-hidden rounded-md border border-border bg-bg-alt aspect-[4/4.2]">
                <img
                  src={ASSET_PATHS.photo()}
                  alt="Ahmed Bourmeche — Embedded Systems and Electronics Engineer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="pt-3.5 px-1 space-y-1">
                <p className="font-heading font-semibold text-base text-text">
                  Ahmed Bourmeche
                </p>
                <p className="text-xs text-text-muted">
                  INSAT · University of Carthage (2022–2027)
                </p>
                <p className="flex items-center gap-1.5 text-xs font-mono text-accent pt-1">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>Tunisia · Open to Europe</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
