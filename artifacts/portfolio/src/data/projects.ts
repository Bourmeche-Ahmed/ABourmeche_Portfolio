export type ProjectCategory =
  | "Embedded Systems / Robotics"
  | "Hardware / PCB Design"
  | "Industrial IoT"
  | "Control Systems / Simulation"
  | "Robotics / AI"
  | "Computer Vision / HCI"
  | "Real-time / Control"
  | "IIoT / Analytics"
  | "Web Apps"
  | "Browser Extension"
  | "Experimental";

export interface Language {
  name: string;
  percentage: number;
  color: string;
}

export interface GalleryItem {
  file: string;
  alt: string;
  caption: string;
  fit?: "cover" | "contain";
  focus?: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  longDescription: string;
  category: ProjectCategory;
  featured?: boolean;
  year?: string;
  role?: string;
  problem?: string;
  contribution?: string;
  implementation?: string;
  results?: string[];
  repo: string;
  githubUrl?: string;
  languages?: Language[];
  techBadges: string[];
  highlights: string[];
  architecture: string;
  challenges: string;
  learned: string;
  keyFeatures: string[];
  order?: number;
  cover?: string;
  gallery?: GalleryItem[];
  metrics?: ProjectMetric[];
}

const rawProjects: Project[] = [
  // =========================================================================
  // FEATURED ENGINEERING PROJECTS (Top 3 Strategic Order)
  // =========================================================================
  {
    id: "farzit",
    order: 1,
    featured: true,
    year: "2025 – 2026",
    role: "Lead Embedded, Electronics & Mechanical Integration (2-person team)",
    subtitle: "Autonomous Mobile Robot — Mechanical, PCB, Firmware & Navigation",
    title: "FARZIT — Autonomous Mobile Robot",
    description:
      "End-to-end autonomous mobile robot built from scratch at INSAT: SolidWorks mechanical chassis, custom KiCad PCB, bare-metal STM32 firmware in C, 360° obstacle-avoidance navigation, and ESP32 Wi-Fi telemetry dashboard.",
    longDescription:
      "FARZIT is a multidisciplinary engineering project developed at INSAT with teammate Abdelwahed Eloued, spanning the complete embedded product lifecycle: mechanical design, electronics architecture, custom PCB layout, soldering and hardware bring-up, bare-metal STM32 firmware in C, autonomous navigation algorithms, and wireless telemetry. The architecture was subsequently replicated across five robot units assembled for Eurobot.",
    problem:
      "Design and build a reliable, low-cost autonomous mobile robot capable of navigating unknown obstacle courses without an IMU, using constrained sensing hardware while maintaining repeatable positioning and heading accuracy.",
    contribution:
      "Designed the mechanical chassis in SolidWorks, engineered the electronic architecture and custom PCB in KiCad, assembled and soldered the hardware, authored the bare-metal STM32 firmware in C, implemented the 360° stop-and-scan obstacle-avoidance strategy and low-PWM motor compensation, developed ESP32 UART/Wi-Fi connectivity and the live web telemetry dashboard, and integrated all mechanical, electronic, and software subsystems.",
    implementation:
      "An STM32F103C8T6 (Blue Pill) runs bare-metal C firmware managing hardware timers, PWM motor drivers (N20 gearmotors), quadrature encoder odometry, UART, and a deterministic finite-state machine for navigation. Distance readings drive obstacle evaluation, while an onboard ESP32 bridges bidirectional telemetry (pose x, y, θ and obstacle data) and remote commands over Wi-Fi to a live operator dashboard.",
    category: "Embedded Systems / Robotics",
    repo: "private-repo-pending-publication",
    techBadges: [
      "STM32",
      "Embedded C",
      "Bare-Metal",
      "KiCad",
      "PCB Design",
      "SolidWorks",
      "ESP32",
      "UART",
      "PID Control",
      "Odometry",
      "ToF Sensor",
      "3D Printing",
    ],
    metrics: [
      { label: "Avg Error", value: "~21 mm" },
      { label: "1–3 Obstacles", value: "5/5 runs" },
      { label: "5 Obstacles", value: "4/5 runs" },
    ],
    results: [
      "~21 mm average positioning error in obstacle-free navigation runs",
      "5/5 successful autonomous runs with 1 or 3 obstacles",
      "4/5 successful autonomous runs in dense 5-obstacle layouts",
      "Hardware architecture replicated across 5 robot copies assembled for Eurobot",
    ],
    highlights: [
      "Full product lifecycle: SolidWorks chassis → KiCad PCB → soldering → STM32 bare-metal C → ESP32 dashboard → validation",
      "Replaced reactive single-sensor avoidance with a 360° stop-and-scan strategy to evaluate alternative collision-free paths",
      "Mitigated low-PWM motor stalling and overshoot without an IMU via minimum PWM handling, heading tolerance tuning, and wheelbase recalibration",
      "Bidirectional STM32 ↔ ESP32 UART link streaming real-time pose and telemetry to a live web dashboard",
      "Custom KiCad PCB integrating regulated power delivery, motor driving, and sensor interfacing",
    ],
    architecture:
      "SolidWorks Chassis + Custom KiCad PCB → STM32F103 (Bare-Metal C · Odometry · 360° Stop-and-Scan FSM · PWM) ↔ Bidirectional UART ↔ ESP32 Wi-Fi Bridge ↔ Live Web Dashboard",
    challenges:
      "Initially, a single forward-facing distance sensor made reactive obstacle avoidance unreliable — so I implemented a stop-and-scan 360° sweep to evaluate free directions before committing to a turn. Without an IMU, motor stalling at low PWM values and positioning overshoot degraded odometry; I addressed both through minimum PWM floor handling, heading tolerance tuning, and physical wheelbase recalibration.",
    learned:
      "Validated complete multidisciplinary product engineering: translating mechanical constraints and sensor limits into robust bare-metal firmware, custom PCB hardware, calibrated motion control, and real-world test protocols.",
    keyFeatures: [
      "SolidWorks multi-tier mechanical chassis and 3D-printed mounts",
      "Custom KiCad PCB for power, motor drivers, and sensors",
      "Bare-metal STM32 C firmware with quadrature encoder odometry",
      "360° stop-and-scan obstacle-avoidance algorithm",
      "Minimum PWM compensation and calibrated differential kinematics",
      "ESP32 Wi-Fi bridge with live telemetry and remote command dashboard",
    ],
    cover: "farzit.jpg",
    gallery: [
      {
        file: "farzit.jpg",
        alt: "FARZIT robot SolidWorks 3D render showing teal multi-tier chassis, drive wheels, and emergency stop button",
        caption: "SolidWorks 3D render of the FARZIT chassis with emergency stop, drive wheels, and mounting tiers",
        fit: "cover",
        focus: "50% 35%",
      },
    ],
  },
  {
    id: "esp32-s3-multiprotocol-node",
    order: 2,
    featured: true,
    year: "Jul 2025 – Sep 2025",
    role: "Embedded Systems & Hardware R&D Intern · LAB619",
    subtitle: "Custom 4-Layer KiCad PCB & Bare-Metal ESP-IDF Firmware",
    title: "ESP32-S3 Multi-Protocol Embedded Node",
    description:
      "Custom four-layer KiCad PCB centered on an ESP32-S3 microcontroller integrating RS-485, RS-232, CAN, LoRa, and NB-IoT industrial communication interfaces with multi-sensor acquisition for anomaly detection.",
    longDescription:
      "Developed during an R&D engineering internship at LAB619, this custom embedded hardware platform is designed for industrial monitoring and anomaly detection in harsh field environments. The board combines an ESP32-S3 host MCU with multiple wired and wireless industrial communication interfaces and a dedicated sensor array on a compact 4-layer PCB designed in KiCad.",
    problem:
      "Industrial sites rely on heterogeneous field buses and wireless standards (RS-485, RS-232, CAN, LoRa, NB-IoT). Connecting sensors and legacy assets required a single, compact, hardware-reliable embedded node capable of multi-protocol communication and edge data acquisition.",
    contribution:
      "Led hardware architecture, component selection, schematic capture, and 4-layer KiCad PCB layout; integrated RS-485, RS-232, CAN, LoRa, and NB-IoT (SIM7022) transceivers; wrote bare-metal C firmware under ESP-IDF for peripheral interfacing and sensor acquisition; conducted bench bring-up, power profiling, and bus-level hardware debugging.",
    implementation:
      "The 4-layer PCB separates power planes, ground reference, and high-speed/RF routing around the ESP32-S3. Onboard sensors capture acoustic (microphone), inertial (accelerometer/gyroscope), environmental (temperature/humidity/pressure), and gas telemetry. ESP-IDF firmware in C coordinates bus drivers, sensor polling, and anomaly detection routines.",
    category: "Hardware / PCB Design",
    repo: "private-repo-pending-publication",
    techBadges: [
      "KiCad",
      "4-Layer PCB",
      "ESP32-S3",
      "ESP-IDF",
      "Embedded C",
      "RS-485",
      "RS-232",
      "CAN",
      "LoRa",
      "NB-IoT",
      "Hardware Debugging",
    ],
    metrics: [
      { label: "PCB Stackup", value: "4-Layer KiCad" },
      { label: "Field Buses", value: "RS-485 / 232 / CAN" },
      { label: "Wireless", value: "LoRa & NB-IoT" },
    ],
    results: [
      "Completed full schematic, component selection, and 4-layer KiCad PCB layout",
      "Integrated 5 industrial communication interfaces on one unified hardware node",
      "Validated prototype power consumption, RF constraints, and physical bus signal integrity",
    ],
    highlights: [
      "Custom 4-layer KiCad PCB engineered with power isolation, ground-plane discipline, and RF keep-out constraints",
      "Integrated wired industrial transceivers: RS-485, RS-232, and CAN",
      "Integrated long-range wireless links: LoRa and NB-IoT (SIM7022)",
      "Multi-sensor array: microphone, IMU (accel/gyro), temp/humidity/pressure, and gas sensing",
      "Bare-metal C firmware under ESP-IDF for deterministic acquisition and protocol handling",
    ],
    architecture:
      "Multi-Sensor Array (Audio / IMU / Env / Gas) → ESP32-S3 (ESP-IDF C Firmware) → Wired (RS-485 · RS-232 · CAN) & Wireless (LoRa · NB-IoT SIM7022) Transceivers on 4-Layer KiCad PCB",
    challenges:
      "Packing wired industrial transceivers, cellular/LoRa RF modules, and sensitive analog/digital sensors onto a single 4-layer board required careful layer stackup planning, power isolation between noisy and quiet domains, and strict RF routing constraints.",
    learned:
      "Gained end-to-end R&D hardware experience taking a multi-protocol embedded product from component selection and schematic design through 4-layer PCB layout, ESP-IDF firmware bring-up, and bench debugging.",
    keyFeatures: [
      "4-layer KiCad PCB with dedicated power and ground planes",
      "RS-485, RS-232, and CAN industrial communication interfaces",
      "LoRa and NB-IoT (SIM7022) wireless telemetry support",
      "Onboard acoustic, inertial, environmental, and gas sensor array",
      "Bare-metal ESP-IDF C firmware architecture",
      "Bench-validated power consumption and signal integrity",
    ],
  },
  {
    id: "iiot-modbus-gateway",
    order: 3,
    featured: true,
    year: "Jun 2026 – Sep 2026",
    role: "Industrial IoT Engineering Intern · ESD Performance / Vimar SARL",
    subtitle: "Modbus RTU / RS-485 Edge Gateway & Telemetry Stack",
    title: "Industrial IoT Modbus Gateway (DCU Edge)",
    description:
      "Field-configurable Modbus RTU / RS-485 industrial edge gateway unifying energy meter and sensor telemetry over MQTT and Telegraf into Django/PostgreSQL/TimescaleDB with Docker Compose — achieving a 13× polling-cycle speedup.",
    longDescription:
      "Built during a four-month internship at ESD Performance / Vimar SARL, this industrial IoT edge gateway (DCU) bridges physical RS-485 field instrumentation—such as Schneider Electric PM2230 power meters and EmbSys MG111-N01 air-quality transmitters—into a containerized telemetry and supervision stack using MQTT, Telegraf, Django REST Framework, PostgreSQL/TimescaleDB, and Grafana.",
    problem:
      "Hardcoded register maps and inefficient full-block Modbus RTU polling slowed down shared RS-485 multidrop buses (~4.5 s per device) and required manual code edits and cabinet access whenever new meter models were commissioned.",
    contribution:
      "Developed the Modbus RTU / RS-485 polling and device-profiling engine, implemented remote in-band provisioning (FC06/FC16 with CRC-16 validation), optimized bus bandwidth through dynamic register pruning, integrated MQTT (Mosquitto) and Telegraf telemetry pipelines, built Django/PostgreSQL ingestion services, containerized the 9-service stack with Docker Compose, and authored a 43-test automated validation suite.",
    implementation:
      "A vendor-agnostic Excel-to-JSON profiling engine maps device registers without modifying firmware or gateway code. Dynamic register pruning eliminates unused address reads on the RS-485 bus. Acquired metrics publish to a unified MQTT namespace (alongside BACnet and OCPP 1.6J/2.0.1 streams), consumed by Telegraf into TimescaleDB/PostgreSQL hypertables and exposed via Django REST Framework and Grafana.",
    category: "Industrial IoT",
    repo: "private-repo-pending-publication",
    techBadges: [
      "Modbus RTU",
      "RS-485",
      "MQTT",
      "Telegraf",
      "Django",
      "PostgreSQL",
      "TimescaleDB",
      "Docker",
      "Python",
      "BACnet",
      "OCPP",
    ],
    metrics: [
      { label: "Polling Speedup", value: "13× faster" },
      { label: "Cycle Time", value: "4.5 s → 350 ms" },
      { label: "Automated Tests", value: "43 passing" },
    ],
    results: [
      "13× reduction in per-device RS-485 polling cycle time (4.5 s down to 350 ms)",
      "Scaled register onboarding from 38 to 241+ registers with zero code changes per meter",
      "43/43 automated tests passing (framing, CRC-16, REST boundaries, collision prevention)",
      "Validated on physically wired Schneider Electric PM2230 three-phase power meters",
    ],
    highlights: [
      "Dynamic register pruning reduced RS-485 polling cycle time by 13× (4.5 s → 350 ms)",
      "Excel-to-JSON device profiling engine supporting 241+ registers across heterogeneous meters",
      "In-band hardware provisioning (FC06/FC16, CRC-16/MODBUS validation, deterministic UART reconfiguration)",
      "End-to-end containerized pipeline: Mosquitto MQTT → Telegraf → Django / PostgreSQL (TimescaleDB) → Grafana (9 Docker services)",
      "Converged Modbus RTU, BACnet, and OCPP 1.6J/2.0.1 telemetry onto one unified MQTT topic namespace",
    ],
    architecture:
      "RS-485 Field Devices (PM2230 · MG111-N01) → Modbus RTU Edge Gateway (Dynamic Pruning) → MQTT (Mosquitto) → Telegraf → PostgreSQL / TimescaleDB ↔ Django REST API & Grafana (Docker Compose · 9 services)",
    challenges:
      "Maintaining deterministic, collision-free communication over a shared half-duplex RS-485 multidrop bus while dramatically accelerating polling throughput. Dynamic register pruning and strict CRC-16 framing validation resolved both performance and reliability constraints.",
    learned:
      "Deepened practical command of industrial field protocols, edge gateway architecture, time-series telemetry ingestion, automated hardware-protocol testing, and reproducible Docker deployments.",
    keyFeatures: [
      "Vendor-agnostic Excel-to-JSON Modbus register profiling",
      "13× faster RS-485 polling via dynamic register pruning",
      "Remote in-band slave ID, baud rate, and parity commissioning",
      "Unified MQTT namespace for Modbus, BACnet, and OCPP data",
      "9-service Docker Compose stack with automated test suite",
    ],
  },

  // =========================================================================
  // ADDITIONAL ENGINEERING PROJECTS
  // =========================================================================
  {
    id: "vroom",
    order: 4,
    year: "2025",
    title: "VROOM — Automotive OBD-II / CAN Telemetry Board",
    description:
      "KiCad-designed 2-layer automotive PCB (~77 × 67 mm) plugging into vehicle OBD-II/CAN with ISO 7637 TVS protection, TPS54360 buck converter, ESP32-S3, SN65HVD230 CAN transceiver, MPU-6050 IMU, and HUB75 RGB LED matrix driver.",
    longDescription:
      "VROOM is a smart automotive companion designed from scratch in KiCad, turning live vehicle OBD-II and CAN bus data into a customizable RGB LED matrix display with a BLE companion app. The board integrates an automotive-protected power stage (2 A fused 12 V input, SMCJ33A TVS clamp, reverse-polarity Schottky protection, 60 V-capable TPS54360 buck to 5 V, AP2112K-3.3 LDO), an SN65HVD230 CAN transceiver with Würth common-mode choke and SM712 TVS protection, an ESP32-S3-WROOM-1 with antenna keep-out, USB-C ESD protection (USBLC6-2SC6), dual 74HCT244 level shifters for a 16-pin HUB75 matrix, an MPU-6050 6-axis IMU, and a buzzer.",
    category: "Hardware / PCB Design",
    repo: "private-repo-pending-publication",
    techBadges: [
      "KiCad",
      "ESP32-S3",
      "CAN",
      "OBD-II",
      "BLE",
      "TPS54360",
      "ISO 7637",
      "HUB75",
      "MPU-6050",
    ],
    metrics: [
      { label: "PCB", value: "2-Layer · 77 × 67 mm" },
      { label: "MCU", value: "ESP32-S3 (BLE)" },
      { label: "Protection", value: "ISO 7637 TVS" },
    ],
    highlights: [
      "Automotive power stage: 2 A fuse, SMCJ33A TVS, 60 V-capable TPS54360 buck (5 V), and AP2112K LDO (3.3 V)",
      "SN65HVD230 CAN transceiver with Würth common-mode choke and SM712 TVS protection",
      "ESP32-S3-WROOM-1 with engineered RF antenna keep-out and USBLC6-2SC6 USB-C ESD protection",
      "Dual 74HCT244 octal buffers level-shifting 3.3 V GPIOs to 5 V for a 16-pin HUB75 connector",
      "6-axis MPU-6050 IMU and 2N3904-driven acoustic buzzer on 55-footprint layout with continuous ground planes",
    ],
    architecture:
      "12 V Vehicle Input → Fuse + TVS → TPS54360 Buck (5 V) → LDO (3.3 V) → ESP32-S3 ↔ SN65HVD230 CAN ↔ OBD-II; ESP32-S3 → 74HCT244 → HUB75 RGB Matrix & BLE",
    challenges:
      "Resolving cold-crank hold-up-time trade-offs in the power supply stage and clearing KiCad DRC issues around ground-plane continuity, routing shorts, and thermal vias prior to fabrication.",
    learned:
      "Strengthened automotive hardware design practices: transient suppression per ISO 7637, buck converter passive sizing, RF keep-out planning, and rigorous PCB layout verification.",
    keyFeatures: [
      "Protected 12 V automotive power regulation (5 V & 3.3 V rails)",
      "Common-mode choked and TVS-protected CAN/OBD-II interface",
      "ESP32-S3 microcontroller with BLE connectivity",
      "Level-shifted HUB75 RGB LED matrix interface",
      "Onboard MPU-6050 IMU and acoustic buzzer",
    ],
    cover: "vroom1.jpg",
    gallery: [
      {
        file: "vroom1.jpg",
        alt: "VROOM 2-layer PCB 3D render in KiCad showing ESP32-S3 module, buzzer, HUB75 connector, and 74HCT244 buffers",
        caption: "KiCad 3D render: 2-layer PCB (~77 × 67 mm) with ESP32-S3, buzzer, HUB75 header, and 74HCT244 level shifters",
        fit: "cover",
      },
      {
        file: "vroom2.jpg",
        alt: "KiCad PCB layout editor view with front and back copper routing and ground plane pour",
        caption: "PCB layout: F.Cu (red) and B.Cu (blue) routing, ground plane pour, and M2 mounting holes",
        fit: "cover",
      },
      {
        file: "vroom3.jpg",
        alt: "KiCad schematic of CAN transceiver subsystem with SN65HVD230, SM712 TVS, and common-mode choke",
        caption: "Schematic: SN65HVD230 CAN transceiver, SM712 TVS protection, and Würth WE-CNSW common-mode choke",
        fit: "contain",
      },
      {
        file: "vroom4.jpg",
        alt: "KiCad schematic of power supply featuring TPS54360 buck converter and AP2112K-3.3 LDO",
        caption: "Schematic: TPS54360 buck (12 V → 5 V) with B560C catch diode, 8.2 µH inductor, and AP2112K-3.3 LDO",
        fit: "contain",
      },
    ],
  },
  {
    id: "self-balancing-robot",
    order: 5,
    title: "Self-Balancing Robot — Real-Time Trajectory Control",
    description:
      "Bare-metal STM32 two-wheeled inverted pendulum robot featuring a 100 Hz PID balance loop, MPU-6050 sensor fusion tilt estimation, and a 20 Hz state-machine planner for time-based trajectories.",
    longDescription:
      "A two-wheeled self-balancing robot built on bare-metal STM32 microcontroller firmware. The cascaded control architecture decouples tilt stabilization (inner 100 Hz PID loop fed by MPU-6050 6-DOF IMU sensor fusion) from translational velocity regulation, supervised by a 20 Hz state-machine planner generating time-based velocity setpoints.",
    category: "Embedded Systems / Robotics",
    repo: "private-repo-pending-publication",
    techBadges: ["STM32", "Bare-Metal C", "MPU-6050", "PID", "Sensor Fusion", "State Machine"],
    metrics: [
      { label: "Balance Loop", value: "100 Hz" },
      { label: "Planner", value: "20 Hz" },
    ],
    highlights: [
      "Deterministic bare-metal STM32 C firmware with hardware timer scheduling",
      "100 Hz inner PID balance loop driven by MPU-6050 IMU sensor fusion",
      "20 Hz state-machine motion planner issuing time-based velocity setpoints",
      "Bench-tuned cascaded gains for dynamic stability and disturbance rejection",
    ],
    architecture:
      "MPU-6050 → Sensor Fusion (tilt) → 100 Hz Balance PID → Velocity Regulation → Motors; 20 Hz State-Machine Planner → Setpoints",
    challenges:
      "Decoupling tilt stabilization from velocity tracking without phase lag or chatter required strict loop timing discipline and iterative bench gain tuning.",
    learned:
      "Deepened skills in multi-rate embedded control loops, IMU sensor fusion, and bare-metal STM32 timer/PWM programming.",
    keyFeatures: [
      "100 Hz deterministic balance loop",
      "MPU-6050 real-time tilt estimation",
      "20 Hz state-machine trajectory planner",
      "Cascaded tilt and velocity control architecture",
    ],
  },
  {
    id: "quarter-car-suspension-system",
    order: 6,
    title: "Quarter Car Suspension System (HIL)",
    description:
      "Hardware-in-the-loop 2-DOF suspension benchmark coupling an ATmega328P real-time Euler integrator (Proteus) with LabVIEW supervisory control, achieving 87% peak displacement suppression via active PD control.",
    longDescription:
      "A hardware-in-the-loop benchmark coupling Proteus and LabVIEW through virtual serial COM ports. Proteus simulates an ATmega328P running an Euler integrator (dt = 1e-4 s) that solves 2-DOF quarter-car differential equations in real time while LabVIEW injects control actions and plots live state responses. Active PD control (Kp = -2000 N/m, Kd = -800 N·s/m) cut peak displacement by 87% and damped oscillations in ~40 s.",
    category: "Control Systems / Simulation",
    repo: "private-repo-pending-publication",
    githubUrl: "https://github.com/Bourmeche-Ahmed?tab=repositories",
    languages: [
      { name: "C", percentage: 55, color: "#64748B" },
      { name: "LabVIEW", percentage: 35, color: "#F59E0B" },
      { name: "Other", percentage: 10, color: "#94A3B8" },
    ],
    techBadges: ["ATmega328P", "Embedded C", "LabVIEW", "Proteus", "PD Control", "HIL", "Serial COM"],
    metrics: [
      { label: "Peak Reduction", value: "87%" },
      { label: "Settling", value: "≈ 40 s" },
    ],
    highlights: [
      "Real-time 2-DOF suspension ODE solved on ATmega328P via Euler integration (dt = 1e-4 s)",
      "Virtual COM bridge between Proteus and LabVIEW for HIL experimentation",
      "Measured non-linearity: superposition violated with 33% error",
      "Active PD control achieved 87% peak displacement suppression and 83% velocity reduction",
    ],
    architecture:
      "LabVIEW Control UI ↔ Virtual COM Serial Bridge ↔ Proteus Simulation ↔ ATmega328P C Firmware (Euler Solver)",
    challenges:
      "Synchronizing numerical integration timing and serial exchange while keeping the discrete control loop stable required strict timestep discipline and bounded packet formats.",
    learned:
      "Translating continuous physical models into discrete embedded firmware loops and validating controller gains in a hardware-in-the-loop setup.",
    keyFeatures: [
      "Real-time 2-DOF embedded Euler solver",
      "LabVIEW live telemetry and command injection",
      "Open-loop non-linearity validation",
      "Active PD suspension damping",
    ],
    cover: "hil1.jpg",
    gallery: [
      {
        file: "hil1.jpg",
        alt: "HIL architecture diagram connecting LabVIEW supervision via virtual COM ports to Proteus ATmega328P Euler integrator",
        caption: "HIL architecture: LabVIEW ↔ virtual serial COM bridge ↔ Proteus ATmega328P solver",
        fit: "contain",
      },
      {
        file: "hil2.jpg",
        alt: "LabVIEW waveform charts comparing passive suspension oscillation vs active PD control convergence",
        caption: "Passive vs active PD control: persistent oscillation (left) vs convergence to zero in ≈ 40 s (right)",
        fit: "contain",
      },
      {
        file: "hil3.jpg",
        alt: "Quantitative comparison table showing 87% peak displacement reduction and 83% velocity reduction",
        caption: "Quantitative results: 87% peak displacement reduction, 83% velocity reduction",
        fit: "contain",
      },
    ],
  },
  {
    id: "rl-navigation",
    order: 7,
    title: "Autonomous Navigation via Reinforcement Learning",
    description:
      "Pioneer 3-AT mobile robot trained with PPO reinforcement learning in Webots simulation using raw sonar and proprioceptive signals — achieving 81% success rate with 0% timeouts across 50+ randomized trials.",
    longDescription:
      "An autonomous navigation agent trained on a Pioneer 3-AT mobile robot in Webots using Proximal Policy Optimization (PPO) via Stable-Baselines3 and Gymnasium. The policy relies on raw sonar range measurements and proprioceptive feedback, shaped by dense progression rewards and domain randomization of obstacle layouts. Evaluated across 50+ randomized episodes with true-position collision detection, achieving 81% success and 0% timeouts.",
    category: "Robotics / AI",
    repo: "private-repo-pending-publication",
    techBadges: ["Webots", "PPO", "Python", "Gymnasium", "Stable-Baselines3", "Domain Randomization"],
    metrics: [
      { label: "Success Rate", value: "81%" },
      { label: "Timeouts", value: "0%" },
      { label: "Eval", value: "50+ episodes" },
    ],
    highlights: [
      "Pioneer 3-AT mobile robot trained in Webots via PPO and Stable-Baselines3",
      "Raw sonar range and proprioceptive state inputs without ground-truth maps",
      "Domain randomization across obstacle layouts to improve generalization",
      "Evaluated over 50+ randomized episodes: 81% success rate, 0% timeouts",
    ],
    architecture:
      "Webots World ↔ Gymnasium Environment ↔ PPO (Stable-Baselines3) ↔ Policy → Robot Actions",
    challenges:
      "Avoiding conservative local minima (stopping or orbiting) by designing dense goal-progression rewards balanced with graduated obstacle clearance penalties.",
    learned:
      "Applied Gymnasium environment wrapping, PPO reward shaping, and domain randomization to autonomous mobile robot navigation.",
    keyFeatures: [
      "End-to-end PPO navigation policy",
      "Raw sonar and velocity input processing",
      "Domain-randomized obstacle generation",
      "Outperforms classical VFH baseline in tight layouts",
    ],
    cover: "rl1.webp",
    gallery: [
      {
        file: "rl1.webp",
        alt: "Side-by-side comparison of classical VFH timeout versus learned PPO navigation success in obstacles",
        caption: "Classical VFH (left, timeout) vs Learned PPO (right, direct path to goal)",
        fit: "cover",
      },
      {
        file: "rl2.webp",
        alt: "PPO reinforcement learning training curve and trajectory evaluation",
        caption: "PPO training performance curve and trajectory evaluation",
        fit: "contain",
      },
    ],
  },
  {
    id: "pid-control-dashboard",
    order: 8,
    title: "PID Control Dashboard (Simulink Digital Twin)",
    description:
      "Real-time control engineering console coupling a React UI via Flask API to a MATLAB Simulink closed-loop plant model for sub-100 ms live PID gain tuning and transient response plotting.",
    longDescription:
      "An industrial control engineering platform bridging a web dashboard to a live MATLAB Simulink digital twin via Flask and the MATLAB Engine API for Python. Engineers tune Kp, Ki, and Kd interactively, inject step/ramp setpoints and disturbances, and observe error, control effort, and plant output streams continuously.",
    category: "Real-time / Control",
    repo: "pid-control-dashboard",
    githubUrl: "https://github.com/Bourmeche-Ahmed/pid-control-dashboard",
    languages: [
      { name: "Python", percentage: 57, color: "#3B82F6" },
      { name: "JavaScript", percentage: 38.7, color: "#F59E0B" },
      { name: "CSS", percentage: 3.4, color: "#64748B" },
      { name: "Other", percentage: 0.9, color: "#94A3B8" },
    ],
    techBadges: ["MATLAB", "Simulink", "Python", "Flask", "React", "REST API", "WebSocket"],
    highlights: [
      "MATLAB Simulink closed-loop PID model with saturation and disturbance injection",
      "Flask bridge forwarding live gain updates via MATLAB Engine API for Python",
      "Sub-100 ms round-trip response plotting with CSV telemetry export",
    ],
    architecture:
      "React SPA ↔ REST/WebSocket ↔ Flask API ↔ MATLAB Engine API ↔ Simulink Digital Twin",
    challenges:
      "Decoupling the browser's asynchronous event loop from Simulink's synchronous simulation steps using a Python buffering layer.",
    learned:
      "Applied closed-loop control theory and real-time scientific simulation bridging with web telemetry interfaces.",
    keyFeatures: [
      "Live PID gain tuning with immediate Simulink feedback",
      "Step, ramp, and disturbance injection modes",
      "CSV export of error, control, and plant signals",
    ],
    cover: "pid.png",
    gallery: [
      {
        file: "pid.png",
        alt: "PID Control Dashboard displaying temperature vs setpoint chart, error signal, and PID gain sliders",
        caption: "Live temperature tracking, error/control output plots, and PID gain tuning panel",
        fit: "cover",
      },
    ],
  },
  {
    id: "iiot-predictive-maintenance",
    order: 9,
    title: "IIoT Predictive Maintenance Dashboard",
    description:
      "Industrial analytics platform aggregating multi-sensor machinery telemetry (temperature, vibration, pressure), scoring equipment health with ML anomaly detection, and issuing threshold alerts.",
    longDescription:
      "An IIoT analytics platform designed to reduce unplanned downtime by aggregating industrial sensor telemetry, applying ML inference for failure prediction, and presenting health scores and anomaly timelines through configurable alert views.",
    category: "IIoT / Analytics",
    repo: "IIoT-predictive-maintenance-dashboard",
    githubUrl: "https://github.com/Bourmeche-Ahmed/IIoT-predictive-maintenance-dashboard",
    languages: [
      { name: "JavaScript", percentage: 59, color: "#F59E0B" },
      { name: "Python", percentage: 36, color: "#3B82F6" },
      { name: "HTML", percentage: 3.2, color: "#94A3B8" },
      { name: "CSS", percentage: 1.8, color: "#64748B" },
    ],
    techBadges: ["Python", "ML Models", "REST API", "JavaScript", "IIoT"],
    highlights: [
      "Real-time multi-sensor telemetry ingestion (temperature, vibration, pressure)",
      "ML-based failure scoring and anomaly timeline overlays",
      "Configurable warning and critical alert thresholds per machine",
    ],
    architecture: "JS Frontend ↔ Python REST API ↔ ML Inference Engine ↔ Sensor DB",
    challenges:
      "Aggregating and downsampling high-frequency sensor streams on the backend to keep visualization responsive.",
    learned:
      "Time-series telemetry handling and integrating ML inference into industrial monitoring APIs.",
    keyFeatures: [
      "Equipment health overview and drill-down gauges",
      "Anomaly detection timeline",
      "Configurable per-asset threshold rules",
    ],
    cover: "iiot1.png",
    gallery: [
      {
        file: "iiot1.png",
        alt: "IIoT dashboard showing Pump B temperature, vibration, pressure, and health score charts",
        caption: "Pump B overview: multi-sensor telemetry, health score, and anomaly score timeline",
        fit: "cover",
      },
      {
        file: "iiot2.png",
        alt: "Anomaly detection timeline and industrial machinery alerts",
        caption: "Machinery telemetry, anomaly detection timeline, and predictive failure analysis",
        fit: "contain",
      },
    ],
  },
  {
    id: "line-follower-robot",
    order: 10,
    title: "Line-Follower Robot",
    description:
      "High-speed differential-drive mobile robot built on Arduino UNO using an IR reflectance sensor array and hand-tuned PID steering validated across sharp turns and curved tracks.",
    longDescription:
      "An autonomous mobile robot constructed on Arduino UNO (January 2023) using an array of infrared sensors feeding error signals into a hand-tuned PID controller to modulate differential PWM motor speeds.",
    category: "Embedded Systems / Robotics",
    repo: "private-repo-pending-publication",
    techBadges: ["Arduino UNO", "Embedded C++", "IR Sensors", "PID", "PWM"],
    metrics: [
      { label: "Platform", value: "Arduino UNO" },
      { label: "Date", value: "Jan 2023" },
    ],
    highlights: [
      "IR sensor array for real-time track boundary error estimation",
      "Hand-tuned PID closed-loop steering modulating differential PWM motors",
      "Tested across sharp-angle and curved track geometries",
    ],
    architecture: "IR Sensor Array → Error Calculation → PID Controller (Arduino UNO) → PWM Motor Driver",
    challenges:
      "Keeping stable track contact through sharp turns without overshoot through iterative proportional/derivative tuning.",
    learned:
      "Hands-on differential-drive PID tuning, sensor calibration, and embedded C++ on AVR microcontrollers.",
    keyFeatures: [
      "IR sensor array tracking",
      "Differential PWM motor control",
      "Iterative multi-geometry track testing",
    ],
  },
  {
    id: "hand-gesture-controlled-maze-game",
    order: 11,
    title: "Hand Gesture-Controlled Maze Game",
    description:
      "Touchless HCI prototype using OpenCV and MediaPipe Hands to extract 21 hand landmarks in real time and classify geometric gestures into low-latency directional commands.",
    longDescription:
      "An accessibility-focused HCI prototype removing keyboard and mouse input. OpenCV captures webcam frames, MediaPipe Hands extracts 21 landmarks, and custom geometric angle logic maps gestures to directional commands driving a Tkinter maze interface.",
    category: "Computer Vision / HCI",
    repo: "private-repo-pending-publication",
    githubUrl: "https://github.com/Bourmeche-Ahmed?tab=repositories",
    languages: [
      { name: "Python", percentage: 90, color: "#3B82F6" },
      { name: "Other", percentage: 10, color: "#94A3B8" },
    ],
    techBadges: ["Python", "OpenCV", "MediaPipe", "Computer Vision", "HCI"],
    highlights: [
      "21-landmark real-time hand tracking with MediaPipe Hands",
      "Landmark-angle classification for touchless directional commands",
      "Low-latency webcam-to-action control pipeline",
    ],
    architecture: "Webcam Stream (OpenCV) → MediaPipe Landmarks → Gesture Classifier → Tkinter Engine",
    challenges:
      "Handling lighting and hand-orientation variation via landmark normalization and conservative confidence thresholds.",
    learned:
      "Real-time computer vision pipelines and geometric feature design for accessible interfaces.",
    keyFeatures: [
      "Real-time touchless gesture tracking",
      "Normalized directional command mapping",
      "Extensible classification logic",
    ],
  },
  {
    id: "stepact-2026-marathon",
    order: 12,
    title: "STEP'ACT 2026 Marathon Platform",
    description:
      "Full-stack event registration platform for an annual trail marathon built with TypeScript, React, Express, and PostgreSQL.",
    longDescription:
      "Event registration and management platform featuring mobile-first participant signup, race category tiers, confirmation emails, and an admin management interface.",
    category: "Web Apps",
    repo: "stepact-lionsclub",
    githubUrl: "https://stepact.lionsinsat.tn",
    languages: [
      { name: "TypeScript", percentage: 65, color: "#3B82F6" },
      { name: "React", percentage: 25, color: "#60A5FA" },
      { name: "CSS", percentage: 7, color: "#64748B" },
      { name: "Other", percentage: 3, color: "#94A3B8" },
    ],
    techBadges: ["TypeScript", "React", "PostgreSQL", "Express", "REST API"],
    highlights: [
      "Responsive participant registration flow with real-time validation",
      "Transactional PostgreSQL handling for concurrent registrations",
      "Admin dashboard and automated email confirmations",
    ],
    architecture: "React SPA + Vite ↔ Express API ↔ PostgreSQL",
    challenges: "Maintaining data consistency during peak registration traffic with DB transactions.",
    learned: "Reliable REST API design and production web deployment for real users.",
    keyFeatures: ["Race tier selection", "Instant confirmation", "Admin management view"],
  },
  {
    id: "linkedin-optimizer",
    order: 13,
    title: "LinkedIn Optimizer",
    description:
      "Privacy-first Chrome Extension (Manifest V3) providing in-page writing suggestions for tone and clarity without storing user content.",
    longDescription:
      "A lightweight Chrome extension using DOM observation and shadow DOM isolation to provide in-page writing suggestions directly inside LinkedIn's editor.",
    category: "Browser Extension",
    repo: "linkedin-optimizer",
    githubUrl: "https://github.com/Bourmeche-Ahmed/linkedin-optimizer",
    languages: [
      { name: "JavaScript", percentage: 66.6, color: "#F59E0B" },
      { name: "CSS", percentage: 20.9, color: "#3B82F6" },
      { name: "HTML", percentage: 12.5, color: "#94A3B8" },
    ],
    techBadges: ["JavaScript", "Chrome Extension API", "NLP", "CSS"],
    highlights: [
      "Manifest V3 content script injection with shadow DOM isolation",
      "Real-time tone and clarity feedback",
      "Privacy-first processing without storing user text",
    ],
    architecture: "Content Script → Background Service Worker → Suggestion Engine",
    challenges: "Injecting UI cleanly into a dynamically rendered React editor without conflicts.",
    learned: "Chrome Extension Manifest V3 lifecycle and resilient DOM observation.",
    keyFeatures: ["Inline suggestions overlay", "One-click acceptance", "Privacy-first design"],
  },
  {
    id: "testcybernexus3",
    order: 14,
    title: "CyberNexus UI Lab",
    description:
      "TypeScript frontend sandbox for prototyping interaction patterns, state machines, and reusable UI primitives.",
    longDescription:
      "A frontend engineering sandbox exploring complex UI state flows, transition animations, and accessibility edge cases.",
    category: "Experimental",
    repo: "testcybernexus3",
    githubUrl: "https://cybernexus.tn",
    languages: [
      { name: "TypeScript", percentage: 93, color: "#3B82F6" },
      { name: "JavaScript", percentage: 4, color: "#F59E0B" },
      { name: "CSS", percentage: 2, color: "#64748B" },
      { name: "Other", percentage: 1, color: "#94A3B8" },
    ],
    techBadges: ["TypeScript", "React", "UI Patterns", "Prototyping"],
    highlights: [
      "Modular experiment architecture in TypeScript",
      "Accessibility-first interaction prototypes",
      "Reusable pattern library",
    ],
    architecture: "TypeScript Experiment Modules → Shared Pattern Library",
    challenges: "Keeping exploratory prototypes clean and reusable for production apps.",
    learned: "Advanced TypeScript component patterns and animation performance.",
    keyFeatures: ["Modular prototypes", "Cross-browser checks", "Pattern documentation"],
  },
  {
    id: "ytb-voice-gesture-control",
    order: 15,
    title: "YTB Voice & Gesture Control",
    description:
      "Experimental browser-native prototype enabling hands-free video playback control using speech recognition and hand gestures.",
    longDescription:
      "Uses browser-native Web Speech API and computer vision APIs to control YouTube playback via voice commands and hand gestures.",
    category: "Experimental",
    repo: "YTB-VOICE-GESTURE-CONTROL",
    githubUrl: "https://github.com/Bourmeche-Ahmed/YTB-VOICE-GESTURE-CONTROL",
    languages: [
      { name: "JavaScript", percentage: 70, color: "#F59E0B" },
      { name: "HTML", percentage: 20, color: "#94A3B8" },
      { name: "CSS", percentage: 10, color: "#3B82F6" },
    ],
    techBadges: ["JavaScript", "Web Speech API", "Computer Vision", "Accessibility"],
    highlights: [
      "Voice commands for play, pause, and seek",
      "Gesture-based volume and navigation controls",
      "Zero external runtime dependencies",
    ],
    architecture: "Browser Speech API + CV Model → Command Interpreter → YouTube Player API",
    challenges: "Reliable gesture classification across varying lighting and camera qualities.",
    learned: "Limitations and capabilities of browser-native multimodal APIs.",
    keyFeatures: ["Voice playback control", "Gesture volume control", "Visual feedback overlay"],
  },
  {
    id: "ieeeweb",
    order: 16,
    title: "IEEE Student Branch Website",
    description:
      "Responsive organizational website for an IEEE student branch built with modular SCSS (BEM) and dynamic PHP content management.",
    longDescription:
      "Public-facing website for an IEEE student branch featuring event listings, member showcases, and publication archives.",
    category: "Web Apps",
    repo: "ieeeweb",
    githubUrl: "https://nrtf.ieee.tn",
    languages: [
      { name: "HTML", percentage: 65, color: "#F59E0B" },
      { name: "SCSS", percentage: 21.5, color: "#3B82F6" },
      { name: "PHP", percentage: 7.7, color: "#64748B" },
      { name: "CSS", percentage: 4.1, color: "#60A5FA" },
      { name: "JS", percentage: 1.7, color: "#94A3B8" },
    ],
    techBadges: ["HTML", "SCSS", "PHP", "BEM Architecture"],
    highlights: [
      "Responsive layout across mobile, tablet, and desktop",
      "Modular BEM SCSS architecture",
      "PHP dynamic content management for events and members",
    ],
    architecture: "HTML/SCSS Frontend → PHP Backend → Content Management",
    challenges: "Keeping visual consistency across diverse content sections.",
    learned: "Maintainable CSS architecture for organizational websites.",
    keyFeatures: ["Event calendar", "Member directory", "Publication archive"],
  },
];

export const projects: Project[] = [...rawProjects].sort((a, b) => {
  if (a.order !== undefined && b.order !== undefined) return a.order - b.order;
  if (a.order !== undefined) return -1;
  if (b.order !== undefined) return 1;
  return 0;
});

export const featuredProjects: Project[] = projects.filter((p) => p.featured);
export const additionalProjects: Project[] = projects.filter((p) => !p.featured);

export const categories: ProjectCategory[] = [
  "Embedded Systems / Robotics",
  "Hardware / PCB Design",
  "Industrial IoT",
  "Control Systems / Simulation",
  "Robotics / AI",
  "Real-time / Control",
  "IIoT / Analytics",
  "Computer Vision / HCI",
  "Web Apps",
  "Browser Extension",
  "Experimental",
];
