/// ─────────────────────────────────────────────────────────────────────────────
///  SINGLE SOURCE OF TRUTH — Fasil Tariku Wondafrash Android Portfolio
/// ─────────────────────────────────────────────────────────────────────────────
///  Edit this file to update profile details, projects, active lab builds,
///  future horizon milestones, experience, education, toolkit, and links.
///
///  HOW TO ADVANCE A PROJECT ALONG THE TRAJECTORY TIMELINE:
///   • Change its stage: TrajectoryStage.future → .building → .built
///   • Move a completed lab build into `builtProjects`
///   • Move an upcoming milestone into `currentProjects`
/// ─────────────────────────────────────────────────────────────────────────────
library;

/// Optional public certificates archive URL. Leave empty ("") to hide the link.
const String certificatesUrl = '';

enum TrajectoryStage { built, building, future }

enum SchematicKind { oxygen, ppe, assistive, cnc, delta, turbine, evkart, nexasense }

class SpecItem {
  const SpecItem({required this.label, required this.value});
  final String label;
  final String value;
}

class PhotoItem {
  const PhotoItem({
    required this.assetPath,
    required this.caption,
    this.isHero = false,
  });

  final String assetPath;
  final String caption;
  final bool isHero;
}

class Project {
  const Project({
    required this.id,
    required this.index,
    required this.title,
    required this.shortTitle,
    required this.category,
    required this.keyMetric,
    required this.period,
    required this.collaboratorLabel,
    required this.summary,
    required this.challenge,
    required this.solution,
    required this.specs,
    required this.collaborators,
    required this.impact,
    required this.schematic,
    this.stage = TrajectoryStage.built,
    this.photos = const [],
    this.proofCertIds = const [],
    this.verifyUrl,
    this.verifyLabel,
  });

  final String id;
  final String index;
  final String title;
  final String shortTitle;
  final String category;
  final String keyMetric;
  final String period;
  final String collaboratorLabel;
  final String summary;
  final String challenge;
  final String solution;
  final List<SpecItem> specs;
  final List<String> collaborators;
  final List<String> impact;
  final SchematicKind schematic;
  final TrajectoryStage stage;
  final List<PhotoItem> photos;
  final List<String> proofCertIds;
  final String? verifyUrl;
  final String? verifyLabel;
}

class CertificateRecord {
  const CertificateRecord({
    required this.id,
    required this.title,
    required this.issuer,
    required this.date,
    required this.category,
    required this.assetPath,
    required this.caption,
    this.verifyUrl,
    this.verifyLabel,
  });

  final String id;
  final String title;
  final String issuer;
  final String date;
  final String category;
  final String assetPath;
  final String caption;
  final String? verifyUrl;
  final String? verifyLabel;

  PhotoItem toPhotoItem() => PhotoItem(
        assetPath: assetPath,
        caption: '$title ($issuer, $date). $caption',
      );
}

class EndorsementRecord {
  const EndorsementRecord({
    required this.name,
    required this.role,
    required this.organization,
    required this.date,
    required this.quote,
  });

  final String name;
  final String role;
  final String organization;
  final String date;
  final String quote;
}

const String openWhoVerifyUrl =
    'https://openwho.org/verify/xopip-cazed-godyk-sopyt-ceged';

/// Active Lab Build card in Chapter 2 ("Building Now at SiT").
/// Append a new entry here to showcase another active build.
class CurrentProject {
  const CurrentProject({
    required this.id,
    required this.code,
    required this.title,
    required this.status,
    required this.progress,
    required this.domain,
    required this.period,
    required this.summary,
    required this.focus,
    required this.tools,
    required this.nextMilestone,
    this.isLocalDraft = false,
    this.detailSlug,
  });

  final String id;
  final String code;
  final String title;
  final String status; // "Prototyping" | "Bench Testing" | "In Development"
  final double progress; // 0.0 – 1.0
  final String domain;
  final String period;
  final String summary;
  final List<String> focus;
  final List<String> tools;
  final String nextMilestone;
  final bool isLocalDraft;
  final String? detailSlug;

  Map<String, dynamic> toJson() => {
        'id': id,
        'code': code,
        'title': title,
        'status': status,
        'progress': progress,
        'domain': domain,
        'period': period,
        'summary': summary,
        'focus': focus,
        'tools': tools,
        'nextMilestone': nextMilestone,
      };

  factory CurrentProject.fromJson(Map<String, dynamic> json) => CurrentProject(
        id: json['id'] as String? ?? 'draft',
        code: json['code'] as String? ?? 'LAB',
        title: json['title'] as String? ?? 'Lab Draft',
        status: json['status'] as String? ?? 'Prototyping',
        progress: (json['progress'] as num?)?.toDouble() ?? 0.25,
        domain: json['domain'] as String? ?? 'SiT Lab',
        period: json['period'] as String? ?? 'Active',
        summary: json['summary'] as String? ?? '',
        focus: (json['focus'] as List<dynamic>? ?? const [])
            .map((e) => e.toString())
            .toList(),
        tools: (json['tools'] as List<dynamic>? ?? const [])
            .map((e) => e.toString())
            .toList(),
        nextMilestone: json['nextMilestone'] as String? ?? 'Define next check.',
        isLocalDraft: true,
      );
}

/// Future Horizon milestone in Chapter 3 ("Future Pathway").
/// Move into `currentProjects` (stage: building) once work begins.
class FutureMilestone {
  const FutureMilestone({
    required this.id,
    required this.code,
    required this.tag,
    required this.title,
    required this.summary,
    required this.vision,
    required this.domain,
    this.featured = false,
    this.detailSlug,
    this.specsNote,
    this.tags = const [],
  });

  final String id;
  final String code;
  final String tag;
  final String title;
  final String summary;
  final String vision;
  final String domain;
  final bool featured;
  final String? detailSlug;
  final String? specsNote;
  final List<String> tags;
}

class ExperienceItem {
  const ExperienceItem({
    required this.role,
    required this.org,
    required this.period,
    required this.description,
    required this.tags,
    this.location,
    this.current = false,
  });

  final String role;
  final String org;
  final String period;
  final String? location;
  final bool current;
  final String description;
  final List<String> tags;
}

class FellowshipItem {
  const FellowshipItem({
    required this.title,
    required this.meta,
    required this.description,
    required this.tags,
    this.highlight = false,
  });

  final String title;
  final String meta;
  final String description;
  final bool highlight;
  final List<String> tags;
}

class EducationItem {
  const EducationItem({
    required this.degree,
    required this.school,
    required this.period,
    required this.result,
  });

  final String degree;
  final String school;
  final String period;
  final String result;
}

class MetricItem {
  const MetricItem({
    required this.value,
    required this.label,
    required this.numericTarget,
    required this.suffix,
    required this.prefix,
    this.decimals = 0,
    this.highlight = false,
  });

  final String value;
  final String label;
  final double numericTarget;
  final String prefix;
  final String suffix;
  final int decimals;
  final bool highlight;
}

class SkillDomain {
  const SkillDomain({
    required this.code,
    required this.title,
    required this.skills,
  });

  final String code;
  final String title;
  final List<String> skills;
}

class MediaFeature {
  const MediaFeature({
    required this.title,
    required this.outlet,
    required this.badge,
    required this.description,
    required this.url,
    required this.schematic,
  });

  final String title;
  final String outlet;
  final String badge;
  final String description;
  final String url;
  final SchematicKind schematic;
}

class PortfolioProfile {
  static const String name = 'Fasil Tariku Wondafrash';
  static const String shortName = 'Fasil Tariku';
  static const String monogram = 'FTW';
  static const String currentRole = 'Lab Supervisor @ SiT';
  static const String rolePeriod = 'Sep 25 – Present';
  static const String location = 'Addis Ababa, Ethiopia';
  static const String locationShort = 'ADDIS ABABA';
  static const String coordinates = '9.0192° N · 38.7525° E';
  static const String headline =
      'Engineering life-saving hardware from local resources.';
  static const String bio =
      'Lab Supervisor at SiT in Addis Ababa. Former Lecturer at Bahir Dar '
      'University, former Coordinator of Seifu-BiT Makerspace, and Medical '
      'Device Innovator bridging Cambridge-level precision with Ethiopian '
      'resilience.';
  static const String portraitAsset = 'assets/images/fasil_portrait.jpg';
  static const String bundledCvAsset = 'assets/cv/Fasil-Tariku-CV.pdf';

  // Direct Contacts
  static const String telegramHandle = '@FA16AD';
  static const String telegramUrl = 'https://t.me/FA16AD';
  static const String primaryEmail = 'fata41389@gmail.com';
  static const String academicEmail = 'fasil.tariku@bdu.edu.et';
  static const String phoneDisplay = '(+251) 941 68 32 69';
  static const String phoneUri = 'tel:+251941683269';
  static const String linkedinUrl =
      'https://www.linkedin.com/in/fasil-tariku-909274433/';
  static const String youtubeUrl =
      'https://www.youtube.com/channel/UCvljEgX447-Xg6ev-akIu9g';

  static const String referencesNote =
      'Academic & International References (University of Cambridge / CGE / '
      'Bahir Dar University) available upon request.';
}

const PhotoItem mscGraduationLetterPhoto = PhotoItem(
  assetPath: 'assets/evidence/msc-graduation-letter.jpg',
  caption:
      'Official Registrar letter (Ref: BiT/Reg/0199/2018 · Senate No. 003/2018 E.C., Mar 26, 2026) confirming MSc in Electro Mechanical Engineering, CGPA 3.93, thesis result Very Good.',
  isHero: true,
);

const List<MetricItem> impactMetrics = [
  MetricItem(
    value: '10 LPM / 90±3%',
    label: 'Portable Medical Oxygen Concentrator (OVSI)',
    numericTarget: 10,
    prefix: '',
    suffix: ' LPM · 90±3%',
  ),
  MetricItem(
    value: '2,000+',
    label: 'COVID-19 Hospital PPE Units Produced',
    numericTarget: 2000,
    prefix: '',
    suffix: '+',
  ),
  MetricItem(
    value: '\$5,000 USD',
    label: 'Bruh-Ethiopia National Entrepreneurship Winner (2023)',
    numericTarget: 5000,
    prefix: '\$',
    suffix: ' USD',
    highlight: true,
  ),
  MetricItem(
    value: '3.93 / 4.00',
    label: 'MSc Electromechanical Engineering (Great Distinction)',
    numericTarget: 3.93,
    prefix: '',
    suffix: ' / 4.00',
    decimals: 2,
  ),
];

const List<Project> builtProjects = [
  Project(
    id: 'oxygen-concentrator',
    index: '01',
    title: 'Portable Medical Oxygen Concentrator (OVSI)',
    shortTitle: 'OVSI O₂ Concentrator',
    category: 'MedTech · Global Collaboration',
    keyMetric: '10 LPM · 90±3% O₂ · 20 PSI',
    period: '2020 – Ongoing',
    collaboratorLabel: 'CGE · Cambridge',
    summary:
        'Rugged, low-cost medical oxygen concentrator co-developed for '
        'low-resource healthcare environments with unstable power and harsh '
        'operating conditions.',
    challenge:
        'Hospitals in low-resource settings face unreliable oxygen supply, '
        'voltage swings, heat, humidity, and dust — causing imported machines '
        'to fail with no locally sourced spare parts.',
    solution:
        'A ruggedised PSA concentrator co-engineered with UK and Ethiopian '
        'partners: hardened against heat, humidity, 0.5-micron dust, and '
        '110–260 V unstable power using locally maintainable parts.',
    specs: [
      SpecItem(label: 'Flow Rate', value: '10 LPM'),
      SpecItem(label: 'Oxygen Purity', value: '90 ± 3 %'),
      SpecItem(label: 'Outlet Pressure', value: '20 PSI'),
      SpecItem(label: 'Ambient Rating', value: '≤ 40 °C · 95 % RH'),
      SpecItem(label: 'Dust Protection', value: '0.5 µm filtration'),
      SpecItem(label: 'Power Protection', value: '110 – 260 V unstable grid'),
      SpecItem(label: 'Duty Cycle', value: 'Intermittent'),
      SpecItem(label: 'Serviceability', value: 'Locally available spare parts'),
    ],
    collaborators: [
      'Center for Global Equality (CGE, UK)',
      'University of Cambridge',
      'Cambridge Precision Ltd',
      'Bahir Dar University',
    ],
    impact: [
      'Targets dependable oxygen therapy where supply chains are fragile.',
      'Builds local engineering capacity for medical device maintenance.',
      'Featured by Amhara Mass Media Agency (AMN).',
    ],
    schematic: SchematicKind.oxygen,
    photos: [
      PhotoItem(
        assetPath: 'assets/images/projects/oxygen-concentrator-ovsi/exterior-enclosure-flowmeter.jpg',
        caption:
            'Sheet-metal prototype enclosure featuring an angled front instrument panel with oxygen flowmeter, display bay, and side thermal ventilation.',
        isHero: true,
      ),
      PhotoItem(
        assetPath: 'assets/images/projects/oxygen-concentrator-ovsi/internal-heat-exchanger-tank.jpg',
        caption:
            'Open rear assembly showing the blue surge/pressure tank, coiled copper cooling heat exchanger, pneumatic tubing, and slotted steel internal chassis.',
      ),
      PhotoItem(
        assetPath: 'assets/images/projects/oxygen-concentrator-ovsi/internal-psa-sieve-beds.jpg',
        caption:
            'Internal pressure swing adsorption (PSA) assembly highlighting the twin aluminum sieve columns, pneumatic manifold, and collaborative University of Cambridge / BiTec build hardware.',
      ),
    ],
    proofCertIds: [
      'bit-ovsi-confirmation',
      'openwho-respiratory-2023',
      'bitec-ovsi-delta-medtech',
    ],
    verifyUrl: openWhoVerifyUrl,
    verifyLabel: 'Verify Live on OpenWHO',
  ),
  Project(
    id: 'covid-ppe',
    index: '02',
    title: 'COVID-19 Rapid PPE Manufacturing Response',
    shortTitle: 'COVID-19 PPE',
    category: 'Public Health · Crisis Engineering',
    keyMetric: '2,000+ Shields & Masks',
    period: '2020 – 2021',
    collaboratorLabel: 'BDU · Hospitals',
    summary:
        'Coordinated CNC-enabled campus makerspace production of 2,000+ face '
        'shields and masks for frontline hospital workers.',
    challenge:
        'Acute shortages of protective equipment struck frontline clinicians '
        'when global supply chains collapsed during the pandemic.',
    solution:
        'Mobilised campus CNC, laser cutting, and 3D printing workflows into '
        'a rapid production and distribution line serving local hospitals.',
    specs: [
      SpecItem(label: 'Output', value: '2,000+ face shields & masks'),
      SpecItem(label: 'Workflows', value: 'CNC · Laser cutting · 3D print'),
      SpecItem(label: 'Recipients', value: 'Frontline hospital workers'),
      SpecItem(label: 'Role', value: 'Production coordination'),
    ],
    collaborators: ['Bahir Dar University', 'Local hospitals & health workers'],
    impact: [
      'Protected frontline healthcare workers during peak shortages.',
      'Demonstrated makerspaces as rapid-response public health assets.',
    ],
    schematic: SchematicKind.ppe,
    photos: [
      PhotoItem(
        assetPath: 'assets/images/projects/covid-19-ppe/bit-bdu-face-shield-kit.jpg',
        caption:
            'Locally produced BiT-BDU medical face shield components showing the precision-cut clear protective visor, forehead cushioning foam strip, and elastic headband assembly.',
        isHero: true,
      ),
      PhotoItem(
        assetPath: 'assets/images/projects/covid-19-ppe/bit-bdu-visor-engraving.jpg',
        caption:
            'Close-up of the laser-cut and engraved clear medical face shield visor carrying the Amharic shield mark (ጋሻ) and BiT-BDU branding.',
      ),
      PhotoItem(
        assetPath: 'assets/images/projects/covid-19-ppe/3d-printed-mask-assembled.jpg',
        caption:
            '3D-printed reusable protective respirator mask prototype featuring an ergonomic sealing gasket and ventilated front filter grille.',
      ),
      PhotoItem(
        assetPath: 'assets/images/projects/covid-19-ppe/3d-printed-mask-filter-assembly.jpg',
        caption:
            'Internal filter compartment of the 3D-printed reusable mask showing replaceable filter media and snap-fit retainer grille.',
      ),
    ],
    proofCertIds: ['bitec-covid-ppe'],
  ),
  Project(
    id: 'assistive-suite',
    index: '03',
    title: 'Accessible Medical & Assistive Device Suite',
    shortTitle: 'MedTech & Smart Cane',
    category: 'MedTech & Inclusive Design',
    keyMetric: '6 Low-Cost Devices',
    period: '2021 – 2024',
    collaboratorLabel: 'Seifu-BiT · TOM',
    summary:
        'Designed and prototyped six essential low-cost clinical and assistive '
        'instruments including a 3D-printed stethoscope and ultrasonic Smart Cane.',
    challenge:
        'Core diagnostic tools and mobility aids remain expensive or absent '
        'in rural clinics and for visually impaired community members.',
    solution:
        'An accessible suite fabricated with 3D printing and embedded '
        'electronics — pairing acoustic precision with inclusive ergonomics.',
    specs: [
      SpecItem(label: 'Device 01', value: '3D-printed high-quality stethoscope'),
      SpecItem(label: 'Device 02', value: 'Digital thermometer'),
      SpecItem(label: 'Device 03', value: 'Fetal stethoscope'),
      SpecItem(label: 'Device 04', value: 'Examination lamp'),
      SpecItem(label: 'Device 05', value: 'Digital weighing scale'),
      SpecItem(label: 'Device 06', value: 'Smart Cane (ultrasonic obstacle aid)'),
    ],
    collaborators: [
      'Seifu-BiT Makerspace',
      'Tikkun Olam Makers (TOM)',
      'Bahir Dar University',
    ],
    impact: [
      'Expands clinical access through locally manufacturable instruments.',
      'Supports daily independence for individuals with visual impairments.',
      'Stethoscope segment featured on Ethiopian broadcast media.',
    ],
    schematic: SchematicKind.assistive,
    proofCertIds: ['bitec-ovsi-delta-medtech', 'icast-2021-digital-scale'],
  ),
  Project(
    id: 'cnc-pcb-mill',
    index: '04',
    title: 'Local-Material CNC PCB Milling Machine',
    shortTitle: 'CNC PCB Mill',
    category: 'Digital Fabrication · Open Hardware',
    keyMetric: 'Open Firmware · Active Use',
    period: 'Makerspace Hardware',
    collaboratorLabel: 'BiT · Open Source',
    summary:
        'Cost-effective CNC PCB mill built from locally sourced materials and '
        'open-source firmware, actively used for campus PCB prototyping.',
    challenge:
        'Imported PCB milling rigs are expensive and difficult to repair, '
        'slowing hands-on student electronics prototyping.',
    solution:
        'A transparent Cartesian CNC gantry constructed with local materials '
        'and open-source motion firmware for rapid prototyping and teaching.',
    specs: [
      SpecItem(label: 'Architecture', value: 'Cartesian X/Y/Z CNC gantry'),
      SpecItem(label: 'Materials', value: 'Locally sourced'),
      SpecItem(label: 'Firmware', value: 'Open-source'),
      SpecItem(label: 'Status', value: 'Active campus prototyping use'),
    ],
    collaborators: ['Bahir Dar Institute of Technology', 'Seifu-BiT Makerspace'],
    impact: [
      'Accelerates rapid electronics prototyping inside campus labs.',
      'Teaches machine architecture directly through an open build.',
    ],
    schematic: SchematicKind.cnc,
    photos: [
      PhotoItem(
        assetPath: 'assets/images/projects/cnc-pcb-mill/full-frame-overview.jpg',
        caption:
            'Full three-quarter view of the locally built CNC PCB milling machine showing the structural frame, linear rails, leadscrew drive, MDF workbed, Z-axis rotary spindle, and operator control unit.',
        isHero: true,
      ),
      PhotoItem(
        assetPath: 'assets/images/projects/cnc-pcb-mill/controller-pcb-mill-enclosure.jpg',
        caption:
            'Close-up of the clear acrylic "PCB MILL" protective controller enclosure, CNC driver wiring, gantry stepper motor, and manual control switches.',
      ),
      PhotoItem(
        assetPath: 'assets/images/projects/cnc-pcb-mill/estop-and-z-axis-detail.jpg',
        caption:
            'Low-angle detail of the industrial emergency stop switch, three-button operator interface, and 3D-printed Z-axis spindle carriage.',
      ),
    ],
    proofCertIds: ['bitec-cnc-laser-3d'],
  ),
  Project(
    id: 'delta-printer',
    index: '05',
    title: 'Delta-Type 3D Printer',
    shortTitle: 'Delta 3D Printer',
    category: 'Additive Manufacturing',
    keyMetric: '3-Tower Parallel Kinematics',
    period: 'Seifu-BiT Makerspace',
    collaboratorLabel: 'Seifu-BiT',
    summary:
        'Locally designed and assembled Delta-kinematics 3D printer built to '
        'reduce import dependency and expand campus fabrication.',
    challenge:
        'Local digital manufacturing depends heavily on imported printers and '
        'proprietary replacement components.',
    solution:
        'A 3-tower parallel delta machine engineered in-house using accessible '
        'extrusions, linkages, and open additive manufacturing electronics.',
    specs: [
      SpecItem(label: 'Kinematics', value: 'Delta (3 parallel towers)'),
      SpecItem(label: 'Process', value: 'Fused Filament Fabrication'),
      SpecItem(label: 'Assembly', value: 'Designed & built in-house'),
      SpecItem(label: 'Objective', value: 'Reduce import dependency'),
    ],
    collaborators: ['Seifu-BiT Makerspace', 'BiTec, Bahir Dar University'],
    impact: [
      'Strengthens local additive manufacturing capacity.',
      'Serves as a hands-on kinematics teaching platform.',
    ],
    schematic: SchematicKind.delta,
    photos: [
      PhotoItem(
        assetPath: 'assets/images/projects/delta-3d-printer/delta-live-test-demo.jpg',
        caption:
            'Live motion and plotting verification of the locally built Delta-type 3D printer at Seifu-BiT Makerspace alongside the control workstation and RAMPS/LCD electronics.',
        isHero: true,
      ),
      PhotoItem(
        assetPath: 'assets/images/projects/delta-3d-printer/delta-standalone-frame.jpg',
        caption:
            'Full standalone structural view showing the triangular frame, linear guide rods, green 3D-printed corner joints, orange delta carriages, effector platform, and circular build bed.',
      ),
      PhotoItem(
        assetPath: 'assets/images/projects/delta-3d-printer/delta-kinematics-design-sketch.jpg',
        caption:
            'Original hand-drawn Delta Printer Design engineering calculations detailing front/top kinematic geometry, carriage & effector offsets, stability parameters, and RAMPS (X, Y, Z) tower axis mapping.',
      ),
      PhotoItem(
        assetPath: 'assets/images/projects/delta-3d-printer/delta-overhead-effector-plotting.jpg',
        caption:
            'Top-down view through the parallel delta arms capturing the pen-plotter calibration test run on the build platform.',
      ),
      PhotoItem(
        assetPath: 'assets/images/projects/delta-3d-printer/delta-calibration-plot-output.jpg',
        caption:
            'Close-up of the pen-plotted vector portrait produced during kinematic calibration and path accuracy validation.',
      ),
      PhotoItem(
        assetPath: 'assets/images/projects/delta-3d-printer/delta-makerspace-workshop-session.jpg',
        caption:
            'Wider view of collaborative testing and student supervision inside the Bahir Dar Institute of Technology Makerspace.',
      ),
      PhotoItem(
        assetPath: 'assets/images/projects/delta-3d-printer/makerspace-3d-printing-team.jpg',
        caption:
            'Seifu-BiT Makerspace engineering team with the locally built Delta 3D printer and campus digital fabrication fleet.',
      ),
    ],
    proofCertIds: ['bitec-ovsi-delta-medtech', 'bitec-cnc-laser-3d'],
  ),
  Project(
    id: 'turbo-ventilator',
    index: '06',
    title: 'Turbo Ventilator Project (Nifas Green Energy)',
    shortTitle: 'Turbo Ventilator',
    category: 'Sustainable Energy · Mechanical Design',
    keyMetric: 'Wind-Powered · 0 W Input',
    period: 'Nifas Green Energy',
    collaboratorLabel: 'Nifas Green Energy',
    summary:
        'Mechanical design and performance efficiency testing for wind-powered '
        'passive ventilation turbines.',
    challenge:
        'Improving indoor airflow and thermal comfort without increasing '
        'electrical energy consumption or operating cost.',
    solution:
        'Engineered curved-blade turbine geometry and conducted efficiency '
        'testing to harvest ambient wind for continuous passive exhaust.',
    specs: [
      SpecItem(label: 'System', value: 'Wind-driven turbine ventilator'),
      SpecItem(label: 'Contribution', value: 'Mechanical design & testing'),
      SpecItem(label: 'Energy Input', value: 'Passive ambient wind (0 W)'),
    ],
    collaborators: ['Nifas Green Energy'],
    impact: ['Advocates zero-electricity passive ventilation efficiency.'],
    schematic: SchematicKind.turbine,
    proofCertIds: ['bitec-turbo-ventilator'],
  ),
];

/// Chapter 2 starter builds — editable here OR extended live in-app via local drafts.
const List<CurrentProject> defaultCurrentProjects = [
  CurrentProject(
    id: 'nexasense-iot',
    code: 'LAB-01',
    title: 'All-in-One IoT Monitoring System (NEXASENSE)',
    status: 'In Development',
    progress: 0.40,
    domain: 'Edge IoT · Multi-Domain Telemetry',
    period: 'In Development · MVP Architecture',
    summary:
        'Offline-resilient, modular AI-powered monitoring ecosystem uniting water, '
        'power, fire safety, and environmental telemetry via ESP32-S3 NEXA Core hub '
        'and a dynamic bilingual English/Amharic React command center.',
    focus: [
      'ESP32-S3 NEXA Core / Core Lite edge hub with outage buffering & deterministic safety guardrails.',
      'Plug-and-play auto-identifying sensor nodes (NEXA-WATER, NEXA-POWER, expandable slots).',
      'MQTT & Modbus → FastAPI → TimescaleDB telemetry with cross-domain fault correlation.',
    ],
    tools: ['ESP32-S3', 'MQTT / Modbus', 'FastAPI', 'TimescaleDB', 'React'],
    nextMilestone: 'Complete MVP bench integration of NEXA Core with water & power nodes.',
    detailSlug: 'nexasense-iot-monitoring-system',
  ),
  CurrentProject(
    id: 'sit-lab-prototyping',
    code: 'LAB-02',
    title: 'Next-Gen Prototyping Workflows at SiT',
    status: 'Prototyping',
    progress: 0.45,
    domain: 'Laboratory Systems & Fabrication',
    period: 'Sep 2025 – Present',
    summary:
        'Building repeatable CAD-to-fabrication workflows, calibration standards, '
        'and equipment readiness as Lab Supervisor at SiT in Addis Ababa.',
    focus: [
      'Standardizing rapid prototyping pipelines for student & research teams.',
      'Calibrating additive manufacturing, machining & test stations.',
      'Documenting preventive maintenance with locally sourced spares.',
    ],
    tools: ['SolidWorks', 'CNC', '3D Printing', 'Lab Ops'],
    nextMilestone: 'Ship standardized SiT lab SOP & onboarding workflow.',
  ),
  CurrentProject(
    id: 'electromechanical-rd',
    code: 'LAB-03',
    title: 'Electromechanical & Embedded Systems R&D',
    status: 'In Development',
    progress: 0.35,
    domain: 'Applied Mechatronics & MedTech',
    period: 'Active R&D',
    summary:
        'Integrating embedded sensing, resilient power electronics, and '
        'mechanical fixtures engineered for real local operating conditions.',
    focus: [
      'Prototyping microcontroller telemetry & actuator control loops.',
      'Testing durability across temperature and voltage fluctuations.',
      'Translating MSc electromechanical research into bench-tested hardware.',
    ],
    tools: ['Arduino', 'Proteus', 'Fritzing', 'Bench Testing'],
    nextMilestone: 'Complete integrated bench-test revision & review.',
  ),
];

/// Chapter 3 future horizon milestones — change into `defaultCurrentProjects` when active.
const List<FutureMilestone> futurePathway = [
  FutureMilestone(
    id: 'mega-electric-kart',
    code: 'MEGA-01',
    tag: 'UPCOMING FLAGSHIP',
    title: 'Electric Kart — Custom EV Platform',
    summary:
        'My largest upcoming multidisciplinary mega project—a ground-up custom electric '
        'kart integrating structural chassis fabrication, EV powertrain & BMS integration, '
        'safety-critical vehicle control electronics, and live embedded diagnostics.',
    vision:
        'Custom structural chassis, steering geometry, axle drivetrain & mechanical braking; '
        'traction battery & BMS with thermal/overcurrent protection; embedded VCU with '
        'throttle mapping, brake-priority cutoff, pre-charge sequencing & E-Stop interlocks; '
        'and live voltage, current, temperature, RPM & speed telemetry. '
        'All ratings remain In Sizing / Pre-Bench Validation.',
    domain: 'EV Powertrain · Embedded VCU · Fabrication',
    featured: true,
    detailSlug: 'electric-kart-ev-platform',
    specsNote: 'In Sizing / Pre-Bench Validation',
    tags: [
      'Flagship Mega Project',
      'EV Powertrain',
      'Embedded Systems',
      'Mechanical Fabrication',
      'Telemetry',
    ],
  ),
  FutureMilestone(
    id: 'horizon-medtech-scale',
    code: 'H-01',
    tag: 'COMING NEXT',
    title: 'Scalable Local MedTech & Assistive Hardware',
    summary:
        'Translating lab prototypes into certifiable, locally manufacturable '
        'clinical and assistive devices across Ethiopia.',
    vision:
        'Partnering with healthcare facilities, regulators, and local fabricators '
        'to take validated prototypes from single bench units to dependable '
        'clinical batches.',
    domain: 'Clinical Translation & Manufacturing',
  ),
  FutureMilestone(
    id: 'horizon-robotics-eco',
    code: 'H-02',
    tag: '2027 HORIZON',
    title: 'Next-Gen Lab & Robotics Prototyping Ecosystem',
    summary:
        'Expanding hands-on electromechanical, CNC, and smart hardware R&D '
        'workflows in Addis Ababa.',
    vision:
        'Equipping students and independent builders with integrated mechatronics, '
        'rapid PCB milling, and automated testing stations under one roof.',
    domain: 'Robotics · CNC · Smart Hardware',
  ),
  FutureMilestone(
    id: 'horizon-venture-pipe',
    code: 'H-03',
    tag: 'LONG-TERM VISION',
    title: 'Open Engineering & Deep-Tech Venture Pipeline',
    summary:
        'Bridging university R&D, inclusive design (TOM / global partnerships), '
        'and scalable hardware startups.',
    vision:
        'Mentoring hardware founders through prototyping, venture design, and '
        'global collaboration so local engineering solves regional challenges at scale.',
    domain: 'Venture Creation & Global Impact',
  ),
];

const List<ExperienceItem> experienceList = [
  ExperienceItem(
    role: 'Lab Supervisor',
    org: 'SiT',
    period: 'Sep 25 – Present',
    location: 'Addis Ababa, Ethiopia',
    current: true,
    description:
        'Supervising laboratory operations, hands-on engineering workflows, '
        'prototyping infrastructure, and technical mentorship in Addis Ababa.',
    tags: ['Lab Supervision', 'Prototyping', 'Electromechanical', 'SiT'],
  ),
  ExperienceItem(
    role: 'Former Lecturer / Assistant Lecturer',
    org: 'Dept. of Mechanical & Industrial Engineering (FMIE-BiT), BDU',
    period: 'Oct 2021 – Former',
    location: 'Bahir Dar, Ethiopia',
    description:
        'Taught and mentored undergraduate mechanical engineering students, '
        'turning core theory into hands-on engineering mastery.',
    tags: ['Teaching', 'Mechanical Design', 'Mentorship'],
  ),
  ExperienceItem(
    role: 'Former Seifu-BiT Makerspace Coordinator',
    org: 'BiTec, Bahir Dar University',
    period: 'Jan 2023 – Former',
    location: 'Bahir Dar, Ethiopia',
    description:
        'Led student and faculty teams in 3D modeling, simulation, CNC machining, '
        '3D printing, laser cutting, and design-thinking prototyping for local '
        'healthcare and sustainable tech challenges.',
    tags: ['CNC', '3D Printing', 'Laser Cutting', 'Design Thinking'],
  ),
  ExperienceItem(
    role: 'Former Business Coach & Mentor',
    org: 'BiTec / Seifu-BiT Makerspace, BDU',
    period: 'Jan 2023 – Former',
    location: 'Bahir Dar, Ethiopia',
    description:
        'Provided pro-bono venture coaching — including dedicated business '
        'training for families with children with disabilities alongside ECDD.',
    tags: ['Incubation', 'Venture Design', 'ECDD', 'Inclusion'],
  ),
  ExperienceItem(
    role: 'Former ICT Coordinator',
    org: 'Bahir Dar Institute of Technology (BiT), BDU',
    period: 'Jun 2022 – Jun 2023',
    location: 'Bahir Dar, Ethiopia',
    description:
        'Managed campus-wide hardware, software, and institutional IT '
        'infrastructure maintenance across BiT.',
    tags: ['IT Infrastructure', 'Hardware', 'Operations'],
  ),
  ExperienceItem(
    role: 'Freelance STEM Trainer',
    org: 'Youth Arduino & Hands-On Engineering Initiatives',
    period: 'Ongoing',
    description:
        'Delivers free hands-on Arduino and foundational STEM workshops to '
        'Grade 7–10 students.',
    tags: ['Arduino', 'STEM', 'Community'],
  ),
];

const List<FellowshipItem> fellowshipList = [
  FellowshipItem(
    title: 'Winner — Bruh-Ethiopia National Entrepreneurship Competition',
    meta: '\$5,000 USD Prize · 2023',
    description:
        'National recognition for hardware-driven entrepreneurship and impact.',
    highlight: true,
    tags: ['Award', 'Entrepreneurship'],
  ),
  FellowshipItem(
    title: 'Tikkun Olam Makers (TOM) Fellow',
    meta: '2024 – Ongoing',
    description:
        'Multidisciplinary prototyping of inclusive, low-cost assistive '
        'technologies for individuals with disabilities.',
    tags: ['Assistive Tech', 'Inclusive Design'],
  ),
  FellowshipItem(
    title: 'OVSI · CGE & University of Cambridge Collaboration',
    meta: 'Global Collaboration · 2020 – Present',
    description:
        'Cross-continental medical device engineering for low-resource settings.',
    tags: ['MedTech', 'Cambridge', 'CGE'],
  ),
  FellowshipItem(
    title: 'Certified Trainer of Trainers (ToT)',
    meta: 'FAO-UN · GIZ · Ethio-German programs',
    description:
        'Agri-tech, Enterprise Incubation, Design Thinking, Branding & Digital Media.',
    tags: ['ToT', 'Incubation', 'Design Thinking'],
  ),
];

const List<EducationItem> educationList = [
  EducationItem(
    degree: 'MSc in Electromechanical Engineering',
    school: 'Bahir Dar University',
    period: '2024 – 2026',
    result: 'Great Distinction · CGPA 3.93',
  ),
  EducationItem(
    degree: 'BSc in Mechanical Engineering',
    school: 'Bahir Dar University',
    period: '2016 – 2021',
    result: 'Great Distinction · CGPA 3.46 / 4.00',
  ),
  EducationItem(
    degree: 'Level IV Certification in Automotive Service & Management',
    school: 'Ethiopian TVET, Bahir Dar',
    period: '2018 – 2021',
    result: 'Competent',
  ),
];

const List<SkillDomain> toolkitDomains = [
  SkillDomain(
    code: 'MEC-01',
    title: 'Mechanical & CAD',
    skills: [
      'SolidWorks',
      'AutoCAD',
      'Mechanical Design',
      'Technical Drawing & Sketching',
      'Medical Device R&D',
      'Maintenance & Model Making',
    ],
  ),
  SkillDomain(
    code: 'FAB-02',
    title: 'Digital Fabrication & Embedded',
    skills: [
      'CNC Machining',
      '3D Printing',
      'Laser Cutting',
      'Arduino / IDE',
      'Fritzing',
      'Proteus',
      'Rapid Prototyping',
    ],
  ),
  SkillDomain(
    code: 'VIS-03',
    title: 'Creative & Visual Media',
    skills: [
      'Adobe Photoshop',
      'Illustrator',
      'Lightroom',
      'InDesign',
      'Premiere',
      'Branding & Visual Comm.',
    ],
  ),
  SkillDomain(
    code: 'VEN-04',
    title: 'Venture & Leadership',
    skills: [
      'Design Thinking',
      'Incubation',
      'Business Coaching',
      'STEM Mentorship',
    ],
  ),
];

const List<MediaFeature> mediaFeatures = [
  MediaFeature(
    title: 'Medical Oxygen Concentrator Feature',
    outlet: 'Amhara Mass Media Agency (AMN)',
    badge: 'BROADCAST',
    description: 'Interview on the rugged portable OVSI oxygen concentrator.',
    url: 'https://www.youtube.com/watch?v=JT8GZiUcX8g',
    schematic: SchematicKind.oxygen,
  ),
  MediaFeature(
    title: '3D-Printed High-Quality Stethoscope',
    outlet: 'Ethiopian Broadcast Feature',
    badge: 'START AT 9:00',
    description: 'Segment showcasing the low-cost 3D-printed acoustic stethoscope.',
    url: 'https://youtu.be/Ic46zibPdil?t=540',
    schematic: SchematicKind.assistive,
  ),
  MediaFeature(
    title: "Fasil's YouTube Channel",
    outlet: 'YouTube',
    badge: 'CHANNEL',
    description: 'Engineering builds, makerspace demos, and prototyping logs.',
    url: 'https://www.youtube.com/channel/UCvljEgX447-Xg6ev-akIu9g',
    schematic: SchematicKind.delta,
  ),
];

const List<String> communityBadges = [
  'Active Blood Donor',
  'ECDD Disability-Inclusive Business Trainer',
  'Free Grades 7–10 Arduino STEM Mentor',
  '2,000+ COVID-19 PPE Coordinator',
];

const List<CertificateRecord> verifiedCertificates = [
  CertificateRecord(
    id: 'bruh-2023-winner',
    title: 'Bruh-Ethiopia 2023 Innovative Business Idea Competition — Winner',
    issuer: 'MoLS · EDI Ethiopia · Mastercard Foundation',
    date: 'June 5–19, 2023',
    category: 'Awards & Grants',
    assetPath: 'assets/evidence/certificates/bruh-ethiopia-2023-winner.jpg',
    caption: 'National Winner certificate (\$5,000 USD prize).',
  ),
  CertificateRecord(
    id: 'bruh-2023-bootcamp',
    title: 'Bruh-Ethiopia 2023 — 17-Day Innovation Bootcamp',
    issuer: 'MoLS · EDI Ethiopia · Mastercard Foundation',
    date: 'June 5–21, 2023',
    category: 'Awards & Grants',
    assetPath: 'assets/evidence/certificates/bruh-ethiopia-2023-bootcamp.jpg',
    caption: '17-day Entrepreneurship, Prototype Development & Pitching bootcamp.',
  ),
  CertificateRecord(
    id: 'awash-tatariwochu-r1',
    title: 'Awash Bank "Tatariwochu" Training — Round 1',
    issuer: 'Awash Bank',
    date: '2022',
    category: 'Awards & Grants',
    assetPath: 'assets/evidence/certificates/awash-tatariwochu-round1.jpg',
    caption: 'Business Development Training of Tatariwochu Competition.',
  ),
  CertificateRecord(
    id: 'awash-tatariwochu-r2',
    title: 'Awash Bank "Tatariwochu" Training — Round 2',
    issuer: 'Awash Bank',
    date: 'Nov 24–26, 2022',
    category: 'Awards & Grants',
    assetPath: 'assets/evidence/certificates/awash-tatariwochu-round2.jpg',
    caption: '2nd Round Business Development Training recognition.',
  ),
  CertificateRecord(
    id: 'bit-ovsi-confirmation',
    title: 'Official BiT-BDU Confirmation — OVSI Research Project',
    issuer: 'Office of Deputy Scientific Director, BiT-BDU',
    date: 'Feb 27 / May 1, 2023',
    category: 'Engineering & MedTech',
    assetPath: 'assets/evidence/certificates/bit-ovsi-confirmation-letter.jpg',
    caption: 'Confirms Ref. 6090/406: 10 LPM, 90±3% O₂, 110–260V, Cambridge & BiT testing.',
  ),
  CertificateRecord(
    id: 'openwho-respiratory-2023',
    title: 'WHO / OpenWHO — COVID-19 Respiratory Equipment',
    issuer: 'World Health Organization',
    date: 'June 27, 2023',
    category: 'Engineering & MedTech',
    assetPath: 'assets/evidence/certificates/openwho-covid19-respiratory-2023.jpg',
    caption: '100% completion of WHO Health Emergencies respiratory equipment materials.',
    verifyUrl: openWhoVerifyUrl,
    verifyLabel: 'Verify Live on OpenWHO',
  ),
  CertificateRecord(
    id: 'bitec-ovsi-delta-medtech',
    title: 'BiTec — Oxygen Concentrator, Delta 3D Printer & MedTech',
    issuer: 'BiTec / BiT Makerspace — BDU',
    date: 'October 10, 2021',
    category: 'Engineering & MedTech',
    assetPath: 'assets/evidence/certificates/bitec-ovsi-delta-medtech.jpg',
    caption: 'Recognition for OVSI, Delta 3D printer, digital scale & thermometer.',
  ),
  CertificateRecord(
    id: 'bitec-covid-ppe',
    title: 'BiTec — Hospital Face Shields & Masks (COVID-19)',
    issuer: 'BiTec / BiT Makerspace — BDU',
    date: 'October 10, 2021',
    category: 'Engineering & MedTech',
    assetPath: 'assets/evidence/certificates/bitec-covid-ppe-participation.jpg',
    caption: 'Participation certificate for hospital PPE production.',
  ),
  CertificateRecord(
    id: 'bitec-cnc-laser-3d',
    title: 'BiTec — CNC Laser, 3D Printers & CNC Router',
    issuer: 'BiTec / BiT Makerspace — BDU',
    date: 'October 10, 2021',
    category: 'Engineering & MedTech',
    assetPath: 'assets/evidence/certificates/bitec-cnc-3d-laser-recognition.jpg',
    caption: 'Recognition for operating CNC Laser, 3D Printers & CNC Router.',
  ),
  CertificateRecord(
    id: 'bitec-turbo-ventilator',
    title: 'BiTec — Turbo Ventilator (Nifas) Group',
    issuer: 'BiTec / BiT Makerspace — BDU',
    date: 'January 31, 2022',
    category: 'Engineering & MedTech',
    assetPath: 'assets/evidence/certificates/bitec-turbo-ventilator-nifas.jpg',
    caption: 'Incubation & prototyping recognition for Turbo Ventilator (Nifas).',
  ),
  CertificateRecord(
    id: 'icast-2021-digital-scale',
    title: 'ICAST-2021 Exhibition — "Digital Scale"',
    issuer: 'BiT-BDU · EAI ICAST-2021',
    date: 'August 27–29, 2021',
    category: 'Engineering & MedTech',
    assetPath: 'assets/evidence/certificates/icast-2021-digital-scale.jpg',
    caption: '9th International Conference on Advancements of Science & Technology.',
  ),
  CertificateRecord(
    id: 'fao-un-tot-2023',
    title: 'FAO-UN — Agri-entrepreneurship & Venture Design Trainer',
    issuer: 'FAO-UN · BiT-BDU',
    date: 'Dec 13–16, 2023',
    category: 'UN / EU / GIZ ToT',
    assetPath: 'assets/evidence/certificates/fao-un-agri-entrepreneurship-tot.jpg',
    caption: 'Trainer appreciation for Agri-entrepreneurship & Venture Design.',
  ),
  CertificateRecord(
    id: 'eu-bic-tot-2022',
    title: 'EU / BIC Ethiopia — Agri-tech Incubation ToT',
    issuer: 'European Union · BIC Ethiopia · adelphi',
    date: 'Oct 17–20, 2022',
    category: 'UN / EU / GIZ ToT',
    assetPath: 'assets/evidence/certificates/eu-bic-ethiopia-tot-2022.jpg',
    caption: '4-day ToT on Agri-tech & Agri-business Enterprise Incubation.',
  ),
  CertificateRecord(
    id: 'giz-step-abic-2024',
    title: 'GIZ / Ethio-German STEP — ABIC 2024',
    issuer: 'GIZ · MoLS · R&D Group · GrowthAfrica',
    date: 'Apr 30 – May 2, 2024',
    category: 'UN / EU / GIZ ToT',
    assetPath: 'assets/evidence/certificates/giz-step-abic-2024.jpg',
    caption: 'Applied entrepreneurship delivery training.',
  ),
  CertificateRecord(
    id: 'seed-cohort5-branding',
    title: 'SEED Cohort 5 — Branding & Digital Media Trainer',
    issuer: 'Mastercard Foundation · EDI · Orbit Innovation Hub',
    date: 'Cohort 5',
    category: 'UN / EU / GIZ ToT',
    assetPath: 'assets/evidence/certificates/seed-cohort5-branding-media.jpg',
    caption: 'Trainer & Consultant in Branding & Digital Media.',
  ),
  CertificateRecord(
    id: 'abic-giz-lab-supervision',
    title: 'ABIC-GIZ & BiTec Innovation Lab Support',
    issuer: 'BiT-BDU · BiTec · ABIC-GIZ',
    date: '2014 E.C.',
    category: 'UN / EU / GIZ ToT',
    assetPath: 'assets/evidence/certificates/abic-giz-lab-supervision.jpg',
    caption: 'Amharic appreciation certificate for lab supervision & technical support.',
  ),
  CertificateRecord(
    id: 'bdu60-startups-mentorship',
    title: 'BDU60 Startups Mentorship & Incubation',
    issuer: 'BiTec · Seifu-BiT Makerspace — BDU',
    date: 'BDU 60th Anniversary',
    category: 'Mentorship & Conferences',
    assetPath: 'assets/evidence/certificates/bdu60-startups-mentorship.jpg',
    caption: 'Assisting & mentoring BDU60 startups incubated at BiTec.',
  ),
  CertificateRecord(
    id: 'gew-2022-organizer-designer',
    title: 'GEW2022 — Organizer & Graphics Designer',
    issuer: 'Bahir Dar University President · GEW',
    date: 'Nov 15–16, 2022',
    category: 'Mentorship & Conferences',
    assetPath: 'assets/evidence/certificates/gew-2022-organizer-designer.jpg',
    caption: 'Signed by Firew Tegegne (PhD), President of BDU.',
  ),
  CertificateRecord(
    id: 'eihg-2022-facilitator',
    title: 'EIHG2022 — Facilitator',
    issuer: 'BiTec · BiT-BDU',
    date: 'Sep 30 – Oct 1, 2022',
    category: 'Mentorship & Conferences',
    assetPath: 'assets/evidence/certificates/eihg-2022-facilitator.jpg',
    caption: 'Ethiopian Innovation Hub Gathering 2022 facilitation.',
  ),
  CertificateRecord(
    id: 'icast-2022-organizing',
    title: 'ICAST-2022 — Organizing Committee',
    issuer: 'BiT-BDU · EAI ICAST-2022',
    date: 'Nov 4–6, 2022',
    category: 'Mentorship & Conferences',
    assetPath: 'assets/evidence/certificates/icast-2022-organizing-committee.jpg',
    caption: 'Poster & Exhibition Organizing Committee member.',
  ),
  CertificateRecord(
    id: 'mint-undp-science-cafe',
    title: 'MinT & UNDP — Bahir Dar Science Café Exhibition',
    issuer: 'MinT · UNDP',
    date: 'Aug 19–21, 2022',
    category: 'Mentorship & Conferences',
    assetPath: 'assets/evidence/certificates/mint-undp-science-cafe-2022.jpg',
    caption: 'Innovation & technology exhibition and workshop participation.',
  ),
  CertificateRecord(
    id: 'dot-startup-2018',
    title: 'DOT Start Up! Programme & Coaching',
    issuer: 'Digital Opportunity Trust (DOT)',
    date: 'July 2–6, 2018',
    category: 'Mentorship & Conferences',
    assetPath: 'assets/evidence/certificates/dot-startup-programme-2018.jpg',
    caption: 'Completed DOT Start Up! entrepreneurship programme.',
  ),
  CertificateRecord(
    id: 'tvet-level-1-2019',
    title: 'Federal TVET Level I — Automotive Servicing',
    issuer: 'Ethiopian Federal TVET Agency',
    date: 'Sept 30, 2019',
    category: 'Vocational',
    assetPath: 'assets/evidence/certificates/tvet-level-1-automotive-2019.jpg',
    caption: 'Automotive Engine & Electrical/Electronics Servicing (serials redacted).',
  ),
  CertificateRecord(
    id: 'tvet-level-2-2020',
    title: 'Federal TVET Level II — Automotive Engine Servicing',
    issuer: 'Ethiopian Federal TVET Agency',
    date: 'Nov 26, 2020',
    category: 'Vocational',
    assetPath: 'assets/evidence/certificates/tvet-level-2-automotive-2020.jpg',
    caption: 'Automotive Engine Servicing Level II (serials redacted).',
  ),
];

List<CertificateRecord> certsByIds(List<String> ids) =>
    ids
        .map((id) => verifiedCertificates.where((c) => c.id == id))
        .expand((m) => m)
        .toList();

const List<EndorsementRecord> endorsementList = [
  EndorsementRecord(
    name: 'Prof. Seifu Admassu Tilahun',
    role: 'Professor of Hydrology & Former Scientific Director',
    organization: 'Bahir Dar Institute of Technology (BiT-BDU)',
    date: 'Dec 12, 2023',
    quote:
        'Fasil, along with his dedicated team, embarked on the development of an Oxygen concentrator device during the challenging times of the COVID-19 pandemic in 2020. Their remarkable work not only caught the attention of various higher officials but also drew visits from personnel and staff at the university, regional, and national administrative levels. His commitment to medical apparatus projects is evident, and under my guidance and provision, he successfully designed and constructed a CNC PCB Milling machine.',
  ),
  EndorsementRecord(
    name: 'Henok Mebratie Mesfin',
    role: 'Former Instructor (FMIE-BiT) & Manager',
    organization: 'Lik3D Digital Manufacturing P.L.C. · BiT-BDU',
    date: 'Official Letter',
    quote:
        'In 2020, he played an important engineering role in the development of a Portable Medical Oxygen Concentrator through a collaborative international project. He contributed to the mechanical design, system assembly, and testing of the device. In addition, Fasil independently designed and built a CNC PCB milling machine for campus prototyping. More importantly, he has proven that he can successfully design and implement electromechanical systems, even in resource-limited environments.',
  ),
];

class FlagshipPrototype {
  const FlagshipPrototype({
    required this.index,
    required this.slug,
    required this.title,
    required this.shortTitle,
    required this.accentLabel,
    required this.intro,
    required this.tags,
    required this.photos,
    required this.overview,
    required this.problem,
    required this.architectureFlow,
    required this.howItWorks,
    required this.hardware,
    required this.software,
    required this.features,
    required this.applications,
    this.experimentalNote,
    this.statusBadge = 'FUNCTIONAL R&D PROTOTYPE · NOT A RETAIL PRODUCT',
    this.featured = false,
    this.schematic,
    this.galleryNotice,
  });

  final String index;
  final String slug;
  final String title;
  final String shortTitle;
  final String accentLabel;
  final String intro;
  final List<String> tags;
  final List<PhotoItem> photos;
  final String overview;
  final String problem;
  final List<String> architectureFlow;
  final List<String> howItWorks;
  final List<String> hardware;
  final List<String> software;
  final List<String> features;
  final List<String> applications;
  final String? experimentalNote;
  final String statusBadge;
  final bool featured;
  final SchematicKind? schematic;
  final String? galleryNotice;
}

const List<FlagshipPrototype> flagshipPrototypes = [
  FlagshipPrototype(
    index: '01',
    slug: 'ai-colour-mixing-machine',
    title: 'AI-Based Automatic Colour-Mixing Machine',
    shortTitle: 'Colour-Mixing Machine',
    accentLabel: 'CHROMATIC PRECISION',
    intro:
        'Automated architectural paint-tinting prototype translating RGB/HEX colour input into controlled multi-channel pigment dispensing via ESP32 and HX711 load-cell feedback.',
    tags: [
      'ESP32',
      'Gravimetric Dosing',
      'HX711 Load Cell',
      'CMYK Hardware',
      'TCS3200 (Experimental)',
    ],
    photos: [
      PhotoItem(
        assetPath:
            'assets/images/projects/colour-mixing-machine/front-cmyk-dosing.jpg',
        caption:
            'Front assembly showing the four orange C, M, Y, K dosing reservoirs, curved dispensing nozzles, and circular gravimetric weighing platform.',
        isHero: true,
      ),
      PhotoItem(
        assetPath:
            'assets/images/projects/colour-mixing-machine/side-manifold-weighing.jpg',
        caption:
            'Side profile highlighting the "Color Dosing Machine" enclosure, dispensing manifold alignment, and load-cell base.',
      ),
      PhotoItem(
        assetPath:
            'assets/images/projects/colour-mixing-machine/side-switch-enclosure.jpg',
        caption:
            'Opposite side profile showing the enclosure switch panel, port access, and vertical alignment with the weighing platform.',
      ),
      PhotoItem(
        assetPath:
            'assets/images/projects/colour-mixing-machine/rear-enclosure-ventilation.jpg',
        caption:
            'Rear 3D-printed enclosure with honeycomb ventilation panels housing the control electronics and pumping hardware.',
      ),
    ],
    overview:
        'Functional R&D prototype (not a retail product) combining embedded control, multi-channel mechanical dispensing, colour processing, and closed-loop HX711 gravimetric feedback inside a four-reservoir CMYK benchtop enclosure.',
    problem:
        'Manual architectural paint tinting relies on estimation and repeated visual trial-and-error, while small workshops lack affordable automated dosing platforms with weight-based feedback control.',
    architectureFlow: [
      'RGB / HEX Input',
      'Colour Processing',
      'ESP32 Controller',
      'CMYK Reservoirs & Pumps',
      'HX711 Load-Cell Feedback',
      'TCS3200 Sensor (Experimental)',
    ],
    howItWorks: [
      'Specify target colour in RGB or HEX.',
      'Translate digital target values into pigment dosing targets.',
      'Tare and monitor the circular weighing platform via HX711.',
      'Actuate pumps beneath the reservoirs to dispense through curved nozzles.',
      'Track live mass to close the gravimetric dosing loop.',
      'Experimental: inspect mixed sample optically via TCS3200.',
    ],
    hardware: [
      'ESP32 Microcontroller',
      '4-Channel CMYK Pigment Reservoirs (3D-printed)',
      'Automated Pumps & Curved Dispensing Nozzles',
      'HX711 Load-Cell Interface & Weighing Platform',
      '3D-Printed Ventilated Honeycomb Enclosure',
      'TCS3200 Colour Sensor (Experimental)',
    ],
    software: [
      'ESP32 Embedded Firmware',
      'RGB / HEX Colour Input Processing',
      'HX711 Gravimetric Reading Logic',
      '3D CAD & Additive Manufacturing',
      'TCS3200 Optical Logic (Experimental)',
    ],
    features: [
      'RGB / HEX digital colour selection',
      'ESP32 multi-channel dosing control',
      'Automated multi-reservoir pumping & nozzle alignment',
      'HX711 load-cell gravimetric feedback control',
      'TCS3200 optical colour measurement (Experimental)',
    ],
    applications: [
      'Architectural paint and coating tinting R&D',
      'Mechatronics & closed-loop dosing education',
      'Rapid prototyping of local workshop pigment-mixing workflows',
    ],
    experimentalNote:
        'The TCS3200 optical colour measurement module is explicitly classified as Experimental and is not a validated production calibration feature.',
  ),
  FlagshipPrototype(
    index: '02',
    slug: 'ai-surveillance-security-robot',
    title: 'AI-Powered Surveillance and Security Robot',
    shortTitle: 'AI Surveillance Robot',
    accentLabel: 'VISION & TELEMETRY',
    intro:
        'Four-wheeled dual-deck mobile surveillance rover powered by Raspberry Pi 4B with CSI camera monitoring, YOLO11n real-time detection, Python motor control, and a web dashboard.',
    tags: [
      'Raspberry Pi 4B',
      'YOLO11n',
      'Python Backend',
      'Web Dashboard',
      'Autonomous Patrol',
    ],
    photos: [
      PhotoItem(
        assetPath:
            'assets/images/projects/surveillance-robot/rover-three-quarter-view.jpg',
        caption:
            'Three-quarter view of the 4-wheeled dual-deck surveillance rover with top-mounted camera module and CSI ribbon connection.',
        isHero: true,
      ),
      PhotoItem(
        assetPath:
            'assets/images/projects/surveillance-robot/front-camera-motor-driver.jpg',
        caption:
            'Front elevation showing the dual-IR vision assembly, lower-deck motor driver module, and four-wheel drive chassis.',
      ),
    ],
    overview:
        'Functional R&D mobile robotic surveillance prototype integrating onboard Raspberry Pi 4B computing, live CSI visual monitoring, YOLO11n AI vision, Python backend control, and a browser-based operator dashboard.',
    problem:
        'Fixed cameras leave blind spots across changing indoor spaces, while continuous manual monitoring is demanding and intelligent mobile inspection rovers are often costly and closed-source.',
    architectureFlow: [
      'Dual-IR CSI Camera',
      'Raspberry Pi 4B',
      'YOLO11n Vision Pipeline',
      'Python Backend',
      'Web Operator Dashboard',
      'Motor Driver & 4WD Chassis',
    ],
    howItWorks: [
      'Stream visual frames over the CSI ribbon into Raspberry Pi 4B.',
      'Expose live monitoring on the web-based operator dashboard.',
      'Run YOLO11n inference for real-time object/target detection.',
      'Switch between live monitoring, AI detection, supervised manual control, or autonomous patrol.',
      'Drive the lower-deck motor driver powering the 4WD chassis.',
    ],
    hardware: [
      'Raspberry Pi 4B Single-Board Computer',
      'Dual-IR Camera Module & CSI Ribbon',
      'Lower-Deck Motor Driver Module',
      '4-Wheel Black Dual-Deck Rover Chassis',
    ],
    software: [
      'YOLO11n Object Detection Model',
      'Python Backend & Mode Orchestration',
      'Web-Based Operator Dashboard',
      'Embedded 4WD Motor Control',
    ],
    features: [
      'Real-time camera-based visual monitoring',
      'YOLO11n AI target detection',
      'Supervised browser-based manual control',
      'Autonomous patrol mode',
      'Modular dual-deck rover architecture',
    ],
    applications: [
      'Mobile indoor monitoring & lab patrol prototyping',
      'Computer vision & embedded AI robotics education',
      'Human-in-the-loop supervised security research',
    ],
  ),
  FlagshipPrototype(
    index: '03',
    slug: 'cleanslice-autonomous-cleaning-robot',
    title: 'CleanSlice: Intelligent Autonomous Floor-Cleaning Robot',
    shortTitle: 'CleanSlice Robot',
    accentLabel: 'TRAJECTORY & GRID',
    intro:
        'Autonomous floor-cleaning robotic prototype using a CAD/CAM-inspired floor-plan slicer to convert digital layouts into structured differential-drive cleaning trajectories.',
    tags: [
      'CAD/CAM Slicer',
      'Trajectory Planning',
      'Embedded Control',
      'Stepper Motors',
      'Autonomous Navigation',
    ],
    photos: [
      PhotoItem(
        assetPath:
            'assets/images/projects/cleanslice-robot/chassis-front-three-quarter.jpg',
        caption:
            'Two-wheeled differential-drive prototype chassis featuring 3D-printed wheels, central battery unit, and top power regulation board.',
        isHero: true,
      ),
      PhotoItem(
        assetPath:
            'assets/images/projects/cleanslice-robot/chassis-rear-three-quarter.jpg',
        caption:
            'Rear three-quarter view showing white structural stepper mounts, power enclosure, and vertically mounted control board.',
      ),
      PhotoItem(
        assetPath:
            'assets/images/projects/cleanslice-robot/rear-embedded-electronics.jpg',
        caption:
            'Close-up of the embedded control board featuring the microcontroller, dual stepper motor drivers with heatsinks, and motor wiring harness.',
      ),
      PhotoItem(
        assetPath:
            'assets/images/projects/cleanslice-robot/top-down-drive-layout.jpg',
        caption:
            'Overhead view of the symmetrical dual stepper drive configuration and DC-DC power conversion stage.',
      ),
      PhotoItem(
        assetPath:
            'assets/images/projects/cleanslice-robot/floor-grid-testing.jpg',
        caption:
            'Top-down view of the CleanSlice mobility prototype positioned on floor grid reference lines during testing.',
      ),
    ],
    overview:
        'Functional R&D prototype (not a retail consumer appliance) integrating custom CAD/CAM-inspired path-slicing software with a two-wheeled stepper mobility platform and integrated brush/vacuum cleaning mechanisms.',
    problem:
        'Unstructured cleaning movement can repeatedly revisit some areas while missing others, and learners lack transparent platforms directly linking digital path generation to physical wheel motion.',
    architectureFlow: [
      'Digital Floor Plan',
      'CAD/CAM Cleaning Slicer',
      'Embedded Microcontroller',
      'Dual Stepper Drivers',
      'Differential-Drive Chassis',
      'Brush & Vacuum Mechanisms',
    ],
    howItWorks: [
      'Load a digital floor plan into the CAD/CAM-inspired slicer.',
      'Generate structured, predefined cleaning trajectories.',
      'Execute path commands on the rear microcontroller driving dual stepper drivers.',
      'Coordinate brush and vacuum mechanisms along the planned trajectory.',
      'Support interruption-resume state handling without losing coverage progress.',
    ],
    hardware: [
      'Vertically Mounted Embedded Control Perfboard',
      'Dual Heatsinked Stepper Motor Drivers',
      'Symmetrical Dual Stepper Motors & 3D-Printed Wheels',
      'Central Battery Unit & Top DC-DC Power Stage',
      'Integrated Brush & Vacuum Cleaning Mechanisms',
    ],
    software: [
      'CAD/CAM-Inspired Floor-Plan Slicer',
      'Trajectory Generation & Predefined Patterns',
      'Embedded Differential-Drive & Resume Firmware',
      '3D CAD & Rapid Prototyping',
    ],
    features: [
      'CAD/CAM-inspired floor-plan slicing',
      'Direct digital-to-physical trajectory mapping',
      'Predefined cleaning patterns & autonomous navigation',
      'Interruption-resume functionality',
      'Integrated brush & vacuum architecture',
    ],
    applications: [
      'Autonomous indoor floor-cleaning robotics R&D',
      'Teaching testbed linking CAD/CAM concepts and differential drive',
      'Extensible structured surface-coverage automation platform',
    ],
  ),
  FlagshipPrototype(
    index: '04',
    slug: 'nexasense-iot-monitoring-system',
    title: 'All-in-One IoT Monitoring System (NEXASENSE)',
    shortTitle: 'NEXASENSE IoT Platform',
    accentLabel: 'EDGE IOT PLATFORM',
    statusBadge: 'IN DEVELOPMENT · MVP ARCHITECTURE',
    schematic: SchematicKind.nexasense,
    intro:
        'An offline-resilient, modular, AI-powered physical monitoring ecosystem uniting water, power, fire safety, and environmental telemetry under one plug-and-play edge hub and dynamic command-center dashboard.',
    tags: [
      'IoT Platform',
      'ESP32-S3',
      'Edge AI',
      'FastAPI',
      'TimescaleDB',
      'MQTT / Modbus',
      'React',
    ],
    photos: const [],
    galleryNotice:
        'Active MVP architecture in development — hardware assembly photos will be published as bench units come online.',
    overview:
        'Active MVP architecture and firmware development. NEXASENSE pairs a universal ESP32-S3 edge hub (NEXA Core / Core Lite) with auto-identifying plug-and-play sensor modules and a bilingual English/Amharic React command center. No deployment counts, uptime figures, or external live-demo links are claimed at this stage.',
    problem:
        'Facilities frequently rely on disconnected monitoring boxes or have no continuous telemetry at all, making cross-system root-cause diagnosis difficult during power interruptions and infrastructure faults.',
    architectureFlow: [
      'Plug-and-Play Sensor Modules (NEXA-WATER / NEXA-POWER)',
      'NEXA Core / Core Lite (ESP32-S3)',
      'MQTT & Modbus Telemetry Bus',
      'FastAPI Backend & TimescaleDB',
      'Cross-Domain Intelligence Layer',
      'Dynamic Bilingual React Command Center',
    ],
    howItWorks: [
      'Connect standardized modules (NEXA-WATER, NEXA-POWER, expandable slots) for automatic recognition.',
      'Acquire locally on ESP32-S3 with outage buffering and deterministic safety guardrails.',
      'Transport structured records over MQTT and Modbus into FastAPI and TimescaleDB.',
      'Correlate cross-domain anomalies (e.g., linking power anomalies directly to water system faults).',
      'Render dynamic workspaces per installed module in English and Amharic.',
    ],
    hardware: [
      'NEXA Core / Core Lite Edge Hub (ESP32-S3)',
      'NEXA-WATER Domain Sensor Module',
      'NEXA-POWER Domain Sensor Module',
      'Expandable Fire & Environmental Module Slots',
    ],
    software: [
      'ESP32-S3 Edge Firmware & Outage Buffering',
      'MQTT & Modbus Telemetry Protocols',
      'FastAPI Backend API',
      'TimescaleDB Time-Series Database',
      'Cross-Domain Anomaly Detection & Guardrails',
      'React Command Center (English & Amharic)',
    ],
    features: [
      'Offline-resilient edge buffering & deterministic guardrails',
      'Auto-identifying plug-and-play sensor ecosystem',
      'Cross-domain anomaly correlation across power & water',
      'Dynamic bilingual English / Amharic command center',
    ],
    applications: [
      'University, laboratory & makerspace facility monitoring',
      'Workshops, clinics & commercial buildings needing unified telemetry',
      'Outage-resilient infrastructure monitoring pilots',
    ],
  ),
  FlagshipPrototype(
    index: '05',
    slug: 'electric-kart-ev-platform',
    title: 'Electric Kart — Custom EV Platform',
    shortTitle: 'Electric Kart EV',
    accentLabel: 'FLAGSHIP EV MEGA PROJECT',
    statusBadge: 'UPCOMING FLAGSHIP · ARCHITECTURE PHASE',
    featured: true,
    schematic: SchematicKind.evkart,
    intro:
        'My largest upcoming multidisciplinary mega project—a ground-up custom electric kart integrating structural chassis fabrication, high-current EV powertrain and BMS integration, safety-critical vehicle control electronics, and live embedded diagnostics.',
    tags: [
      'Flagship Mega Project',
      'EV Powertrain',
      'Embedded Systems',
      'Mechanical Fabrication',
      'Telemetry',
    ],
    photos: const [],
    galleryNotice:
        'No fabrication photos yet — build log upcoming. All chassis, powertrain, and BMS specifications remain In Sizing / Pre-Bench Validation.',
    overview:
        'Architecture phase flagship mega project integrating chassis fabrication, high-current EV powertrain, BMS protection, safety-critical embedded VCU control, and live diagnostics. All motor, battery, range, and speed specs remain In Sizing / Pre-Bench Validation — zero invented ratings.',
    problem:
        'Hands-on electric-mobility engineering requires direct exposure to high-current safety interlocks, BMS thermal/overcurrent protection, pre-charge sequencing, brake-priority cutoffs, and workshop-fabricable chassis design.',
    architectureFlow: [
      'Traction Battery Pack & BMS (In Sizing)',
      'Pre-Charge & E-Stop Interlocks',
      'Embedded Vehicle Control Unit (VCU)',
      'Programmable Motor Controller & Drive Motor (In Sizing)',
      'Axle Drivetrain, Chassis & Mechanical Brakes',
      'Live Telemetry & Diagnostics',
    ],
    howItWorks: [
      'Verify hardware E-Stop interlocks and run pre-charge sequencing before energizing the bus.',
      'Process throttle mapping in the embedded VCU with brake-priority cutoff.',
      'Deliver traction torque while BMS monitors thermal and overcurrent limits.',
      'Transmit power via serviceable axle drivetrain, steering geometry & mechanical braking.',
      'Stream pack voltage, current draw, temperatures, RPM & speed during staged bench tests.',
    ],
    hardware: [
      'Custom Structural Chassis, Steering & Axle Drivetrain (In Sizing)',
      'Mechanical Braking System (In Sizing)',
      'Electric Drive Motor & Programmable Controller (In Sizing)',
      'Traction Battery Pack & BMS with Thermal/Overcurrent Protection (In Sizing)',
      'Embedded Vehicle Control Unit (VCU) & E-Stop Interlocks',
      'Diagnostic Telemetry Unit (V, I, Temp, RPM, Speed)',
    ],
    software: [
      'Embedded VCU Safety State Machine & Interlock Logic',
      'Throttle Mapping & Brake-Priority Cutoff Firmware',
      'Motor Controller Bench-Validation Configuration',
      'Diagnostic Telemetry Capture (V, I, Temp, RPM, Speed)',
    ],
    features: [
      'Workshop-fabricable chassis & serviceable mechanical braking',
      'BMS thermal and overcurrent protection (In Sizing / Pre-Bench Validation)',
      'Safety-critical VCU with pre-charge, fault handling & E-Stop interlocks',
      'Live telemetry diagnostics for staged subsystem bench validation',
    ],
    applications: [
      'EV powertrain, BMS & safety-critical embedded systems R&D',
      'Local multidisciplinary electric mobility engineering platform',
      'Foundation testbed for lightweight electric utility vehicles',
    ],
  ),
];
