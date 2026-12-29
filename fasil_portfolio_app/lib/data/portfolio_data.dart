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

enum SchematicKind { oxygen, ppe, assistive, cnc, delta, turbine }

class SpecItem {
  const SpecItem({required this.label, required this.value});
  final String label;
  final String value;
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
}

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
  });

  final String id;
  final String code;
  final String tag;
  final String title;
  final String summary;
  final String vision;
  final String domain;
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
  ),
];

/// Chapter 2 starter builds — editable here OR extended live in-app via local drafts.
const List<CurrentProject> defaultCurrentProjects = [
  CurrentProject(
    id: 'sit-lab-prototyping',
    code: 'LAB-01',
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
    code: 'LAB-02',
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
