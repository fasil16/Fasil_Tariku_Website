/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH — Fasil Tariku Wondafrash Portfolio
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every piece of copy, metric, project, role, horizon milestone and link
 *  lives here. Edit this file to update the entire website.
 *
 *  HOW TO ADVANCE A PROJECT ON THE TRAJECTORY TIMELINE:
 *   • Change a project's `stage`: "future" → "building" → "built"
 *   • `projects` holds the full Built & Deployed archive (stage: "built")
 *   • `currentProjects` holds active builds at SiT Lab (stage: "building")
 *   • `futurePathway` holds horizon milestones (stage: "future")
 *
 *  ONE-LINE SWAPS (instructions also in README.md):
 *   • CERTIFICATES_URL → paste your public certificates archive URL below.
 *   • profileImageUrl  → optional remote portrait URL (local file preferred:
 *                        public/images/fasil-portrait.jpg).
 *   • CV PDF           → drop public/cv/Fasil-Tariku-CV.pdf (auto-detected).
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** Paste your public certificates archive link here. Leave "" to hide the link. */
export const CERTIFICATES_URL = "";

/* ── Types ──────────────────────────────────────────────────────────────── */

export type TrajectoryStage = "built" | "building" | "future";
export type TrajectoryFilter = "All Trajectory" | "Built" | "Building Now" | "Future Path";

export type ProjectCategory = "MedTech" | "Digital Fabrication" | "Green Energy & Impact";

export type BlueprintKey =
  | "oxygen"
  | "assistive"
  | "cnc"
  | "delta"
  | "ppe"
  | "turbine"
  | "evkart"
  | "nexasense";

export interface Spec {
  label: string;
  value: string;
}

import type { ProjectPhoto } from "@/data/engineeringProjects";

export interface Project {
  id: string;
  stage: "built";
  index: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  keyMetric: string;
  period: string;
  collaboratorLabel: string;
  summary: string;
  challenge: string;
  solution: string;
  specs: Spec[];
  collaborators: string[];
  impact: string[];
  blueprint: BlueprintKey;
  /** Optional real photo path relative to /public (auto-detected at build time). */
  image: string;
  /** Optional multi-photo hardware gallery displayed inside the spec drawer with Lightbox. */
  gallery?: ProjectPhoto[];
  /** Optional IDs from `src/data/certificates.ts` displayed as Official Proof inside the drawer. */
  proofCertIds?: string[];
  /** Optional external verification links (e.g., OpenWHO live verify URL). */
  proofLinks?: { label: string; url: string }[];
}

/**
 * Active Lab Build card rendered inside Chapter 2 ("Building Now — In the Lab").
 * To add a new build, append an object below and rebuild.
 * To graduate a build to Chapter 1, move its details into `projects` with stage: "built".
 */
export interface CurrentProject {
  id: string;
  stage: "building";
  code: string;
  title: string;
  status: "Prototyping" | "Bench Testing" | "In Development";
  /** 0–100 completion indicator */
  progress: number;
  domain: string;
  period: string;
  summary: string;
  focus: string[];
  tools: string[];
  nextMilestone: string;
  /** Optional link to a full technical architecture page (/projects/[slug]). */
  detailHref?: string;
  /** Optional blueprint schematic preview for architecture-stage builds. */
  blueprint?: BlueprintKey;
}

/**
 * Future Horizon milestone rendered inside Chapter 3 ("Future Pathway — On the Horizon").
 * To start building a milestone, move it into `currentProjects` with stage: "building".
 */
export interface FutureMilestone {
  id: string;
  stage: "future";
  code: string;
  tag: string;
  title: string;
  summary: string;
  domain: string;
  /** Visual flagship emphasis inside Chapter 3 */
  featured?: boolean;
  /** Optional link to a full technical architecture page (/projects/[slug]). */
  detailHref?: string;
  /** Optional blueprint schematic preview */
  blueprint?: BlueprintKey;
  /** Optional sizing/status note */
  specsNote?: string;
  /** Optional domain tags */
  tags?: string[];
}

export interface Experience {
  role: string;
  org: string;
  period: string;
  location?: string;
  current?: boolean;
  description: string;
  tags: string[];
}

export interface Fellowship {
  title: string;
  meta: string;
  description: string;
  highlight?: boolean;
  tags: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  result: string;
}

export interface Metric {
  value: string;
  label: string;
  highlight?: boolean;
}

export interface SkillGroup {
  title: string;
  code: string;
  skills: string[];
}

export interface MediaItem {
  title: string;
  outlet: string;
  description: string;
  url: string;
  youtubeId?: string;
  badge: string;
  blueprint: BlueprintKey | "channel";
}

/* ── Profile ────────────────────────────────────────────────────────────── */

export const profile = {
  name: "Fasil Tariku Wondafrash",
  shortName: "Fasil Tariku",
  monogram: "FTW",
  location: "Addis Ababa, Ethiopia",
  locationShort: "Addis Ababa, ET",
  timezone: "Africa/Addis_Ababa",
  timezoneLabel: "EAT",
  coordinates: "9.0192° N, 38.7525° E",
  currentRole: "Lab Supervisor @ SiT",
  eyebrow: "Lab Supervisor @ SiT · Electromechanical Engineer · MedTech Builder",
  headline: "Engineering life-saving hardware from local resources.",
  subcopy:
    "Lab Supervisor at SiT in Addis Ababa. Former Lecturer at Bahir Dar University, former Coordinator of Seifu-BiT Makerspace, and Medical Device Innovator bridging Cambridge-level precision with Ethiopian resilience.",
  bio: "Now supervising laboratory operations at SiT in Addis Ababa, I design and build medical devices, CNC machines and 3D printers from locally available resources — bridging engineering research, makerspace education, venture mentorship and visual communication.",
  marquee: "Fasil Tariku Wondafrash — Lab Supervisor @ SiT · MedTech · CNC · 3D Printing — ",
  portrait: "/images/fasil-portrait.jpg",
  /** Optional fallback image URL if a local portrait file isn't placed yet. Local asset always takes priority. */
  profileImageUrl: "",
  cv: "/cv/Fasil-Tariku-CV.pdf",
  available: true,
  description:
    "Fasil Tariku Wondafrash — Lab Supervisor at SiT in Addis Ababa, Electromechanical Engineer & Medical Device Innovator. Former Lecturer at Bahir Dar University and former Coordinator of Seifu-BiT Makerspace.",
} as const;

export const contact = {
  emails: ["fata41389@gmail.com", "fasil.tariku@bdu.edu.et"],
  phone: "(+251) 941 68 32 69",
  phoneHref: "tel:+251941683269",
  telegram: "https://t.me/FA16AD",
  telegramHandle: "@FA16AD",
  linkedin: "https://www.linkedin.com/in/fasil-tariku-909274433/",
  youtube: "https://www.youtube.com/channel/UCvljEgX447-Xg6ev-akIu9g",
  referencesNote:
    "Academic & International References (University of Cambridge / CGE / Bahir Dar University) available upon request.",
} as const;

export const navLinks = [
  { label: "Trajectory", href: "#work" },
  { label: "Experience", href: "#journey" },
  { label: "Media", href: "#media" },
  { label: "App", href: "#app" },
  { label: "Contact", href: "#contact" },
] as const;

/* ── Android App Release ────────────────────────────────────────────────── */

export const androidApp = {
  version: "v1.2.0",
  sizeLabel: "63.8 MB",
  minAndroid: "Android 7.0+ (API 24–35)",
  packageName: "com.fasiltariku.portfolio",
  apkDownloadUrl:
    "https://github.com/fasil16/Fasil_Tariku_Website/releases/download/v1.2.0/Fasil-Tariku-Portfolio.apk",
  releaseUrl: "https://github.com/fasil16/Fasil_Tariku_Website/releases/tag/v1.2.0",
  qrImage: "/images/android-apk-qr.svg",
  highlights: [
    "5 technical case studies (incl. Electric Kart EV & NEXASENSE IoT) + 28 real photos",
    "CAD Blueprint X-Ray, Swiss Index, Command Palette & MagneticControl physics",
    "Verified Credentials Archive (24 certs + Proof Network + OpenWHO link)",
    "Offline on-device CV PDF generator & 3D flip-to-QR Digital ID card",
  ],
} as const;

/* ── Impact metrics ─────────────────────────────────────────────────────── */

export const metrics: Metric[] = [
  { value: "10 LPM / 90±3%", label: "Portable Medical Oxygen Concentrator (OVSI)" },
  { value: "2,000+", label: "Hospital Face Shields & Masks Produced (COVID-19)" },
  { value: "$5,000 USD", label: "Bruh-Ethiopia National Entrepreneurship Winner (2023)", highlight: true },
  { value: "3.93 / 4.00", label: "MSc Electromechanical Engineering (Great Distinction)" },
];

/* ── Trajectory Filter Pills ────────────────────────────────────────────── */

export const trajectoryFilters: TrajectoryFilter[] = [
  "All Trajectory",
  "Built",
  "Building Now",
  "Future Path",
];

/* ── Chapter 1: Built & Deployed (stage: "built") ───────────────────────── */

export const projects: Project[] = [
  {
    id: "oxygen-concentrator",
    stage: "built",
    index: "01",
    title: "Portable Medical Oxygen Concentrator (OVSI)",
    shortTitle: "Oxygen Concentrator",
    category: "MedTech",
    categoryLabel: "MedTech · Global Collaboration",
    keyMetric: "10 LPM · 90±3% O₂ · 20 PSI",
    period: "2020 – Ongoing Collaboration",
    collaboratorLabel: "CGE · Cambridge",
    summary:
      "Co-developing a rugged, low-cost medical oxygen concentrator engineered specifically for low-resource healthcare environments.",
    challenge:
      "Hospitals in low-resource settings face unreliable oxygen supply, unstable grid power, heat, humidity and dust — conditions that cause imported concentrators to fail, often with no locally available spare parts to repair them.",
    solution:
      "A ruggedised concentrator co-engineered with UK and Ethiopian partners: hardened against heat, humidity, dust and voltage swings, and deliberately designed around components that can be sourced and maintained locally.",
    specs: [
      { label: "Flow rate", value: "10 LPM" },
      { label: "Oxygen purity", value: "90 ± 3 %" },
      { label: "Outlet pressure", value: "20 PSI" },
      { label: "Ambient rating", value: "≤ 40 °C · 95 % RH" },
      { label: "Dust protection", value: "0.5 µm filtration" },
      { label: "Power protection", value: "110 – 260 V unstable supply" },
      { label: "Duty cycle", value: "Intermittent" },
      { label: "Serviceability", value: "Locally available spare parts" },
    ],
    collaborators: [
      "Center for Global Equality (CGE, UK)",
      "University of Cambridge",
      "Cambridge Precision Ltd",
      "Bahir Dar University",
    ],
    impact: [
      "Targets dependable oxygen therapy where supply chains and power are fragile.",
      "Builds local engineering capacity to manufacture and maintain medical devices.",
      "Featured by Amhara Mass Media Agency (AMN).",
    ],
    blueprint: "oxygen",
    image: "/images/projects/oxygen-concentrator-ovsi/exterior-enclosure-flowmeter.jpg",
    gallery: [
      {
        src: "/images/projects/oxygen-concentrator-ovsi/exterior-enclosure-flowmeter.jpg",
        alt: "Sheet-metal prototype enclosure featuring an angled front instrument panel with oxygen flowmeter, display bay, and side thermal ventilation",
        caption:
          "Sheet-metal prototype enclosure featuring an angled front instrument panel with oxygen flowmeter, display bay, and side thermal ventilation.",
        isHero: true,
      },
      {
        src: "/images/projects/oxygen-concentrator-ovsi/internal-heat-exchanger-tank.jpg",
        alt: "Open rear assembly showing the blue surge/pressure tank, coiled copper cooling heat exchanger, pneumatic tubing, and slotted steel internal chassis",
        caption:
          "Open rear assembly showing the blue surge/pressure tank, coiled copper cooling heat exchanger, pneumatic tubing, and slotted steel internal chassis.",
      },
      {
        src: "/images/projects/oxygen-concentrator-ovsi/internal-psa-sieve-beds.jpg",
        alt: "Internal pressure swing adsorption (PSA) assembly highlighting the twin aluminum sieve columns, pneumatic manifold, and collaborative University of Cambridge / BiTec build hardware",
        caption:
          "Internal pressure swing adsorption (PSA) assembly highlighting the twin aluminum sieve columns, pneumatic manifold, and collaborative University of Cambridge / BiTec build hardware.",
      },
    ],
    proofCertIds: [
      "bit-ovsi-confirmation",
      "openwho-respiratory-2023",
      "bitec-ovsi-delta-medtech",
    ],
    proofLinks: [
      {
        label: "Verify Live on OpenWHO",
        url: "https://openwho.org/verify/xopip-cazed-godyk-sopyt-ceged",
      },
      {
        label: "Watch AMN Broadcast Feature",
        url: "https://www.youtube.com/watch?v=JT8GZiUcX8g",
      },
    ],
  },
  {
    id: "covid-ppe",
    stage: "built",
    index: "02",
    title: "COVID-19 Rapid PPE Manufacturing Response",
    shortTitle: "COVID-19 PPE Response",
    category: "Green Energy & Impact",
    categoryLabel: "Public Health · Crisis Engineering",
    keyMetric: "2,000+ Shields & Masks",
    period: "2020 – 2021",
    collaboratorLabel: "BDU · Hospitals",
    summary:
      "Coordinated production and distribution of 2,000+ face shields and masks for frontline hospital workers using CNC-enabled makerspace workflows.",
    challenge:
      "During the pandemic, frontline health workers faced acute shortages of protective equipment as global supply chains collapsed.",
    solution:
      "Mobilised campus makerspace tools — CNC, laser cutting and 3D printing — into a rapid production line for face shields and masks, coordinating fabrication and hospital distribution.",
    specs: [
      { label: "Output", value: "2,000+ face shields & masks" },
      { label: "Processes", value: "CNC · Laser cutting · 3D printing" },
      { label: "Recipients", value: "Frontline workers & local hospitals" },
      { label: "Role", value: "Production coordination" },
    ],
    collaborators: ["Bahir Dar University", "Local hospitals & health workers"],
    impact: [
      "Protected frontline healthcare workers during critical shortages.",
      "Proved the makerspace as rapid-response public health infrastructure.",
    ],
    blueprint: "ppe",
    image: "/images/projects/covid-19-ppe/bit-bdu-face-shield-kit.jpg",
    gallery: [
      {
        src: "/images/projects/covid-19-ppe/bit-bdu-face-shield-kit.jpg",
        alt: "Locally produced BiT-BDU medical face shield components showing the clear protective visor, forehead cushioning foam strip, and elastic headband",
        caption:
          "Locally produced BiT-BDU medical face shield components showing the precision-cut clear protective visor, forehead cushioning foam strip, and elastic headband assembly produced for frontline healthcare workers.",
        isHero: true,
      },
      {
        src: "/images/projects/covid-19-ppe/bit-bdu-visor-engraving.jpg",
        alt: "Close-up of engraved BiT-BDU medical face shield visor",
        caption:
          "Close-up of the laser-cut and engraved clear medical face shield visor carrying the Amharic shield mark (ጋሻ) and BiT-BDU branding.",
      },
      {
        src: "/images/projects/covid-19-ppe/3d-printed-mask-assembled.jpg",
        alt: "3D-printed reusable protective mask assembled with front filter grille",
        caption:
          "3D-printed reusable protective respirator mask prototype featuring an ergonomic sealing gasket and ventilated front filter grille.",
      },
      {
        src: "/images/projects/covid-19-ppe/3d-printed-mask-filter-assembly.jpg",
        alt: "Opened 3D-printed mask showing replaceable internal filter media and snap cap",
        caption:
          "Internal filter compartment of the 3D-printed reusable mask showing replaceable filter media and snap-fit retainer grille.",
      },
    ],
    proofCertIds: ["bitec-covid-ppe"],
  },
  {
    id: "assistive-suite",
    stage: "built",
    index: "03",
    title: "Accessible Medical & Assistive Device Suite",
    shortTitle: "Assistive Device Suite",
    category: "MedTech",
    categoryLabel: "MedTech & Inclusive Design",
    keyMetric: "6 Low-Cost Devices",
    period: "2021 – 2024",
    collaboratorLabel: "Seifu-BiT · TOM",
    summary:
      "Designed and prototyped essential low-cost healthcare and assistive instruments to expand clinical access and daily independence.",
    challenge:
      "Basic diagnostic instruments and assistive devices are expensive and often unavailable in rural clinics, while people with visual impairments have limited access to affordable mobility aids.",
    solution:
      "A family of low-cost devices designed for local fabrication — combining 3D printing, embedded electronics and inclusive, user-centred design.",
    specs: [
      { label: "Device 01", value: "3D-printed high-quality stethoscope" },
      { label: "Device 02", value: "Digital thermometer" },
      { label: "Device 03", value: "Fetal stethoscope" },
      { label: "Device 04", value: "Examination lamp" },
      { label: "Device 05", value: "Digital weighing scale" },
      { label: "Device 06", value: "Smart Cane (ultrasonic, visually impaired)" },
      { label: "Fabrication", value: "3D printing · Embedded electronics" },
    ],
    collaborators: ["Seifu-BiT Makerspace", "Tikkun Olam Makers (TOM)", "Bahir Dar University"],
    impact: [
      "Expands clinical access with instruments that can be produced locally.",
      "Smart Cane supports daily independence for people with visual impairments.",
      "3D-printed stethoscope featured on Ethiopian broadcast media.",
    ],
    blueprint: "assistive",
    image: "/images/projects/assistive-suite.jpg",
    proofCertIds: ["bitec-ovsi-delta-medtech", "icast-2021-digital-scale"],
  },
  {
    id: "cnc-pcb-mill",
    stage: "built",
    index: "04",
    title: "Local-Material CNC PCB Milling Machine",
    shortTitle: "CNC PCB Mill",
    category: "Digital Fabrication",
    categoryLabel: "Makerspace Open Hardware",
    keyMetric: "Active Campus Use",
    period: "Makerspace Open Hardware",
    collaboratorLabel: "BiT · Open Source",
    summary:
      "Cost-effective CNC PCB mill built from locally sourced materials and open-source firmware; actively used for campus PCB prototyping.",
    challenge:
      "Imported PCB milling machines are costly and hard to service, leaving students without hands-on access to rapid electronics prototyping.",
    solution:
      "A CNC milling platform built from locally sourced materials and driven by open-source firmware — affordable to build, transparent to learn from and easy to repair.",
    specs: [
      { label: "Architecture", value: "Cartesian CNC gantry" },
      { label: "Materials", value: "Locally sourced" },
      { label: "Firmware", value: "Open-source" },
      { label: "Application", value: "Rapid PCB prototyping" },
      { label: "Status", value: "Active campus teaching use" },
    ],
    collaborators: ["Bahir Dar Institute of Technology", "Seifu-BiT Makerspace"],
    impact: [
      "Gives students hands-on exposure to CNC machine architecture.",
      "Shortens the electronics prototyping loop on campus.",
      "Demonstrates import-substitution with local materials.",
    ],
    blueprint: "cnc",
    image: "/images/projects/cnc-pcb-mill/full-frame-overview.jpg",
    gallery: [
      {
        src: "/images/projects/cnc-pcb-mill/full-frame-overview.jpg",
        alt: "Full three-quarter view of the locally built CNC PCB milling machine showing the structural frame, linear rails, leadscrew drive, MDF workbed, Z-axis rotary spindle, and operator control unit",
        caption:
          "Full three-quarter view of the locally built CNC PCB milling machine showing the structural frame, linear rails, leadscrew drive, MDF workbed, Z-axis rotary spindle, and operator control unit.",
        isHero: true,
      },
      {
        src: "/images/projects/cnc-pcb-mill/controller-pcb-mill-enclosure.jpg",
        alt: "Close-up of the clear acrylic PCB MILL protective controller enclosure, CNC driver wiring, gantry stepper motor, and manual control switches",
        caption:
          'Close-up of the clear acrylic "PCB MILL" protective controller enclosure, CNC driver wiring, gantry stepper motor, and manual control switches.',
      },
      {
        src: "/images/projects/cnc-pcb-mill/estop-and-z-axis-detail.jpg",
        alt: "Low-angle detail of the industrial emergency stop switch, three-button operator interface, and 3D-printed Z-axis spindle carriage",
        caption:
          "Low-angle detail of the industrial emergency stop switch, three-button operator interface, and 3D-printed Z-axis spindle carriage.",
      },
    ],
    proofCertIds: ["bitec-cnc-laser-3d"],
  },
  {
    id: "delta-printer",
    stage: "built",
    index: "05",
    title: "Delta-Type 3D Printer",
    shortTitle: "Delta 3D Printer",
    category: "Digital Fabrication",
    categoryLabel: "Additive Manufacturing",
    keyMetric: "Delta Kinematics",
    period: "Additive Manufacturing",
    collaboratorLabel: "Seifu-BiT",
    summary:
      "Locally built Delta-kinematics 3D printer reducing import dependency and strengthening campus digital fabrication.",
    challenge:
      "Additive manufacturing capacity in the region relies on imported machines and parts, limiting local prototyping and repair.",
    solution:
      "A locally designed and assembled Delta-type printer — three parallel towers driving an effector — built to demonstrate and grow domestic digital fabrication know-how.",
    specs: [
      { label: "Kinematics", value: "Delta (3 parallel towers)" },
      { label: "Process", value: "Fused filament fabrication" },
      { label: "Build", value: "Designed & assembled in-house" },
      { label: "Goal", value: "Reduce import dependency" },
    ],
    collaborators: ["Seifu-BiT Makerspace", "BiTec, Bahir Dar University"],
    impact: [
      "Strengthens local digital manufacturing capacity.",
      "Serves as a teaching platform for kinematics and machine design.",
    ],
    blueprint: "delta",
    image: "/images/projects/delta-3d-printer/delta-live-test-demo.jpg",
    gallery: [
      {
        src: "/images/projects/delta-3d-printer/delta-live-test-demo.jpg",
        alt: "Live motion and plotting verification of the locally built Delta-type 3D printer at Seifu-BiT Makerspace alongside the control workstation",
        caption:
          "Live motion and plotting verification of the locally built Delta-type 3D printer at Seifu-BiT Makerspace alongside the control workstation and RAMPS/LCD electronics.",
        isHero: true,
      },
      {
        src: "/images/projects/delta-3d-printer/delta-standalone-frame.jpg",
        alt: "Standalone structural view of the triangular Delta 3D printer frame with green joints and orange carriages",
        caption:
          "Full standalone structural view showing the triangular frame, linear guide rods, green 3D-printed corner joints, orange delta carriages, effector platform, and circular build bed.",
      },
      {
        src: "/images/projects/delta-3d-printer/delta-kinematics-design-sketch.jpg",
        alt: "Hand-drawn Delta Printer Design kinematics engineering calculations and axis mapping",
        caption:
          "Original hand-drawn Delta Printer Design engineering calculations detailing front/top kinematic geometry, carriage & effector offsets, stability parameters, and RAMPS (X, Y, Z) tower axis mapping.",
      },
      {
        src: "/images/projects/delta-3d-printer/delta-overhead-effector-plotting.jpg",
        alt: "Top-down view through parallel delta arms during pen-plotter calibration test",
        caption:
          "Top-down view through the parallel delta arms capturing the pen-plotter calibration test run on the build platform.",
      },
      {
        src: "/images/projects/delta-3d-printer/delta-calibration-plot-output.jpg",
        alt: "Close-up of the pen-plotted vector portrait calibration output",
        caption:
          "Close-up of the pen-plotted vector portrait produced during kinematic calibration and path accuracy validation.",
      },
      {
        src: "/images/projects/delta-3d-printer/delta-makerspace-workshop-session.jpg",
        alt: "Wider collaborative testing and student supervision inside BiT Makerspace",
        caption:
          "Wider view of collaborative testing and student supervision inside the Bahir Dar Institute of Technology Makerspace.",
      },
      {
        src: "/images/projects/delta-3d-printer/makerspace-3d-printing-team.jpg",
        alt: "Seifu-BiT Makerspace engineering team with the locally built Delta 3D printer and campus fabrication fleet",
        caption:
          "Seifu-BiT Makerspace engineering team with the locally built Delta 3D printer and campus digital fabrication fleet.",
      },
    ],
    proofCertIds: ["bitec-ovsi-delta-medtech", "bitec-cnc-laser-3d"],
  },
  {
    id: "turbo-ventilator",
    stage: "built",
    index: "06",
    title: "Turbo Ventilator Project (Nifas Green Energy)",
    shortTitle: "Turbo Ventilator",
    category: "Green Energy & Impact",
    categoryLabel: "Sustainable Energy",
    keyMetric: "Wind-Powered Ventilation",
    period: "Sustainable Energy",
    collaboratorLabel: "Nifas Green Energy",
    summary:
      "Wind-powered ventilation system mechanical design and efficiency testing.",
    challenge:
      "Buildings need ventilation without adding electrical load or operating cost.",
    solution:
      "Mechanical design and performance testing of turbine-style ventilators that use wind energy to drive passive air exchange.",
    specs: [
      { label: "Type", value: "Wind-driven turbine ventilator" },
      { label: "Contribution", value: "Mechanical design · Performance testing" },
      { label: "Energy input", value: "Passive (wind)" },
    ],
    collaborators: ["Nifas Green Energy"],
    impact: ["Supports zero-electricity ventilation and passive energy efficiency."],
    blueprint: "turbine",
    image: "/images/projects/turbo-ventilator.jpg",
    proofCertIds: ["bitec-turbo-ventilator"],
  },
];

/* ── Chapter 2: Building Now — In the Lab (stage: "building") ───────────── */
/**
 * Add any active SiT lab build here by appending a `CurrentProject` object.
 * Once completed, graduate it into `projects` above with `stage: "built"`.
 */
export const currentProjects: CurrentProject[] = [
  {
    id: "nexasense-iot",
    stage: "building",
    code: "LAB-01",
    title: "All-in-One IoT Monitoring System (NEXASENSE)",
    status: "In Development",
    progress: 40,
    domain: "IoT Platform · Edge AI · Telemetry",
    period: "In Development · MVP Architecture",
    summary:
      "An offline-resilient, modular, AI-powered physical monitoring ecosystem uniting water, power, fire safety, and environmental telemetry under one plug-and-play edge hub and dynamic command-center dashboard.",
    focus: [
      "Universal ESP32-S3 edge hub (NEXA Core / Core Lite) with local acquisition, outage buffering, and deterministic safety guardrails.",
      "Standardized plug-and-play sensor modules (NEXA-WATER, NEXA-POWER, plus expandable modules) using locally replaceable components.",
      "MQTT & Modbus telemetry into FastAPI + TimescaleDB with cross-domain anomaly correlation and bilingual React UI (English & Amharic).",
    ],
    tools: ["ESP32-S3", "Edge AI", "FastAPI", "TimescaleDB", "MQTT / Modbus", "React"],
    nextMilestone: "Complete MVP hub buffering tests and dynamic module workspace rendering.",
    detailHref: "/projects/nexasense-iot-monitoring-system",
    blueprint: "nexasense",
  },
  {
    id: "sit-lab-prototyping",
    stage: "building",
    code: "LAB-02",
    title: "Next-Gen Prototyping at SiT",
    status: "Prototyping",
    progress: 45,
    domain: "Laboratory Systems & Fabrication",
    period: "Sep 2025 – Present",
    summary:
      "Structuring hands-on rapid prototyping workflows, fabrication standards, and equipment readiness as Lab Supervisor at SiT in Addis Ababa.",
    focus: [
      "Establishing repeatable CAD-to-fabrication lab workflows for student and research teams.",
      "Calibrating additive manufacturing, machining, and diagnostic testing stations.",
      "Documenting preventive maintenance schedules using locally accessible spares.",
    ],
    tools: ["SolidWorks", "CNC", "3D Printing", "Rapid Prototyping", "Lab Ops"],
    nextMilestone: "Publish standardized prototyping SOP & student onboarding kit.",
  },
  {
    id: "electromechanical-embedded-rd",
    stage: "building",
    code: "LAB-03",
    title: "Electromechanical & Embedded Systems R&D",
    status: "In Development",
    progress: 35,
    domain: "Applied Mechatronics & MedTech",
    period: "Active R&D",
    summary:
      "Advancing electromechanical control, sensor integration, and resilient power-electronics prototypes tailored for real-world local operating conditions.",
    focus: [
      "Integrating embedded diagnostics and microcontroller telemetry with mechanical rigs.",
      "Validating hardware durability across temperature and voltage fluctuations.",
      "Bridging MSc electromechanical research directly into bench-tested prototypes.",
    ],
    tools: ["Arduino", "Proteus", "Fritzing", "Electromechanical Design", "Bench Testing"],
    nextMilestone: "Complete integrated bench-test revision and field-readiness review.",
  },
];

/* ── Chapter 3: Future Pathway — On the Horizon (stage: "future") ───────── */
/**
 * Editable horizon roadmap rendered in low transparency at the end of the rail.
 * Move an entry into `currentProjects` (stage: "building") when work begins.
 */
export const futurePathway: FutureMilestone[] = [
  {
    id: "electric-kart-ev-platform",
    stage: "future",
    code: "MEGA-01",
    tag: "UPCOMING FLAGSHIP · ARCHITECTURE PHASE",
    title: "Electric Kart — Custom EV Platform",
    summary:
      "My largest upcoming multidisciplinary mega project—a ground-up custom electric kart integrating structural chassis fabrication, high-current EV powertrain and BMS integration, safety-critical vehicle control electronics, and live embedded diagnostics.",
    domain: "EV Powertrain · Embedded VCU · Mechanical Fabrication",
    featured: true,
    detailHref: "/projects/electric-kart-ev-platform",
    blueprint: "evkart",
    specsNote: "In Sizing / Pre-Bench Validation · No fabrication photos yet — build log upcoming",
    tags: [
      "Flagship Mega Project",
      "EV Powertrain",
      "Embedded Systems",
      "Mechanical Fabrication",
      "Telemetry",
    ],
  },
  {
    id: "horizon-medtech-scale",
    stage: "future",
    code: "H-01",
    tag: "COMING NEXT",
    title: "Scalable Local MedTech & Assistive Hardware",
    summary:
      "Translating lab prototypes into certifiable, locally manufacturable clinical and assistive devices across Ethiopia.",
    domain: "Clinical Translation & Manufacturing",
  },
  {
    id: "horizon-robotics-ecosystem",
    stage: "future",
    code: "H-02",
    tag: "ON THE HORIZON",
    title: "Next-Generation Lab & Robotics Prototyping Ecosystem",
    summary:
      "Expanding hands-on electromechanical, CNC, and smart hardware R&D workflows in Addis Ababa.",
    domain: "Robotics · CNC · Smart Hardware",
  },
  {
    id: "horizon-deep-tech-pipeline",
    stage: "future",
    code: "H-03",
    tag: "FUTURE VISION",
    title: "Open Engineering & Deep-Tech Venture Pipeline",
    summary:
      "Bridging university R&D, inclusive design (TOM / global partnerships), and scalable hardware startups.",
    domain: "Venture Creation & Global Partnerships",
  },
];

/* ── Journey ────────────────────────────────────────────────────────────── */

export const experience: Experience[] = [
  {
    role: "Lab Supervisor",
    org: "SiT",
    period: "Sep 25 – Present",
    location: "Addis Ababa, Ethiopia",
    current: true,
    description:
      "Supervising laboratory operations, hands-on engineering workflows, prototyping infrastructure, and technical mentorship in Addis Ababa.",
    tags: ["Lab Supervision", "Prototyping", "Electromechanical", "Addis Ababa"],
  },
  {
    role: "Former Lecturer / Assistant Lecturer",
    org: "Dept. of Mechanical & Industrial Engineering (FMIE-BiT), Bahir Dar University",
    period: "Oct 2021 – Former",
    location: "Bahir Dar, Ethiopia",
    description:
      "Taught and mentored undergraduate mechanical engineering students, turning theory into hands-on engineering mastery.",
    tags: ["Teaching", "Mechanical Design", "Mentorship"],
  },
  {
    role: "Former Seifu-BiT Makerspace Coordinator",
    org: "Business Incubation & Techno-Entrepreneurship Center (BiTec), Bahir Dar University",
    period: "Jan 2023 – Former",
    location: "Bahir Dar, Ethiopia",
    description:
      "Led student and faculty teams in 3D modeling, simulation, CNC machining, 3D printing, laser cutting, and design-thinking prototyping for local healthcare and sustainable tech challenges.",
    tags: ["CNC", "3D Printing", "Laser Cutting", "Simulation", "Design Thinking"],
  },
  {
    role: "Former Business Coach & Mentor",
    org: "BiTec / Seifu-BiT Makerspace, Bahir Dar University",
    period: "Jan 2023 – Former",
    location: "Bahir Dar, Ethiopia",
    description:
      "Provided pro-bono venture coaching to passionate founders in Bahir Dar — including dedicated business training for families with children with disabilities in partnership with the Ethiopian Center for Disability and Development (ECDD).",
    tags: ["Incubation", "Venture Design", "ECDD", "Inclusion"],
  },
  {
    role: "Former ICT Coordinator",
    org: "Bahir Dar Institute of Technology (BiT), BDU",
    period: "Jun 2022 – Jun 2023",
    location: "Bahir Dar, Ethiopia",
    description:
      "Managed campus-wide hardware, software, and institutional IT infrastructure maintenance across BiT.",
    tags: ["IT Infrastructure", "Hardware", "Operations"],
  },
  {
    role: "Freelance STEM Trainer",
    org: "Youth Arduino & Hands-On Engineering Initiatives",
    period: "Ongoing",
    description:
      "Delivers free hands-on Arduino and foundational STEM workshops to Grade 7–10 students.",
    tags: ["Arduino", "STEM", "Community"],
  },
];

export const fellowships: Fellowship[] = [
  {
    title: "Winner — Bruh-Ethiopia National Entrepreneurship Competition",
    meta: "$5,000 USD Prize · 2023",
    description: "National recognition for hardware-driven entrepreneurship and impact.",
    highlight: true,
    tags: ["Award", "Entrepreneurship"],
  },
  {
    title: "TOM Fellow — Tikkun Olam Makers",
    meta: "2024 – Ongoing",
    description:
      "Multidisciplinary prototyping of inclusive, low-cost assistive technologies for individuals with disabilities.",
    tags: ["Assistive Tech", "Inclusive Design"],
  },
  {
    title: "OVSI · Center for Global Equality (CGE) & University of Cambridge",
    meta: "Global Collaboration · 2020 – Present",
    description: "Cross-continental medical device engineering for low-resource settings.",
    tags: ["MedTech", "Cambridge", "CGE"],
  },
  {
    title: "Certified Trainer of Trainers (ToT)",
    meta: "FAO-UN · GIZ · Ethio-German initiatives",
    description:
      "Agri-tech & Enterprise Incubation, Venture Design, Design Thinking, Branding & Digital Media.",
    tags: ["ToT", "Incubation", "Design Thinking", "Branding"],
  },
];

export const education: Education[] = [
  {
    degree: "MSc in Electromechanical Engineering",
    school: "Bahir Dar University",
    period: "2024 – 2026",
    result: "Great Distinction · CGPA 3.93",
  },
  {
    degree: "BSc in Mechanical Engineering",
    school: "Bahir Dar University",
    period: "2016 – 2021",
    result: "Great Distinction · CGPA 3.46 / 4.00",
  },
  {
    degree: "Level IV Certification in Automotive Service & Management",
    school: "Ethiopian TVET, Bahir Dar",
    period: "2018 – 2021",
    result: "Competent",
  },
];

/* ── Toolkit ────────────────────────────────────────────────────────────── */

export const skillGroups: SkillGroup[] = [
  {
    title: "Mechanical & CAD",
    code: "MEC-01",
    skills: [
      "SolidWorks",
      "AutoCAD",
      "Mechanical Design",
      "Technical Drawing & Sketching",
      "Rendering & Model Making",
      "Medical Device R&D & Maintenance",
    ],
  },
  {
    title: "Digital Fabrication & Embedded",
    code: "FAB-02",
    skills: [
      "CNC Machining",
      "3D Printing (Build & Maintenance)",
      "Laser Cutting",
      "Arduino / Arduino IDE",
      "Fritzing",
      "Proteus",
      "Rapid Prototyping",
    ],
  },
  {
    title: "Creative & Visual Media",
    code: "VIS-03",
    skills: [
      "Adobe Photoshop",
      "Illustrator",
      "Lightroom",
      "InDesign",
      "Premiere",
      "Branding & Visual Communication",
    ],
  },
  {
    title: "Venture & Leadership",
    code: "VEN-04",
    skills: [
      "Design Thinking",
      "Business Coaching & Incubation",
      "Project Coordination",
      "STEM & Community Mentorship",
    ],
  },
];

/* ── Media ──────────────────────────────────────────────────────────────── */

export const media: MediaItem[] = [
  {
    title: "Medical Oxygen Concentrator Feature",
    outlet: "Amhara Mass Media Agency (AMN)",
    description: "Broadcast feature on the locally engineered portable oxygen concentrator.",
    url: "https://www.youtube.com/watch?v=JT8GZiUcX8g",
    youtubeId: "JT8GZiUcX8g",
    badge: "Broadcast Interview",
    blueprint: "oxygen",
  },
  {
    title: "Accessible 3D-Printed High-Quality Stethoscope",
    outlet: "Ethiopian Broadcast Feature",
    description: "Segment on the low-cost, 3D-printed stethoscope — starts at the 9:00 mark.",
    url: "https://youtu.be/Ic46zibPdil?t=540",
    badge: "Feature · 09:00",
    blueprint: "assistive",
  },
  {
    title: "Fasil's YouTube Channel",
    outlet: "YouTube",
    description: "Engineering builds, makerspace showcases and hands-on prototyping.",
    url: "https://www.youtube.com/channel/UCvljEgX447-Xg6ev-akIu9g",
    badge: "Channel",
    blueprint: "channel",
  },
];

export const communityBadges = [
  "Active Blood Donor",
  "ECDD Disability-Inclusive Business Trainer",
  "Free Grades 7–10 Arduino STEM Trainer",
  "2,000+ COVID-19 PPE Coordinator",
] as const;
