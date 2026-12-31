/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  FLAGSHIP ENGINEERING PROJECTS — Strongly Typed Technical Case Studies
 * ─────────────────────────────────────────────────────────────────────────────
 *  All three entries are functional engineering prototypes / R&D systems.
 *  ONLY authentic project photographs under /public/images/projects/<slug>/
 *  and verified technical descriptions are used. No fabricated specs.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { BlueprintKey } from "@/data/portfolio";

export interface ProjectPhoto {
  src: string;
  alt: string;
  caption: string;
  isHero?: boolean;
}

export interface ArchitectureFlowNode {
  label: string;
  role: string;
  experimental?: boolean;
}

export interface ComponentItem {
  name: string;
  subsystem: string;
  role: string;
  experimental?: boolean;
}

export interface SoftwareItem {
  name: string;
  group: string;
  role: string;
  experimental?: boolean;
}

export interface WorkflowStep {
  step: string;
  title: string;
  detail: string;
  experimental?: boolean;
}

export interface CapabilityItem {
  title: string;
  description: string;
  status: "Core Prototype" | "Experimental";
}

export interface EngineeringAccent {
  /** Short badge label matching the prototype's engineering domain */
  label: string;
  /** Subtle border/tint classes cohesive with the site's stone & obsidian tokens */
  badgeClass: string;
  borderHoverClass: string;
  dotColor: string;
  softGradient: string;
}

export interface EngineeringProject {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  classification: string;
  statusNote: string;
  tier?: "prototype" | "in-development" | "upcoming-flagship";
  statusBadge?: string;
  featured?: boolean;
  blueprint?: BlueprintKey;
  intro: string;
  domainTags: string[];
  accent: EngineeringAccent;
  heroImage?: ProjectPhoto;
  gallery: ProjectPhoto[];
  galleryNotice?: string;

  // Mandatory 9-section technical structure (exact order)
  overview: string[];
  problemAddressed: string[];
  systemArchitecture: {
    summary: string;
    flow: ArchitectureFlowNode[];
    disciplines: string[];
  };
  howItWorks: WorkflowStep[];
  hardwareComponents: ComponentItem[];
  softwareAndTech: SoftwareItem[];
  keyFeatures: CapabilityItem[];
  innovationAndApplications: {
    innovation: string[];
    applications: string[];
  };
}

export const engineeringProjects: EngineeringProject[] = [
  /* ── PROJECT 01 ─────────────────────────────────────────────────────────── */
  {
    slug: "ai-colour-mixing-machine",
    index: "01",
    title: "AI-Based Automatic Colour-Mixing Machine",
    shortTitle: "Automatic Colour-Mixing Machine",
    classification: "Functional Engineering Prototype · R&D System",
    statusNote:
      "Prototype dosing platform. TCS3200 colour measurement subsystem is marked Experimental.",
    intro:
      "An intelligent automated architectural paint-tinting prototype that translates RGB/HEX colour input into controlled multi-channel pigment dispensing using an ESP32 controller and HX711 gravimetric load-cell feedback.",
    domainTags: [
      "ESP32",
      "Gravimetric Dosing",
      "HX711 Load Cell",
      "RGB / HEX",
      "CMYK Hardware",
      "TCS3200 (Experimental)",
    ],
    accent: {
      label: "Chromatic Precision",
      badgeClass:
        "border-[#E11D48]/30 bg-[#E11D48]/[0.07] text-[#BE123C]",
      borderHoverClass: "hover:border-[#E11D48]/45",
      dotColor: "#E11D48",
      softGradient:
        "linear-gradient(135deg, rgba(6,182,212,0.12) 0%, rgba(236,72,153,0.10) 40%, rgba(245,158,11,0.12) 100%)",
    },
    heroImage: {
      src: "/images/projects/colour-mixing-machine/front-cmyk-dosing.jpg",
      alt: "Front assembly of the automatic colour-mixing machine showing four orange C, M, Y, K dosing reservoirs, curved dispensing nozzles, and weighing platform",
      caption:
        "Front assembly showing the four orange C, M, Y, K dosing reservoirs, curved dispensing nozzles, and circular gravimetric weighing platform.",
      isHero: true,
    },
    gallery: [
      {
        src: "/images/projects/colour-mixing-machine/front-cmyk-dosing.jpg",
        alt: "Front assembly showing four orange C, M, Y, K dosing reservoirs and weighing platform",
        caption:
          "Front assembly showing the four orange C, M, Y, K dosing reservoirs, curved dispensing nozzles, and circular gravimetric weighing platform.",
        isHero: true,
      },
      {
        src: "/images/projects/colour-mixing-machine/side-manifold-weighing.jpg",
        alt: "Side profile highlighting the Color Dosing Machine enclosure, dispensing manifold, and load-cell base",
        caption:
          'Side profile highlighting the "Color Dosing Machine" enclosure, dispensing manifold alignment, and load-cell base.',
      },
      {
        src: "/images/projects/colour-mixing-machine/side-switch-enclosure.jpg",
        alt: "Opposite side profile showing the enclosure seam, power switch cutout, and weighing platform alignment",
        caption:
          "Opposite side profile showing the enclosure switch panel, port access, and vertical alignment between the dispensing manifold and weighing platform.",
      },
      {
        src: "/images/projects/colour-mixing-machine/rear-enclosure-ventilation.jpg",
        alt: "Rear 3D-printed enclosure with honeycomb ventilation panels housing control electronics and pumping hardware",
        caption:
          "Rear 3D-printed enclosure with honeycomb ventilation panels housing the control electronics and pumping hardware.",
      },
    ],

    overview: [
      "The AI-Based Automatic Colour-Mixing Machine is a functional engineering prototype designed to explore intelligent, automated architectural paint tinting in a compact benchtop form factor.",
      "It integrates embedded control, multi-channel mechanical dispensing, colour processing, and closed-loop gravimetric feedback. While the pictured hardware enclosure incorporates four orange pigment reservoirs labeled C, M, Y, and K (Cyan, Magenta, Yellow, and Black) above a unified dispensing manifold, the core control architecture coordinates automated pigment channels directly from digital RGB/HEX colour selections.",
      "This platform is an R&D prototype rather than a commercial retail product. In addition to its core dosing loop, it includes a TCS3200 colour-measurement path that is explicitly classified as Experimental and remains outside validated production claims.",
    ],

    problemAddressed: [
      "Manual architectural paint tinting relies heavily on operator estimation, manual measuring, and repeated visual trial-and-error to approximate a target shade.",
      "Small workshops, fabrication labs, and low-resource studios often lack affordable automated dosing platforms that combine digital colour specification with weight-based feedback control.",
      "The prototype addresses this gap by investigating how accessible embedded electronics, 3D-printed mechanical assemblies, and gravimetric load-cell sensing can automate repeatable pigment dosing from standard digital colour inputs.",
    ],

    systemArchitecture: {
      summary:
        "Digital colour targets enter through an RGB/HEX selection workflow and are translated into channel dispensing commands executed by an ESP32 microcontroller. Actuated pumps draw from the pigment reservoirs through curved dispensing nozzles onto a circular weighing platform monitored by an HX711 load-cell interface for gravimetric feedback. An optional TCS3200 colour sensor provides an experimental measurement branch.",
      flow: [
        {
          label: "RGB / HEX Input",
          role: "Target digital colour specification supplied by the operator.",
        },
        {
          label: "Colour Processing",
          role: "Maps digital target values into proportional pigment dosing ratios.",
        },
        {
          label: "ESP32 Controller",
          role: "Coordinates dispensing channels, pump actuation, and sensor feedback.",
        },
        {
          label: "CMYK Reservoirs & Pumps",
          role: "Four-channel hardware enclosure with curved nozzles feeding the target container.",
        },
        {
          label: "HX711 Load-Cell Feedback",
          role: "Gravimetric mass measurement under the circular platform closes the dosing loop.",
        },
        {
          label: "TCS3200 Colour Sensor",
          role: "Optical colour-measurement stage for inspecting mixed output.",
          experimental: true,
        },
      ],
      disciplines: [
        "Embedded Systems",
        "Automation",
        "Colour Processing",
        "Mechanical Dispensing",
        "Feedback Control",
      ],
    },

    howItWorks: [
      {
        step: "01",
        title: "Select a Digital Colour",
        detail:
          "The user specifies the desired shade using standard RGB or HEX colour values instead of guessing physical pigment amounts.",
      },
      {
        step: "02",
        title: "Convert Colour to Dosing Ratios",
        detail:
          "The control workflow translates the digital colour selection into individual pigment dispensing targets across the machine's dosing channels.",
      },
      {
        step: "03",
        title: "Tare & Monitor Weighing Platform",
        detail:
          "Before dispensing begins, the HX711 load-cell subsystem reads the circular weighing platform so dispensed pigment mass can be tracked continuously.",
      },
      {
        step: "04",
        title: "Automated Pumping & Dispensing",
        detail:
          "The ESP32 drives the pumps beneath the vertical pigment reservoirs, directing drops through the curved nozzles toward the mixing container on the platform.",
      },
      {
        step: "05",
        title: "Gravimetric Feedback Control",
        detail:
          "As pigment enters the container, live mass readings from the load cell inform the ESP32 when each channel approaches its commanded target weight.",
      },
      {
        step: "06",
        title: "Optional Optical Check (Experimental)",
        detail:
          "An experimental TCS3200 colour-measurement branch explores reading the mixed sample optically. This subsystem is still under evaluation and is not a validated production calibration step.",
        experimental: true,
      },
    ],

    hardwareComponents: [
      {
        name: "ESP32 Microcontroller",
        subsystem: "Compute & Control",
        role: "Central embedded controller executing colour-dosing logic, pump actuation, and sensor acquisition.",
      },
      {
        name: "CMYK Pigment Reservoirs (4-Channel Enclosure)",
        subsystem: "Fluid Storage",
        role: "Four vertical 3D-printed orange reservoirs labeled C, M, Y, and K feeding the dosing manifold.",
      },
      {
        name: "Automated Pumps & Curved Dispensing Nozzles",
        subsystem: "Mechanical Dispensing",
        role: "Actuated pumping modules and angled nozzles positioned above the weighing platform.",
      },
      {
        name: "HX711 Load-Cell Interface & Weighing Platform",
        subsystem: "Feedback Sensing",
        role: "Circular load-cell platform measuring dispensed pigment mass in real time for gravimetric control.",
      },
      {
        name: "3D-Printed Ventilated Enclosure",
        subsystem: "Mechanical Structure",
        role: "Modular enclosure with rear honeycomb ventilation panels housing internal electronics and pumping hardware.",
      },
      {
        name: "TCS3200 Colour Sensor",
        subsystem: "Optical Sensing",
        role: "Experimental colour-measurement module intended to explore closed-loop optical inspection of mixed samples.",
        experimental: true,
      },
    ],

    softwareAndTech: [
      {
        name: "ESP32 Embedded Firmware",
        group: "Control Logic",
        role: "Coordinates dispensing sequences, pump control signals, and HX711 feedback loops.",
      },
      {
        name: "RGB / HEX Colour Input Processing",
        group: "Colour Processing",
        role: "Translates digital colour selections into dosing channel commands.",
      },
      {
        name: "HX711 Gravimetric Reading Logic",
        group: "Feedback Control",
        role: "Reads load-cell weight data to guide automated pigment dispensing.",
      },
      {
        name: "3D CAD & Additive Manufacturing",
        group: "Mechanical Design",
        role: "Used to fabricate the reservoirs, dispensing manifold housings, weighing deck, and honeycomb enclosure.",
      },
      {
        name: "TCS3200 Frequency-to-Colour Logic",
        group: "Optical Processing",
        role: "Exploratory routine for reading optical colour values during experimental bench tests.",
        experimental: true,
      },
    ],

    keyFeatures: [
      {
        title: "RGB / HEX Colour Selection",
        description:
          "Accepts digital colour definitions directly, bridging screen-based selection with physical pigment mixing.",
        status: "Core Prototype",
      },
      {
        title: "ESP32 Multi-Channel Control",
        description:
          "Centralized microcontroller architecture orchestrating dispensing actuation and sensing.",
        status: "Core Prototype",
      },
      {
        title: "Automated Multi-Reservoir Dispensing",
        description:
          "Dedicated reservoirs, pumps, and curved nozzles aligned over a shared weighing zone. The pictured hardware incorporates four CMYK reservoirs.",
        status: "Core Prototype",
      },
      {
        title: "HX711 Gravimetric Feedback",
        description:
          "Weight-based load-cell monitoring beneath the dispensing platform replaces purely open-loop timed pouring.",
        status: "Core Prototype",
      },
      {
        title: "Ventilated 3D-Printed Benchtop Enclosure",
        description:
          "Integrated housing with rear honeycomb vents, switch access, and service-friendly mechanical layout.",
        status: "Core Prototype",
      },
      {
        title: "TCS3200 Colour Measurement",
        description:
          "Explores optical inspection of mixed output using a TCS3200 sensor. Explicitly classified as Experimental and not a validated production feature.",
        status: "Experimental",
      },
    ],

    innovationAndApplications: {
      innovation: [
        "Combines accessible embedded control (ESP32), gravimetric feedback (HX711), and additive-manufactured fluid-handling assemblies into a unified benchtop tinting prototype.",
        "Demonstrates multidisciplinary integration across colour processing, mechanical dispensing, electronics enclosure design, and feedback control without relying on expensive proprietary industrial machinery.",
        "Clearly separates core implemented dosing hardware from experimental optical verification (TCS3200) to support honest iterative R&D.",
      ],
      applications: [
        "Architectural paint and coating tinting research in small studios and labs.",
        "Educational demonstrations of closed-loop gravimetric dosing and mechatronics.",
        "Rapid prototyping of custom pigment-mixing workflows for local workshops.",
      ],
    },
  },

  /* ── PROJECT 02 ─────────────────────────────────────────────────────────── */
  {
    slug: "ai-surveillance-security-robot",
    index: "02",
    title: "AI-Powered Surveillance and Security Robot",
    shortTitle: "AI Surveillance Robot",
    classification: "Functional Engineering Prototype · R&D System",
    statusNote:
      "Mobile robotic surveillance prototype integrating onboard AI vision, Python backend, and web operator dashboard.",
    intro:
      "A four-wheeled dual-deck mobile robotic surveillance prototype powered by a Raspberry Pi 4B, combining CSI camera monitoring, YOLO11n real-time object detection, Python motor control, and a web-based operator dashboard.",
    domainTags: [
      "Raspberry Pi 4B",
      "YOLO11n",
      "Python Backend",
      "Web Dashboard",
      "CSI Camera",
      "Autonomous Patrol",
    ],
    accent: {
      label: "Vision & Telemetry",
      badgeClass: "border-teal/35 bg-teal/[0.08] text-teal",
      borderHoverClass: "hover:border-teal/55",
      dotColor: "#0D9488",
      softGradient:
        "linear-gradient(135deg, rgba(13,148,136,0.12) 0%, rgba(15,23,42,0.06) 60%, rgba(45,212,191,0.10) 100%)",
    },
    heroImage: {
      src: "/images/projects/surveillance-robot/rover-three-quarter-view.jpg",
      alt: "Three-quarter view of the 4-wheeled dual-deck surveillance rover with top-mounted camera module and CSI ribbon connection",
      caption:
        "Three-quarter view of the 4-wheeled dual-deck surveillance rover with top-mounted camera module and CSI ribbon connection.",
      isHero: true,
    },
    gallery: [
      {
        src: "/images/projects/surveillance-robot/rover-three-quarter-view.jpg",
        alt: "Three-quarter view of the 4-wheeled dual-deck surveillance rover",
        caption:
          "Three-quarter view of the 4-wheeled dual-deck surveillance rover with top-mounted camera module and CSI ribbon connection.",
        isHero: true,
      },
      {
        src: "/images/projects/surveillance-robot/front-camera-motor-driver.jpg",
        alt: "Front elevation showing dual-IR vision assembly, lower-deck motor driver module, and four-wheel drive chassis",
        caption:
          "Front elevation showing the dual-IR vision assembly, lower-deck motor driver module, and four-wheel drive chassis.",
      },
    ],

    overview: [
      "The AI-Powered Surveillance and Security Robot is an intelligent mobile robotic prototype built around a four-wheel dual-deck rover platform and onboard Raspberry Pi 4B computing.",
      "It combines camera-based live visual monitoring with YOLO11n AI vision for real-time object and target detection, coordinated through a Python backend that handles motor control and streams status to a web-based operator dashboard.",
      "Built as a functional R&D platform rather than a commercial security product, the robot supports multiple operating modes spanning live visual monitoring, AI-assisted detection, supervised manual control, and autonomous patrol.",
    ],

    problemAddressed: [
      "Fixed surveillance cameras leave blind spots across changing indoor spaces, corridors, and workshop layouts, requiring dense installations to maintain visual coverage.",
      "Continuous human monitoring of raw video feeds is demanding, while intelligent mobile inspection platforms are often costly and closed-source.",
      "This prototype explores how an accessible embedded computing platform (Raspberry Pi 4B), modern lightweight computer vision (YOLO11n), and browser-based teleoperation can unify mobility, live monitoring, and AI detection on a compact rover.",
    ],

    systemArchitecture: {
      summary:
        "A top-mounted camera assembly feeds visual frames over a CSI ribbon cable directly into the onboard Raspberry Pi 4B. A Python backend runs YOLO11n inference for real-time target detection, manages operating modes, exchanges telemetry and commands with a web-based operator dashboard, and drives the lower-deck motor driver powering the four-wheel chassis.",
      flow: [
        {
          label: "Dual-IR CSI Camera",
          role: "Captures live visual scenes from the top deck over a CSI ribbon interface.",
        },
        {
          label: "Raspberry Pi 4B",
          role: "Onboard embedded computer running video capture, AI inference, and control services.",
        },
        {
          label: "YOLO11n Vision Pipeline",
          role: "Performs real-time object and target detection on live camera frames.",
        },
        {
          label: "Python Backend",
          role: "Unifies operating modes, motor-control commands, and dashboard communication.",
        },
        {
          label: "Web Operator Dashboard",
          role: "Browser interface for visual monitoring, mode selection, and supervised manual control.",
        },
        {
          label: "Motor Driver & 4WD Chassis",
          role: "Lower-deck driver translating backend control signals into four-wheel rover motion.",
        },
      ],
      disciplines: [
        "Computer Vision",
        "Artificial Intelligence",
        "Mobile Robotics",
        "Embedded Computing",
        "Intelligent Security",
      ],
    },

    howItWorks: [
      {
        step: "01",
        title: "Camera Capture via CSI",
        detail:
          "The top-mounted camera module streams visual input into the Raspberry Pi 4B through a direct CSI ribbon cable for onboard processing.",
      },
      {
        step: "02",
        title: "Real-Time Visual Monitoring",
        detail:
          "The Python backend exposes live visual monitoring to the web-based operator dashboard so an operator can observe the rover's surroundings remotely.",
      },
      {
        step: "03",
        title: "YOLO11n Object & Target Detection",
        detail:
          "Frames pass through the YOLO11n AI vision pipeline to identify objects and targets in real time.",
      },
      {
        step: "04",
        title: "Select Operating Mode",
        detail:
          "Operators can run the prototype in visual monitoring, AI-based detection, supervised manual control, or autonomous patrol modes.",
      },
      {
        step: "05",
        title: "Motor-Control Execution",
        detail:
          "Whether commanded manually from the browser dashboard or driven by patrol logic, the Python backend sends motion signals to the lower-deck motor driver governing the four-wheel chassis.",
      },
    ],

    hardwareComponents: [
      {
        name: "Raspberry Pi 4B",
        subsystem: "Embedded Computing",
        role: "Onboard single-board computer hosting the Python backend, web interface, and YOLO11n vision inference.",
      },
      {
        name: "Dual-IR Camera Module & CSI Ribbon",
        subsystem: "Optical Sensing",
        role: "Top-mounted vision assembly connected directly to the Raspberry Pi via CSI ribbon cable.",
      },
      {
        name: "Motor Driver Module",
        subsystem: "Actuation & Power Control",
        role: "Lower-deck driver stage interfacing backend control signals with the four drive motors.",
      },
      {
        name: "Four-Wheel Dual-Deck Rover Chassis",
        subsystem: "Mobility Platform",
        role: "Black dual-deck chassis with standoffs and 3D-printed green wheels providing elevated camera clearance and protected lower-deck electronics.",
      },
    ],

    softwareAndTech: [
      {
        name: "YOLO11n",
        group: "AI & Computer Vision",
        role: "Lightweight object detection model running real-time target recognition on camera frames.",
      },
      {
        name: "Python Backend",
        group: "Core Orchestration",
        role: "Manages camera streaming, YOLO11n inference, operating-mode state, and motor-control logic.",
      },
      {
        name: "Web-Based Operator Dashboard",
        group: "Operator Interface",
        role: "Browser-accessible control hub for live visual monitoring, detection visibility, and supervised manual control.",
      },
      {
        name: "Embedded Motor Control",
        group: "Robotics Actuation",
        role: "Translates manual or patrol navigation commands into coordinated four-wheel drive signals.",
      },
    ],

    keyFeatures: [
      {
        title: "Real-Time Visual Monitoring",
        description:
          "Live camera-based monitoring accessible through the web-based operator dashboard.",
        status: "Core Prototype",
      },
      {
        title: "YOLO11n AI Target Detection",
        description:
          "Real-time object and target detection integrated directly into the onboard Python pipeline.",
        status: "Core Prototype",
      },
      {
        title: "Supervised Manual Control",
        description:
          "Browser-based operator steering allowing direct human oversight of rover positioning.",
        status: "Core Prototype",
      },
      {
        title: "Autonomous Patrol Mode",
        description:
          "Automated rover movement capability supporting mobile patrol workflows.",
        status: "Core Prototype",
      },
      {
        title: "Dual-Deck Modular Architecture",
        description:
          "Separates the elevated camera assembly from lower-deck motor-driver electronics and wiring for clean prototyping and maintenance.",
        status: "Core Prototype",
      },
    ],

    innovationAndApplications: {
      innovation: [
        "Consolidates live video monitoring, YOLO11n AI object detection, manual teleoperation, and autonomous patrol inside a single self-contained Raspberry Pi 4B rover.",
        "Eliminates the need for dedicated proprietary client apps by delivering operator control and monitoring directly through a web-based dashboard.",
        "Provides a modular dual-deck hardware platform adaptable for robotics education, computer-vision experimentation, and intelligent inspection prototyping.",
      ],
      applications: [
        "Mobile indoor monitoring and laboratory patrol prototyping.",
        "Hands-on computer vision and embedded AI robotics education.",
        "Research platform for human-in-the-loop supervised security systems.",
      ],
    },
  },

  /* ── PROJECT 03 ─────────────────────────────────────────────────────────── */
  {
    slug: "cleanslice-autonomous-cleaning-robot",
    index: "03",
    title: "CleanSlice: Intelligent Autonomous Floor-Cleaning Robot",
    shortTitle: "CleanSlice Autonomous Robot",
    classification: "Functional Engineering Prototype · R&D System",
    statusNote:
      "Autonomous floor-cleaning robotic prototype integrating custom CAD/CAM-inspired path-slicing software with embedded mobility hardware.",
    intro:
      "An intelligent autonomous floor-cleaning robotic prototype that borrows from CAD/CAM slicing to turn digital floor plans into physical cleaning trajectories, combining custom path-generation software with embedded control and integrated brush/vacuum cleaning mechanisms.",
    domainTags: [
      "CAD/CAM Slicer",
      "Trajectory Planning",
      "Embedded Control",
      "Differential Drive",
      "Stepper Motors",
      "Autonomous Navigation",
    ],
    accent: {
      label: "Trajectory & Grid",
      badgeClass: "border-amber/40 bg-amber/10 text-ink",
      borderHoverClass: "hover:border-amber/60",
      dotColor: "#F59E0B",
      softGradient:
        "linear-gradient(135deg, rgba(245,158,11,0.12) 0%, rgba(13,148,136,0.08) 65%, rgba(17,19,23,0.04) 100%)",
    },
    heroImage: {
      src: "/images/projects/cleanslice-robot/chassis-front-three-quarter.jpg",
      alt: "Two-wheeled differential-drive CleanSlice prototype chassis featuring 3D-printed green wheels, central battery unit, and top power regulation board",
      caption:
        "Two-wheeled differential-drive prototype chassis featuring 3D-printed wheels, central battery unit, and top power regulation board.",
      isHero: true,
    },
    gallery: [
      {
        src: "/images/projects/cleanslice-robot/chassis-front-three-quarter.jpg",
        alt: "Front three-quarter view of the CleanSlice two-wheeled differential-drive prototype chassis",
        caption:
          "Two-wheeled differential-drive prototype chassis featuring 3D-printed wheels, central battery unit, and top power regulation board.",
        isHero: true,
      },
      {
        src: "/images/projects/cleanslice-robot/chassis-rear-three-quarter.jpg",
        alt: "Rear three-quarter view showing white structural stepper mounts, power enclosure, and vertically mounted control board",
        caption:
          "Rear three-quarter view showing white structural stepper mounts, power enclosure, and vertically mounted control board.",
      },
      {
        src: "/images/projects/cleanslice-robot/rear-embedded-electronics.jpg",
        alt: "Close-up of the embedded control board featuring microcontroller, dual stepper motor drivers with heatsinks, and motor wiring harness",
        caption:
          "Close-up of the embedded control board featuring the microcontroller, dual stepper motor drivers with heatsinks, and motor wiring harness.",
      },
      {
        src: "/images/projects/cleanslice-robot/top-down-drive-layout.jpg",
        alt: "Overhead view of the symmetrical dual stepper drive configuration and DC-DC power conversion stage",
        caption:
          "Overhead view of the symmetrical dual stepper drive configuration and DC-DC power conversion stage.",
      },
      {
        src: "/images/projects/cleanslice-robot/floor-grid-testing.jpg",
        alt: "Top-down view of the CleanSlice mobility prototype positioned on floor grid reference lines during testing",
        caption:
          "Top-down view of the CleanSlice mobility prototype positioned on floor grid reference lines during testing.",
      },
    ],

    overview: [
      "CleanSlice is an intelligent autonomous floor-cleaning robotic prototype that integrates custom-developed software with custom embedded mobility hardware.",
      "Inspired by CAD/CAM toolpath slicers used in digital fabrication, the system translates digital floor plans directly into structured cleaning trajectories executed by a two-wheeled differential-drive robot chassis.",
      "Positioned strictly as an engineering R&D prototype (rather than a retail consumer appliance), CleanSlice pairs predefined cleaning patterns, autonomous navigation, interruption-resume capability, and integrated brush and vacuum cleaning mechanisms.",
    ],

    problemAddressed: [
      "Unstructured or purely reactive cleaning movement can repeatedly revisit some floor zones while leaving others uncovered.",
      "Low-cost robotics learners and makers often lack transparent platforms that clearly link digital geometry and trajectory-planning software to physical wheel motion.",
      "CleanSlice explores a CAD/CAM-inspired approach: treating a room layout like a manufacturable workpiece and generating predictable, resumable cleaning paths that connect digital planning directly to embedded execution.",
    ],

    systemArchitecture: {
      summary:
        "A digital floor plan is processed by the custom CAD/CAM-inspired slicer to generate structured cleaning trajectories and predefined patterns. Those path commands feed the embedded microcontroller board mounted vertically on the rear of the chassis, which drives dual heatsinked stepper motor drivers for precise differential-drive motion alongside power regulation and integrated brush/vacuum cleaning mechanisms.",
      flow: [
        {
          label: "Digital Floor Plan",
          role: "Input geometry representing the floor area to be cleaned.",
        },
        {
          label: "CAD/CAM Cleaning Slicer",
          role: "Custom software generating structured cleaning trajectories and predefined patterns.",
        },
        {
          label: "Embedded Microcontroller",
          role: "Executes path commands, autonomous navigation, and interruption-resume state tracking.",
        },
        {
          label: "Dual Stepper Drivers",
          role: "Heatsinked driver modules converting step signals into synchronized wheel actuation.",
        },
        {
          label: "Differential-Drive Chassis",
          role: "Two-wheeled stepper platform translating digital paths into physical floor movement.",
        },
        {
          label: "Brush & Vacuum Mechanisms",
          role: "Integrated cleaning subsystems paired with the planned floor trajectory.",
        },
      ],
      disciplines: [
        "Robotics",
        "Automation",
        "Trajectory Planning",
        "Embedded Systems",
        "Intelligent Cleaning Tech",
      ],
    },

    howItWorks: [
      {
        step: "01",
        title: "Process the Digital Floor Plan",
        detail:
          "A digital representation of the target floor layout is loaded into CleanSlice's CAD/CAM-inspired slicing software.",
      },
      {
        step: "02",
        title: "Generate Cleaning Trajectories",
        detail:
          "The slicer produces structured, predefined cleaning patterns — establishing a direct digital-to-physical correspondence between the plan and robot movement.",
      },
      {
        step: "03",
        title: "Embedded Execution & Navigation",
        detail:
          "Path commands run on the rear-mounted microcontroller, which coordinates the dual stepper motor drivers for symmetrical differential-drive motion.",
      },
      {
        step: "04",
        title: "Active Cleaning Integration",
        detail:
          "As the robot follows the generated trajectory, integrated brush and vacuum cleaning mechanisms perform floor cleaning along the path.",
      },
      {
        step: "05",
        title: "Interruption & Resume Handling",
        detail:
          "When cleaning is interrupted, the control workflow supports resuming from the interrupted trajectory state rather than starting coverage over blindly.",
      },
    ],

    hardwareComponents: [
      {
        name: "Embedded Microcontroller Control Board",
        subsystem: "Compute & Control",
        role: "Vertically mounted rear perfboard housing the microcontroller and wiring harness governing trajectory execution.",
      },
      {
        name: "Dual Stepper Motor Drivers (with Heatsinks)",
        subsystem: "Motor Drive",
        role: "Two heatsinked stepper driver modules supplying coordinated step/direction drive to the left and right wheel motors.",
      },
      {
        name: "Symmetrical Dual Stepper Motors & 3D-Printed Wheels",
        subsystem: "Differential Drive",
        role: "Two-wheeled drive configuration seated inside white 3D-printed structural stepper brackets.",
      },
      {
        name: "Central Battery Unit & DC-DC Power Stage",
        subsystem: "Power System",
        role: "Central onboard battery enclosure paired with a top-mounted DC-DC power conversion and regulation board.",
      },
      {
        name: "Integrated Brush & Vacuum Mechanisms",
        subsystem: "Cleaning Subsystem",
        role: "Mechanical brush and vacuum assemblies paired conceptually and structurally with the autonomous cleaning architecture.",
      },
    ],

    softwareAndTech: [
      {
        name: "CAD/CAM-Inspired Floor-Plan Slicer",
        group: "Path Planning",
        role: "Custom-developed software translating digital floor layouts into structured cleaning paths.",
      },
      {
        name: "Trajectory Generation & Predefined Patterns",
        group: "Automation Logic",
        role: "Creates repeatable coverage paths bridging digital planning and physical chassis movement.",
      },
      {
        name: "Embedded Robot Control Firmware",
        group: "Embedded Systems",
        role: "Manages differential-drive stepper actuation, autonomous navigation, and interruption-resume logic.",
      },
      {
        name: "3D CAD & Rapid Prototyping",
        group: "Mechanical Design",
        role: "Used to fabricate the structural stepper mounts, wheels, and compact chassis components.",
      },
    ],

    keyFeatures: [
      {
        title: "CAD/CAM-Inspired Floor-Plan Slicing",
        description:
          "Converts digital floor layouts directly into structured cleaning toolpaths — inspired by digital fabrication slicers.",
        status: "Core Prototype",
      },
      {
        title: "Digital-to-Physical Trajectory Mapping",
        description:
          "Establishes a transparent link between generated software paths and physical differential-drive wheel motion.",
        status: "Core Prototype",
      },
      {
        title: "Predefined Cleaning Patterns & Autonomous Navigation",
        description:
          "Drives repeatable coverage paths on the two-wheeled stepper mobility platform (pictured on floor grid reference lines during testing).",
        status: "Core Prototype",
      },
      {
        title: "Interruption-Resume Functionality",
        description:
          "Supports pausing and resuming cleaning workflows instead of losing track of planned coverage.",
        status: "Core Prototype",
      },
      {
        title: "Integrated Brush & Vacuum Architecture",
        description:
          "Combines embedded mobility with brush and vacuum cleaning mechanisms inside one robotic system concept.",
        status: "Core Prototype",
      },
    ],

    innovationAndApplications: {
      innovation: [
        "Applies CAD/CAM slicing principles from CNC and 3D printing directly to autonomous floor-cleaning trajectory generation.",
        "Integrates custom-developed path-planning software with accessible, serviceable differential-drive stepper hardware and a clean vertical electronics layout.",
        "Demonstrates interruption-resume workflow design suitable for structured indoor robotics experimentation.",
      ],
      applications: [
        "Autonomous indoor floor-cleaning robotics R&D.",
        "Educational testbed linking path planning, CAD/CAM concepts, and differential-drive kinematics.",
        "Extensible mobile platform for structured surface-coverage automation.",
      ],
    },
  },

  /* ── PROJECT 04 ─────────────────────────────────────────────────────────── */
  {
    slug: "nexasense-iot-monitoring-system",
    index: "04",
    title: "All-in-One IoT Monitoring System (NEXASENSE)",
    shortTitle: "NEXASENSE IoT Platform",
    classification: "Active System Architecture · MVP Build",
    statusBadge: "In Development · MVP Architecture",
    tier: "in-development",
    blueprint: "nexasense",
    statusNote:
      "Active MVP architecture and firmware development. No deployment counts, uptime figures, or external live-demo links are claimed at this stage.",
    intro:
      "An offline-resilient, modular, AI-powered physical monitoring ecosystem uniting water, power, fire safety, and environmental telemetry under one plug-and-play edge hub and dynamic command-center dashboard.",
    domainTags: [
      "IoT Platform",
      "ESP32-S3",
      "Edge AI",
      "FastAPI",
      "TimescaleDB",
      "MQTT / Modbus",
      "React",
    ],
    accent: {
      label: "Edge IoT Platform",
      badgeClass: "border-teal/35 bg-teal/[0.08] text-teal",
      borderHoverClass: "hover:border-teal/55",
      dotColor: "#0D9488",
      softGradient:
        "linear-gradient(135deg, rgba(13,148,136,0.12) 0%, rgba(14,165,233,0.08) 100%)",
    },
    gallery: [],
    galleryNotice:
      "Active MVP architecture and firmware development — subsystem hardware photographs and field test logs will be published once bench milestones are validated.",

    overview: [
      "NEXASENSE is designed as an offline-resilient, modular physical monitoring ecosystem that unifies water systems, electrical power, fire safety, and environmental telemetry inside one cohesive architecture.",
      "Rather than deploying disconnected single-purpose sensors, the platform pairs a universal ESP32-S3 edge hub (NEXA Core / Core Lite) with auto-identifying, plug-and-play sensor modules and a bilingual English/Amharic React command center.",
    ],
    problemAddressed: [
      "Facilities and campuses frequently rely on isolated, brittle monitoring boxes from incompatible vendors—or have no continuous monitoring at all—making cross-system root-cause diagnosis difficult during power interruptions and infrastructure faults.",
      "Imported proprietary monitoring systems are expensive to expand and difficult to repair locally when power outages, dust, or damaged sensor nodes disrupt operations.",
    ],
    systemArchitecture: {
      summary:
        "Standardized plug-and-play sensor modules connect to a universal ESP32-S3 edge hub featuring local outage buffering and deterministic safety guardrails. Data streams over MQTT and Modbus into a FastAPI backend and TimescaleDB time-series store serving a dynamic React command center.",
      flow: [
        {
          label: "Plug-and-Play Sensor Modules",
          role: "Standardized auto-identifying nodes (NEXA-WATER, NEXA-POWER, plus expandable domain modules) built from affordable, locally replaceable parts.",
        },
        {
          label: "NEXA Core / Core Lite (ESP32-S3)",
          role: "Universal edge hub handling local acquisition, outage buffering, deterministic safety guardrails, and edge intelligence.",
        },
        {
          label: "MQTT & Modbus Telemetry Bus",
          role: "Lightweight messaging and industrial protocol layer carrying structured readings from edge nodes to backend services.",
        },
        {
          label: "FastAPI Backend & TimescaleDB",
          role: "API ingestion, module discovery, and time-series storage designed for multi-domain historical queries.",
        },
        {
          label: "Cross-Domain Intelligence Layer",
          role: "Anomaly detection and cross-domain correlation (e.g., linking power anomalies directly to water system faults) paired with deterministic guardrails.",
        },
        {
          label: "Dynamic React Command Center",
          role: "Bilingual (English & Amharic) web UI that dynamically generates workspaces based on whichever modules are installed.",
        },
      ],
      disciplines: [
        "Embedded IoT (ESP32-S3)",
        "Edge AI & Correlation",
        "Industrial Protocols",
        "Time-Series Backend",
        "Bilingual UI Design",
      ],
    },
    howItWorks: [
      {
        step: "01",
        title: "Module Auto-Identification",
        detail:
          "Connecting a standardized node such as NEXA-WATER or NEXA-POWER lets the universal hub recognize its domain type without manual reconfiguration.",
      },
      {
        step: "02",
        title: "Offline-Resilient Acquisition",
        detail:
          "The ESP32-S3 edge hub collects readings locally, enforces deterministic safety guardrails, and buffers telemetry during connectivity or grid outages.",
      },
      {
        step: "03",
        title: "Telemetry Transport & Storage",
        detail:
          "Structured records move over MQTT and Modbus into the FastAPI service and are persisted in TimescaleDB for time-series analysis.",
      },
      {
        step: "04",
        title: "Cross-Domain Fault Correlation",
        detail:
          "Analytics correlate simultaneous signals across subsystems—such as associating electrical power anomalies directly with water system faults—rather than generating isolated alerts.",
      },
      {
        step: "05",
        title: "Dynamic Bilingual Workspace",
        detail:
          "The React dashboard adapts automatically to the active hardware inventory, presenting unified monitoring views in both English and Amharic.",
      },
    ],
    hardwareComponents: [
      {
        name: "NEXA Core / Core Lite Edge Hub",
        subsystem: "Edge Compute",
        role: "ESP32-S3-based universal controller for local acquisition, outage buffering, deterministic safety rules, and edge intelligence.",
      },
      {
        name: "NEXA-WATER Module",
        subsystem: "Domain Sensor Node",
        role: "Plug-and-play water-system monitoring module using standardized interfaces and locally replaceable parts.",
      },
      {
        name: "NEXA-POWER Module",
        subsystem: "Domain Sensor Node",
        role: "Plug-and-play electrical monitoring node feeding power anomaly signals into cross-domain diagnostics.",
      },
      {
        name: "Expandable Fire & Environmental Modules",
        subsystem: "Modular Expansion",
        role: "Planned standardized module slots extending coverage to fire safety and environmental conditions under the same hub.",
      },
    ],
    softwareAndTech: [
      {
        name: "ESP32-S3 Edge Firmware",
        group: "Embedded Systems",
        role: "Local sensor polling, module identification, outage buffering, deterministic safety guardrails, and edge processing.",
      },
      {
        name: "MQTT & Modbus",
        group: "Telemetry Protocols",
        role: "Interoperable device-to-hub and hub-to-server communication across IoT and industrial instrumentation.",
      },
      {
        name: "FastAPI",
        group: "Backend API",
        role: "Telemetry ingestion, module registry, rule orchestration, and API access for the dashboard.",
      },
      {
        name: "TimescaleDB",
        group: "Time-Series Database",
        role: "Structured storage and querying of multi-domain historical sensor streams.",
      },
      {
        name: "Edge AI & Cross-Domain Analytics",
        group: "Intelligence Layer",
        role: "Anomaly detection and cross-domain event correlation paired with deterministic safety guardrails.",
      },
      {
        name: "React Command Center (EN / Amharic)",
        group: "Frontend Dashboard",
        role: "Dynamically generated workspaces per installed module with bilingual English and Amharic support.",
      },
    ],
    keyFeatures: [
      {
        title: "Offline-Resilient Edge Buffering",
        description:
          "Continues local acquisition and safety checks during network or power disruptions using local buffering at the ESP32-S3 hub.",
        status: "Core Prototype",
      },
      {
        title: "Plug-and-Play Modular Ecosystem",
        description:
          "Auto-identifying domain modules (NEXA-WATER, NEXA-POWER, expandable slots) designed around locally replaceable components.",
        status: "Core Prototype",
      },
      {
        title: "Cross-Domain Anomaly Correlation",
        description:
          "Connects events across domains (such as linking electrical faults directly to water system issues) with deterministic guardrails.",
        status: "Core Prototype",
      },
      {
        title: "Dynamic Bilingual Dashboard",
        description:
          "React UI builds monitoring workspaces automatically per installed module in both English and Amharic.",
        status: "Core Prototype",
      },
    ],
    innovationAndApplications: {
      innovation: [
        "Consolidates water, power, fire safety, and environmental telemetry under one universal edge architecture instead of siloed proprietary devices.",
        "Pairs AI-assisted cross-domain correlation with deterministic safety guardrails so critical decisions never depend blindly on black-box models.",
        "Designed specifically for repairability, outage resilience, and bilingual English/Amharic accessibility.",
      ],
      applications: [
        "Universities, engineering laboratories, and makerspace facility monitoring.",
        "Small industrial workshops, clinics, and commercial buildings needing unified utility and safety visibility.",
        "Smart infrastructure pilot programs where offline continuity and local maintainability matter.",
      ],
    },
  },

  /* ── PROJECT 05 ─────────────────────────────────────────────────────────── */
  {
    slug: "electric-kart-ev-platform",
    index: "05",
    title: "Electric Kart — Custom EV Platform",
    shortTitle: "Electric Kart EV",
    classification: "Flagship Upcoming Mega Project · Architecture Phase",
    statusBadge: "Upcoming Flagship · Architecture Phase",
    tier: "upcoming-flagship",
    featured: true,
    blueprint: "evkart",
    statusNote:
      "Architecture phase — all powertrain, battery, and mechanical specs are currently In Sizing / Pre-Bench Validation. No fabrication photos yet — build log upcoming.",
    intro:
      "My largest upcoming multidisciplinary mega project—a ground-up custom electric kart integrating structural chassis fabrication, high-current EV powertrain and BMS integration, safety-critical vehicle control electronics, and live embedded diagnostics.",
    domainTags: [
      "Flagship Mega Project",
      "EV Powertrain",
      "Embedded Systems",
      "Mechanical Fabrication",
      "Telemetry",
    ],
    accent: {
      label: "Flagship EV Mega Project",
      badgeClass: "border-amber/50 bg-amber/15 text-ink",
      borderHoverClass: "hover:border-amber/70",
      dotColor: "#F59E0B",
      softGradient:
        "linear-gradient(135deg, rgba(245,158,11,0.14) 0%, rgba(13,148,136,0.12) 100%)",
    },
    gallery: [],
    galleryNotice:
      "No fabrication photos yet — build log upcoming. All motor, battery pack, range, and speed parameters remain In Sizing / Pre-Bench Validation until physical bench tests are executed.",

    overview: [
      "The Electric Kart — Custom EV Platform is my largest upcoming multidisciplinary mega project, conceived as a ground-up electric vehicle engineering program combining mechanical fabrication, high-current powertrain integration, safety-critical control electronics, and live embedded diagnostics.",
      "Every subsystem is currently in the architecture and sizing phase (`In Sizing / Pre-Bench Validation`). Fabrication logs, component specs, and measured test results will be published strictly as subsystems complete staged bench verification.",
    ],
    problemAddressed: [
      "Local hands-on electric-mobility engineering requires more than assembling off-the-shelf consumer kits: students and makers need real exposure to high-current safety interlocks, BMS protection, pre-charge sequencing, brake-priority cutoffs, and serviceable chassis fabrication.",
      "Designing a workshop-manufacturable EV kart creates a structured platform for integrating mechanical, electrical, thermal, and embedded control disciplines safely.",
    ],
    systemArchitecture: {
      summary:
        "A modular EV architecture separating mechanical chassis/drivetrain, traction energy & BMS protection, safety-critical embedded Vehicle Control Unit (VCU), and non-intrusive diagnostic telemetry for staged subsystem bench validation.",
      flow: [
        {
          label: "Traction Battery Pack & BMS",
          role: "Energy storage protected by thermal and overcurrent monitoring (In Sizing / Pre-Bench Validation).",
        },
        {
          label: "Pre-Charge & E-Stop Interlocks",
          role: "Hardware safety chain enforcing controlled bus energization and immediate latched emergency cutoff.",
        },
        {
          label: "Embedded VCU",
          role: "Safety-critical vehicle control unit managing throttle mapping, brake-priority cutoff, pre-charge sequencing, and fault handling.",
        },
        {
          label: "Motor Controller & Drive Motor",
          role: "Programmable inverter/controller driving the electric traction motor (In Sizing / Pre-Bench Validation).",
        },
        {
          label: "Axle Drivetrain, Chassis & Brakes",
          role: "Workshop-fabricable structural frame, steering geometry, axle transmission, and mechanical braking.",
        },
        {
          label: "Live Telemetry & Diagnostics",
          role: "Pack voltage, current draw, temperatures, RPM, and speed readout supporting staged subsystem bench testing.",
        },
      ],
      disciplines: [
        "EV Powertrain & BMS",
        "Safety-Critical Embedded VCU",
        "Chassis & Mechanical Fabrication",
        "High-Current Protection",
        "Telemetry & Bench Validation",
      ],
    },
    howItWorks: [
      {
        step: "01",
        title: "Interlock & Pre-Charge Check",
        detail:
          "Before the high-current traction bus closes, the VCU verifies hardware E-Stop interlocks and executes pre-charge sequencing to protect controller capacitors and contactors.",
      },
      {
        step: "02",
        title: "Throttle Mapping & Brake Priority",
        detail:
          "Driver throttle input is conditioned by the embedded VCU. Mechanical brake actuation triggers a brake-priority cutoff so braking always overrides propulsion commands.",
      },
      {
        step: "03",
        title: "Powertrain & BMS Protection",
        detail:
          "The programmable motor controller delivers torque while the BMS continuously supervises thermal and overcurrent protection boundaries.",
      },
      {
        step: "04",
        title: "Mechanical Transmission & Braking",
        detail:
          "Power routes through the serviceable rear axle drivetrain, guided by workshop-fabricated steering geometry and backed by mechanical braking.",
      },
      {
        step: "05",
        title: "Staged Telemetry Diagnostics",
        detail:
          "Live diagnostics capture pack voltage, current draw, temperatures, RPM, and speed during bench and progressive track validation.",
      },
    ],
    hardwareComponents: [
      {
        name: "Custom Structural Chassis Frame",
        subsystem: "Chassis & Mechanical (In Sizing)",
        role: "Welded tubular frame, steering geometry, and mounting bays engineered for workshop fabrication and serviceability.",
      },
      {
        name: "Axle Drivetrain & Mechanical Braking",
        subsystem: "Mechanical (In Sizing)",
        role: "Rear axle power transmission paired with dedicated mechanical braking system.",
      },
      {
        name: "Electric Drive Motor & Controller",
        subsystem: "Powertrain (In Sizing / Pre-Bench Validation)",
        role: "Electric traction motor coupled to a programmable motor controller; ratings remain under sizing.",
      },
      {
        name: "Traction Battery Pack & BMS",
        subsystem: "Energy Storage (In Sizing / Pre-Bench Validation)",
        role: "Traction pack paired with a Battery Management System providing thermal and overcurrent protection.",
      },
      {
        name: "Embedded Vehicle Control Unit (VCU)",
        subsystem: "Control & Safety Electronics",
        role: "Handles throttle mapping, brake-priority cutoff, pre-charge sequencing, fault states, and hardware E-Stop interlocks.",
      },
      {
        name: "Diagnostic Telemetry Unit",
        subsystem: "Telemetry & Validation",
        role: "Monitors pack voltage, current draw, temperatures, RPM, and speed for staged subsystem testing.",
      },
    ],
    softwareAndTech: [
      {
        name: "Embedded VCU Safety Firmware",
        group: "Control & Safety",
        role: "State machine covering pre-charge sequencing, throttle mapping, brake-priority cutoff, fault latching, and E-Stop interlocks.",
      },
      {
        name: "Motor Controller Configuration",
        group: "Powertrain",
        role: "Programmable torque/current limits and fault protection tuned during bench validation.",
      },
      {
        name: "Telemetry & Diagnostics Logging",
        group: "Validation",
        role: "Live capture of voltage, current draw, temperatures, RPM, and speed for staged subsystem verification.",
      },
      {
        name: "Mechanical CAD & Structural Sizing",
        group: "Mechanical Design",
        role: "Frame layout, steering geometry, component packaging, and workshop fabrication drawings.",
      },
    ],
    keyFeatures: [
      {
        title: "Workshop-Fabricable Structural Design",
        description:
          "Chassis, steering geometry, axle drivetrain, and mechanical braking conceived for local fabrication and easy maintenance.",
        status: "Core Prototype",
      },
      {
        title: "BMS Thermal & Overcurrent Protection",
        description:
          "Traction battery pack architecture pairs energy delivery with thermal and overcurrent safeguards (In Sizing / Pre-Bench Validation).",
        status: "Core Prototype",
      },
      {
        title: "Safety-Critical VCU & E-Stop Interlocks",
        description:
          "Dedicated control electronics managing throttle mapping, brake-priority cutoff, pre-charge sequencing, fault handling, and E-Stop.",
        status: "Core Prototype",
      },
      {
        title: "Staged Telemetry Diagnostics",
        description:
          "Live readout architecture for pack voltage, current draw, temperatures, RPM, and speed across bench testing stages.",
        status: "Core Prototype",
      },
    ],
    innovationAndApplications: {
      innovation: [
        "Brings disciplined EV safety engineering—pre-charge, brake-priority cutoff, fault latching, BMS thermal/overcurrent limits—into a custom workshop-built platform.",
        "Integrates mechanical fabrication, high-current electrical systems, embedded VCU firmware, and telemetry diagnostics in one unified flagship build.",
        "Strictly staged validation plan: no ratings published until confirmed by physical bench testing.",
      ],
      applications: [
        "Hands-on EV powertrain, BMS, and safety-critical embedded systems R&D.",
        "Open local engineering showcase demonstrating full-stack electric mobility architecture.",
        "Reusable testbed for future lightweight electric utility vehicle concepts.",
      ],
    },
  },
];

export function getEngineeringProjectBySlug(slug: string): EngineeringProject | undefined {
  return engineeringProjects.find((p) => p.slug === slug);
}
