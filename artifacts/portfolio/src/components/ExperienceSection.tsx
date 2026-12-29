import { SectionHeader } from "./SectionHeader";
import { GraduationCap, Briefcase, ExternalLink } from "lucide-react";

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl: string | null;
  dates: string;
  location: string;
  type: string;
  headline?: string;
  description: string;
  bullets: string[];
  tags: string[];
}

const education = {
  degree: "National Engineering Degree — Industrial IT & Automation",
  school: "INSAT · National Institute of Applied Science and Technology (University of Carthage)",
  dates: "2022 – 2027",
  location: "Tunis, Tunisia",
  focus: [
    "Embedded Systems & Microcontroller Architecture",
    "Electronics, Signal Processing & PCB Design",
    "Control Theory, Robotics & Automation",
    "Industrial Communication Protocols & IoT",
  ],
};

const experiences: ExperienceItem[] = [
  {
    id: "esd-vimar",
    role: "Industrial IoT Engineering Intern",
    company: "ESD Performance / Vimar SARL",
    companyUrl: null,
    dates: "Jun 2026 – Sep 2026",
    location: "Tunisia · 4 months",
    type: "Industrial Internship",
    headline: "DCU Edge — Multi-Protocol Modbus RTU / RS-485 Gateway",
    description:
      "Designed and implemented a field-configurable industrial IoT edge gateway unifying Modbus RTU, BACnet, and OCPP device telemetry into a containerized ingestion pipeline.",
    bullets: [
      "Built Modbus RTU / RS-485 polling for Schneider Electric PM2230 power meters and EmbSys MG111-N01 transmitters, unifying telemetry onto MQTT.",
      "Reduced per-device RS-485 polling cycle time by 13× (4.5 s → 350 ms) through dynamic register pruning.",
      "Engineered a vendor-agnostic Excel-to-JSON device profiling engine scaling register onboarding from 38 to 241+ registers with zero code changes.",
      "Implemented remote in-band commissioning (FC06/FC16, CRC-16/MODBUS validation, UART reconfiguration handshake).",
      "Containerized Django REST Framework, Mosquitto MQTT, Telegraf, TimescaleDB/PostgreSQL, and Grafana across 9 Docker Compose services.",
      "Validated with a 43-test automated suite (framing, CRC integrity, REST boundaries, collision prevention) and live PM2230 hardware.",
    ],
    tags: ["Modbus RTU", "RS-485", "MQTT", "Telegraf", "Django", "PostgreSQL", "TimescaleDB", "Docker"],
  },
  {
    id: "lab619",
    role: "Embedded Systems & Hardware R&D Intern",
    company: "LAB619",
    companyUrl: null,
    dates: "Jul 2025 – Sep 2025",
    location: "Tunisia · 2 months",
    type: "R&D Internship",
    headline: "ESP32-S3 Multi-Protocol Industrial Node & 4-Layer PCB",
    description:
      "Developed an industrial embedded node for environmental anomaly detection within LAB619's R&D department, owning hardware architecture, PCB layout, and firmware.",
    bullets: [
      "Designed a custom 4-layer KiCad PCB centered on ESP32-S3 with multi-sensor acquisition (microphone, IMU, environmental, gas).",
      "Integrated wired and wireless industrial transceivers: RS-485, RS-232, CAN, LoRa, and NB-IoT (SIM7022).",
      "Authored bare-metal C firmware under ESP-IDF for peripheral interfacing, sensor acquisition, and protocol handling.",
      "Performed PCB layout with power isolation and RF constraints; validated power consumption and bus signal integrity on the bench.",
    ],
    tags: ["ESP32-S3", "ESP-IDF", "Embedded C", "KiCad", "4-Layer PCB", "RS-485", "RS-232", "CAN", "LoRa"],
  },
  {
    id: "cybernexus",
    role: "Co-founder & CTO",
    company: "CyberNexus",
    companyUrl: "https://cybernexus.tn",
    dates: "2024 – Present",
    location: "Tunisia",
    type: "Leadership",
    description:
      "Leading technical strategy, system architecture, and product delivery across real-time web applications and data platforms.",
    bullets: [
      "Define technical architecture and engineering standards across TypeScript and Python services.",
      "Coordinate development workflows, code reviews, and deployment reliability for production products.",
    ],
    tags: ["System Architecture", "TypeScript", "Python", "Technical Leadership"],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-20 border-b border-border bg-bg-alt">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Education & Experience"
          title="Academic Background & Engineering Roles"
          subtitle="Final-year engineering student at INSAT with hands-on industrial R&D internships in embedded hardware, PCB design, firmware, and edge telemetry."
        />

        {/* Education Card */}
        <div className="rounded-lg border border-border bg-surface p-6 sm:p-7 shadow-card mb-10">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-md bg-accent-soft border border-accent/20 flex items-center justify-center text-accent shrink-0 mt-0.5">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent font-medium">
                  Education
                </p>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-text mt-0.5">
                  {education.degree}
                </h3>
                <p className="text-sm text-text-muted mt-0.5">
                  {education.school} · {education.location}
                </p>
              </div>
            </div>
            <span className="font-mono text-xs font-medium text-text-muted bg-bg-alt border border-border px-3 py-1 rounded-md shrink-0 self-start">
              {education.dates}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-border/70">
            {education.focus.map((item) => (
              <span key={item} className="tech-chip">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-6">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="rounded-lg border border-border bg-surface p-6 sm:p-7 shadow-card hover:border-accent/50 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 mb-4 border-b border-border/70">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-md bg-bg-alt border border-border flex items-center justify-center text-accent shrink-0 mt-0.5">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                      {exp.type}
                    </p>
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-text mt-0.5">
                      {exp.role}
                    </h3>
                    <div className="text-sm text-text-muted mt-0.5 flex flex-wrap items-center gap-x-2">
                      {exp.companyUrl ? (
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-text hover:text-accent inline-flex items-center gap-1 transition-colors"
                        >
                          <span>{exp.company}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="font-medium text-text">{exp.company}</span>
                      )}
                      <span className="text-border">·</span>
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>
                <span className="font-mono text-xs font-medium text-text-muted bg-bg-alt border border-border px-3 py-1 rounded-md shrink-0 self-start">
                  {exp.dates}
                </span>
              </div>

              {exp.headline && (
                <p className="text-sm font-semibold text-accent mb-2">
                  {exp.headline}
                </p>
              )}

              <p className="text-sm text-text-muted leading-relaxed mb-4">
                {exp.description}
              </p>

              <ul className="space-y-2 mb-5">
                {exp.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-text leading-relaxed"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-2"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/70">
                {exp.tags.map((tag) => (
                  <span key={tag} className="tech-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
