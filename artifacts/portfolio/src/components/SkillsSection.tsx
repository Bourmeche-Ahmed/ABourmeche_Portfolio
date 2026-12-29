import { SectionHeader } from "./SectionHeader";
import { Cpu, CircuitBoard, Bot, Network, Code2 } from "lucide-react";

const expertiseGroups = [
  {
    icon: Cpu,
    title: "Embedded Systems",
    summary: "Bare-metal microcontroller firmware, peripheral interfacing, and deterministic real-time execution.",
    skills: [
      "STM32",
      "ESP32 / ESP32-S3",
      "Embedded C",
      "Bare-Metal Programming",
      "ESP-IDF",
      "Microcontroller Interfacing",
      "Hardware Timers & PWM",
      "UART / SPI / I²C",
    ],
  },
  {
    icon: CircuitBoard,
    title: "Electronics & Hardware",
    summary: "Multi-layer PCB layout, industrial transceiver integration, sensor conditioning, and bench bring-up.",
    skills: [
      "KiCad",
      "4-Layer PCB Design",
      "Circuit Design",
      "RS-485",
      "RS-232",
      "CAN",
      "LoRa",
      "NB-IoT",
      "Sensors & Actuators",
      "Hardware Debugging",
    ],
  },
  {
    icon: Bot,
    title: "Robotics & Mechanical Design",
    summary: "Autonomous mobile platforms combining mechanical CAD, fabrication, kinematics, and motion control.",
    skills: [
      "Robotics",
      "Autonomous Navigation",
      "Obstacle Avoidance",
      "PID Control",
      "Odometry",
      "SolidWorks",
      "Onshape / CAD",
      "3D Printing",
    ],
  },
  {
    icon: Network,
    title: "Industrial IoT & Automation",
    summary: "Field-bus edge gateways, telemetry pipelines, and containerized data acquisition systems.",
    skills: [
      "Modbus RTU / TCP",
      "MQTT",
      "Telegraf",
      "Industrial Communication",
      "Edge Computing",
      "BACnet & OCPP",
      "Django",
      "PostgreSQL / TimescaleDB",
      "Docker",
    ],
  },
  {
    icon: Code2,
    title: "Programming & Tools",
    summary: "Low-level systems languages paired with scripting, control simulation, and data tooling.",
    skills: [
      "C",
      "C++",
      "Python",
      "SQL",
      "MATLAB / Simulink",
      "LabVIEW",
      "Proteus",
      "TypeScript",
      "Git / Linux",
    ],
  },
];

export function SkillsSection() {
  return (
    <section id="expertise" className="py-16 sm:py-20 border-b border-border bg-bg-alt">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Technical Expertise"
          title="Core Engineering Capabilities"
          subtitle="Structured across hardware, firmware, robotics, and industrial communication — focused on bringing complete embedded systems from schematic to validated prototype."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {expertiseGroups.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.title}
                className="rounded-lg border border-border bg-surface p-6 shadow-card hover:border-accent/50 transition-colors flex flex-col"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-md bg-accent-soft border border-accent/20 flex items-center justify-center text-accent shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-heading font-semibold text-base text-text">
                    {group.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed mb-4">
                  {group.summary}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-border/70">
                  {group.skills.map((skill) => (
                    <span key={skill} className="tech-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
