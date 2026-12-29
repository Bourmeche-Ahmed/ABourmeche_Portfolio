import { SectionHeader } from "./SectionHeader";
import { Compass, Layers, Target } from "lucide-react";

const targetRoles = [
  "Embedded Software / Firmware Engineer",
  "Electronics & Hardware Design Engineer",
  "PCB Design Engineer",
  "Robotics Engineer",
  "R&D Engineering Intern",
  "Industrial IoT Engineer",
];

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20 border-b border-border bg-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="About Me"
          title="An Engineer Who Builds Across Every Layer"
          subtitle="I build intelligent embedded products, from electronics and firmware to complete robotic and connected systems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-text-muted leading-relaxed">
            <p>
              I am a final-year <span className="text-text font-medium">Industrial IT &amp; Automation Engineering</span> student at INSAT, University of Carthage (Tunisia, 2022–2027). My work sits at the intersection of embedded hardware, low-level firmware, robotics, and industrial communication.
            </p>
            <p>
              Rather than specializing in only one isolated layer, I enjoy carrying a prototype through the entire engineering loop: modeling enclosures and chassis in <span className="text-text font-medium">SolidWorks</span>, designing schematics and multi-layer PCBs in <span className="text-text font-medium">KiCad</span>, writing bare-metal firmware in <span className="text-text font-medium">C for STM32 and ESP32</span>, integrating sensors and field buses (<span className="text-text font-medium">RS-485, RS-232, CAN, LoRa, Modbus</span>), and validating the real hardware on the bench.
            </p>
            <p>
              That multidisciplinary mindset helps me debug issues where mechanics, electronics, and code meet — whether tuning low-PWM motor behavior on a robot without an IMU or optimizing polling throughput on a shared industrial RS-485 bus.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-lg border border-border bg-surface p-5 shadow-card">
              <div className="flex items-center gap-2 text-accent font-mono text-xs uppercase tracking-wider mb-2">
                <Target className="w-4 h-4" />
                <span>PFE Internship Objective</span>
              </div>
              <p className="text-sm text-text leading-relaxed">
                Seeking a <span className="font-semibold">6-month final-year engineering internship (PFE)</span> in <span className="font-semibold text-accent">Europe</span>, ideally starting <span className="font-semibold">February 2027</span>.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-surface p-5 shadow-card">
              <div className="flex items-center gap-2 text-accent font-mono text-xs uppercase tracking-wider mb-3">
                <Layers className="w-4 h-4" />
                <span>Roles I Am Targeting</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {targetRoles.map((role) => (
                  <span key={role} className="tech-chip text-text">
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-border bg-surface p-5 shadow-card flex items-start gap-3">
              <Compass className="w-4 h-4 text-accent shrink-0 mt-1" />
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                Based in Tunis, Tunisia — comfortable working in international engineering teams and relocating across Europe for the full internship duration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
