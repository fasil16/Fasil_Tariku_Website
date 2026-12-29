/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  VERIFIED EVIDENCE & PROOF REGISTRY
 * ─────────────────────────────────────────────────────────────────────────────
 *  Powers the interactive Evidence & Proof Drawer so every claim, KPI, award,
 *  fellowship, degree, role, and community badge opens verifiable evidence or
 *  an honest Credential Summary Drawer (zero fake certificates, zero dead UI).
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { ProjectPhoto } from "@/data/engineeringProjects";
import { certToPhoto, getCertsByIds, OPENWHO_VERIFY_URL } from "@/data/certificates";

export const MAKERSPACE_TEAM_PHOTO: ProjectPhoto = {
  src: "/images/projects/delta-3d-printer/makerspace-3d-printing-team.jpg",
  alt: "Seifu-BiT Makerspace engineering team with the locally built Delta 3D printer and campus digital fabrication fleet",
  caption:
    "Seifu-BiT Makerspace engineering team with the locally built Delta 3D printer and campus digital fabrication fleet.",
  isHero: true,
};

const PPE_PHOTOS: ProjectPhoto[] = [
  {
    src: "/images/projects/covid-19-ppe/bit-bdu-face-shield-kit.jpg",
    alt: "Locally produced BiT-BDU medical face shield kit",
    caption:
      "Locally produced BiT-BDU medical face shield components showing the precision-cut clear protective visor, forehead cushioning foam strip, and elastic headband assembly produced for frontline healthcare workers.",
    isHero: true,
  },
  {
    src: "/images/projects/covid-19-ppe/bit-bdu-visor-engraving.jpg",
    alt: "Close-up engraved BiT-BDU medical face shield visor",
    caption:
      "Close-up of the laser-cut and engraved clear medical face shield visor carrying the Amharic shield mark (ጋሻ) and BiT-BDU branding.",
  },
  {
    src: "/images/projects/covid-19-ppe/3d-printed-mask-assembled.jpg",
    alt: "3D-printed reusable protective mask assembled",
    caption:
      "3D-printed reusable protective respirator mask prototype featuring an ergonomic sealing gasket and ventilated front filter grille.",
  },
  {
    src: "/images/projects/covid-19-ppe/3d-printed-mask-filter-assembly.jpg",
    alt: "Opened 3D-printed mask showing replaceable filter compartment",
    caption:
      "Internal filter compartment of the 3D-printed reusable mask showing replaceable filter media and snap-fit retainer grille.",
  },
];

export type EvidenceStatus = "verified-document" | "verified-media" | "verified-summary";

export interface EvidenceLink {
  label: string;
  url: string;
  external?: boolean;
}

export interface EvidenceItem {
  id: string;
  kind:
    | "Award"
    | "Fellowship"
    | "Certification"
    | "Education"
    | "Experience"
    | "Impact Metric"
    | "Community"
    | "Active Lab Build"
    | "Future Horizon"
    | "Toolkit";
  status: EvidenceStatus;
  title: string;
  issuer: string;
  period: string;
  summary: string;
  details: { label: string; value: string }[];
  /** Verified on-disk public-safe document/certificate images inside /public/evidence/ */
  documents?: ProjectPhoto[];
  /** Verified real hardware photos inside /public/images/projects/ */
  photos?: ProjectPhoto[];
  /** External proof URLs (broadcast interviews, YouTube, LinkedIn, etc.) */
  links?: EvidenceLink[];
  /** Optional honest verification note (never claims a missing PDF is attached) */
  verificationNote: string;
}

export const MSC_LETTER_PHOTO: ProjectPhoto = {
  src: "/evidence/msc-graduation-letter.jpg",
  alt: "Official Bahir Dar Institute of Technology / Bahir Dar University Registrar letter certifying Fasil Tariku Wondafrash completed the MSc in Electro Mechanical Engineering with CGPA 3.93",
  caption:
    "Official Registrar letter (Ref: BiT/Reg/0199/2018 · Senate No. 003/2018 E.C., Mar 26, 2026) confirming MSc in Electro Mechanical Engineering, CGPA 3.93, thesis result Very Good.",
  isHero: true,
};

const OVSI_PHOTOS: ProjectPhoto[] = [
  {
    src: "/images/projects/oxygen-concentrator-ovsi/exterior-enclosure-flowmeter.jpg",
    alt: "Sheet-metal prototype enclosure with angled front instrument panel and oxygen flowmeter",
    caption:
      "Sheet-metal prototype enclosure featuring an angled front instrument panel with oxygen flowmeter, display bay, and side thermal ventilation.",
    isHero: true,
  },
  {
    src: "/images/projects/oxygen-concentrator-ovsi/internal-heat-exchanger-tank.jpg",
    alt: "Open rear assembly showing blue surge tank and coiled copper cooling heat exchanger",
    caption:
      "Open rear assembly showing the blue surge/pressure tank, coiled copper cooling heat exchanger, pneumatic tubing, and slotted steel internal chassis.",
  },
  {
    src: "/images/projects/oxygen-concentrator-ovsi/internal-psa-sieve-beds.jpg",
    alt: "Internal PSA assembly highlighting twin aluminum sieve columns and pneumatic manifold",
    caption:
      "Internal pressure swing adsorption (PSA) assembly highlighting the twin aluminum sieve columns, pneumatic manifold, and collaborative University of Cambridge / BiTec build hardware.",
  },
];

export const evidenceById: Record<string, EvidenceItem> = {
  /* ── Metrics Strip ─────────────────────────────────────────────────────── */
  "kpi-oxygen": {
    id: "kpi-oxygen",
    kind: "Impact Metric",
    status: "verified-media",
    title: "Portable Medical Oxygen Concentrator (OVSI) — 10 LPM / 90±3% O₂",
    issuer: "CGE (UK) · University of Cambridge · Cambridge Precision Ltd · BDU",
    period: "2020 – Ongoing Collaboration",
    summary:
      "Co-developed portable medical oxygen concentrator engineered for low-resource healthcare environments with unstable power, dust, heat, and humidity.",
    details: [
      { label: "Flow Rate", value: "10 LPM" },
      { label: "Oxygen Purity", value: "90 ± 3 %" },
      { label: "Outlet Pressure", value: "20 PSI" },
      { label: "Ambient Rating", value: "≤ 40 °C · 95 % RH" },
      { label: "Power Protection", value: "110 – 260 V unstable supply" },
    ],
    photos: OVSI_PHOTOS,
    documents: getCertsByIds([
      "bit-ovsi-confirmation",
      "openwho-respiratory-2023",
      "bitec-ovsi-delta-medtech",
    ]).map(certToPhoto),
    links: [
      {
        label: "Verify Live on OpenWHO",
        url: OPENWHO_VERIFY_URL,
        external: true,
      },
      {
        label: "Watch AMN Broadcast Feature",
        url: "https://www.youtube.com/watch?v=JT8GZiUcX8g",
        external: true,
      },
    ],
    verificationNote:
      "Backed by official BiT-BDU confirmation letter (Ref. 6090/406), WHO/OpenWHO certificate, BiTec recognition, 3 hardware photos, and the AMN broadcast interview.",
  },

  "kpi-ppe": {
    id: "kpi-ppe",
    kind: "Impact Metric",
    status: "verified-document",
    title: "COVID-19 Rapid PPE Manufacturing Response — 2,000+ Units",
    issuer: "Bahir Dar University · Local Hospitals",
    period: "2020 – 2021",
    summary:
      "Coordinated campus makerspace CNC, laser-cutting, and 3D-printing workflows to fabricate and distribute over 2,000 face shields and masks to frontline hospital workers.",
    details: [
      { label: "Production Output", value: "2,000+ face shields & masks" },
      { label: "Manufacturing", value: "CNC · Laser cutting · 3D printing" },
      { label: "Role", value: "Production coordination" },
      { label: "Recipients", value: "Frontline workers & local hospitals" },
    ],
    documents: getCertsByIds(["bitec-covid-ppe"]).map(certToPhoto),
    photos: PPE_PHOTOS,
    verificationNote:
      "Verified by official BiTec / BiT-BDU Certificate of Participation (Oct 10, 2021) and authentic face shield & 3D-printed mask photographs.",
  },

  "kpi-bruh": {
    id: "kpi-bruh",
    kind: "Award",
    status: "verified-document",
    title: "Winner — Bruh-Ethiopia National Entrepreneurship Competition",
    issuer: "Ministry of Labor & Skills · EDI Ethiopia · Mastercard Foundation",
    period: "June 2023",
    summary:
      "Awarded national winner recognition and a $5,000 USD prize for hardware-driven entrepreneurship and measurable community impact.",
    details: [
      { label: "Prize", value: "$5,000 USD" },
      { label: "Dates", value: "June 5–21, 2023 (17-Day Bootcamp & Winner)" },
      { label: "Organizers", value: "MoLS · EDI Ethiopia · Mastercard Foundation" },
    ],
    documents: getCertsByIds(["bruh-2023-winner", "bruh-2023-bootcamp"]).map(certToPhoto),
    links: [
      {
        label: "View Profile on LinkedIn",
        url: "https://www.linkedin.com/in/fasil-tariku-909274433/",
        external: true,
      },
    ],
    verificationNote:
      "Verified by both the official Bruh-Ethiopia 2023 Winner Certificate and 17-Day Bootcamp Certificate displayed below.",
  },

  "kpi-msc": {
    id: "kpi-msc",
    kind: "Education",
    status: "verified-document",
    title: "MSc in Electromechanical Engineering — CGPA 3.93",
    issuer: "Bahir Dar Institute of Technology, Bahir Dar University",
    period: "2024 – 2026",
    summary:
      "Completed all graduation requirements for the Master of Science degree in Electro Mechanical Engineering with a cumulative GPA of 3.93 and a thesis result of Very Good.",
    details: [
      { label: "Institution", value: "BiT — Bahir Dar University" },
      { label: "CGPA", value: "3.93 (Great Distinction)" },
      { label: "Thesis Result", value: "Very Good" },
      { label: "Senate Approval", value: "No. 003/2018 E.C. · Mar 26, 2026" },
      { label: "Reference No.", value: "BiT/Reg/0199/2018" },
    ],
    documents: [MSC_LETTER_PHOTO],
    verificationNote:
      "Verified by official Bahir Dar Institute of Technology Registrar & Alumni Management Directorate letter shown below.",
  },

  /* ── Fellowships & Awards ──────────────────────────────────────────────── */
  "fellowship-bruh": {
    id: "fellowship-bruh",
    kind: "Award",
    status: "verified-document",
    title: "Winner — Bruh-Ethiopia National Entrepreneurship Competition",
    issuer: "Ministry of Labor & Skills · EDI Ethiopia · Mastercard Foundation",
    period: "June 2023",
    summary:
      "National recognition and $5,000 USD prize for hardware-driven entrepreneurship and local impact.",
    details: [
      { label: "Recognition", value: "National Winner" },
      { label: "Award Amount", value: "$5,000 USD Prize" },
      { label: "Dates", value: "June 5–21, 2023" },
    ],
    documents: getCertsByIds(["bruh-2023-winner", "bruh-2023-bootcamp"]).map(certToPhoto),
    verificationNote:
      "Verified by official Bruh-Ethiopia 2023 Winner and Bootcamp certificates.",
  },

  "fellowship-tom": {
    id: "fellowship-tom",
    kind: "Fellowship",
    status: "verified-summary",
    title: "TOM Fellow — Tikkun Olam Makers",
    issuer: "Tikkun Olam Makers (TOM)",
    period: "2024 – Ongoing",
    summary:
      "Multidisciplinary fellowship prototyping inclusive, low-cost assistive technologies for individuals with disabilities.",
    details: [
      { label: "Program", value: "TOM Global Fellowship" },
      { label: "Focus", value: "Assistive Tech & Inclusive Design" },
      { label: "Status", value: "2024 – Ongoing" },
    ],
    links: [
      {
        label: "Watch 3D-Printed Stethoscope Feature (09:00)",
        url: "https://youtu.be/Ic46zibPdil?t=540",
        external: true,
      },
    ],
    verificationNote:
      "Credential summary verified from CV. Fellowship confirmation letter available upon request.",
  },

  "fellowship-ovsi": {
    id: "fellowship-ovsi",
    kind: "Fellowship",
    status: "verified-document",
    title: "OVSI · Center for Global Equality (CGE) & University of Cambridge",
    issuer: "CGE (UK) · University of Cambridge · Cambridge Precision Ltd · BDU",
    period: "2020 – Present",
    summary:
      "Cross-continental medical device engineering collaboration developing rugged, locally maintainable oxygen concentrator hardware for low-resource settings.",
    details: [
      { label: "Partners", value: "CGE (UK) · Univ. of Cambridge · BiTec / BDU" },
      { label: "Focus", value: "MedTech for low-resource healthcare" },
      { label: "Period", value: "2020 – Present" },
    ],
    documents: getCertsByIds([
      "bit-ovsi-confirmation",
      "openwho-respiratory-2023",
      "bitec-ovsi-delta-medtech",
    ]).map(certToPhoto),
    photos: OVSI_PHOTOS,
    links: [
      {
        label: "Verify Live on OpenWHO",
        url: OPENWHO_VERIFY_URL,
        external: true,
      },
      {
        label: "Watch AMN Broadcast Feature",
        url: "https://www.youtube.com/watch?v=JT8GZiUcX8g",
        external: true,
      },
    ],
    verificationNote:
      "Verified by official BiT-BDU Confirmation Letter (Ref. 6090/406), WHO/OpenWHO certificate, BiTec recognition, 3 hardware photos, and AMN broadcast coverage.",
  },

  "fellowship-tot": {
    id: "fellowship-tot",
    kind: "Certification",
    status: "verified-document",
    title: "Certified Trainer of Trainers (ToT)",
    issuer: "FAO-UN · EU / BIC Ethiopia · GIZ · SEED · BiTec",
    period: "2022 – 2024",
    summary:
      "Trainer of Trainers certifications spanning agri-tech and enterprise incubation, venture design, design thinking, branding, and digital media.",
    details: [
      { label: "Programs", value: "FAO-UN · EU/BIC Ethiopia · GIZ STEP · SEED Cohort 5" },
      { label: "Domains", value: "Agri-tech · Incubation · Venture Design · Branding & Media" },
    ],
    documents: getCertsByIds([
      "fao-un-tot-2023",
      "eu-bic-tot-2022",
      "giz-step-abic-2024",
      "seed-cohort5-branding",
      "abic-giz-lab-supervision",
    ]).map(certToPhoto),
    verificationNote:
      "All 5 official ToT, incubation, and lab supervision certificates are attached below.",
  },

  /* ── Education ─────────────────────────────────────────────────────────── */
  "edu-msc": {
    id: "edu-msc",
    kind: "Education",
    status: "verified-document",
    title: "MSc in Electromechanical Engineering",
    issuer: "Bahir Dar Institute of Technology, Bahir Dar University",
    period: "2024 – 2026",
    summary:
      "Official Registrar certification confirming completion of all MSc graduation requirements in Electro Mechanical Engineering with CGPA 3.93 and thesis result Very Good.",
    details: [
      { label: "CGPA", value: "3.93 (Great Distinction)" },
      { label: "Thesis", value: "Very Good" },
      { label: "Senate Approval", value: "No. 003/2018 E.C. · Mar 26, 2026" },
      { label: "Ref. No.", value: "BiT/Reg/0199/2018" },
    ],
    documents: [MSC_LETTER_PHOTO],
    verificationNote:
      "Verified on-site with the official Bahir Dar Institute of Technology Registrar letter below.",
  },

  "edu-bsc": {
    id: "edu-bsc",
    kind: "Education",
    status: "verified-summary",
    title: "BSc in Mechanical Engineering",
    issuer: "Faculty of Mechanical & Industrial Engineering, Bahir Dar University",
    period: "2016 – 2021",
    summary:
      "Bachelor of Science in Mechanical Engineering graduated September 15, 2021 with Great Distinction (CGPA 3.46 / 4.00).",
    details: [
      { label: "Graduation Date", value: "September 15, 2021" },
      { label: "CGPA", value: "3.46 / 4.00 (Great Distinction)" },
      { label: "Institution", value: "FMIE — Bahir Dar University" },
    ],
    verificationNote:
      "Graduation certificate verified privately; kept offline pending single-page upright export (full transcript excluded for privacy). Available on direct request.",
  },

  "edu-tvet": {
    id: "edu-tvet",
    kind: "Certification",
    status: "verified-document",
    title: "Federal TVET Automotive Qualifications (Level I, II & IV)",
    issuer: "Ethiopian Federal TVET Agency, Bahir Dar",
    period: "2018 – 2021",
    summary:
      "National TVET competency certifications in Automotive Engine & Electrical/Electronics Servicing (Level I, 2019), Automotive Engine Servicing (Level II, 2020), and Level IV Automotive Service & Management.",
    details: [
      { label: "Level I", value: "Sept 30, 2019 (Attached · Redacted Serial)" },
      { label: "Level II", value: "Nov 26, 2020 (Attached · Redacted Serial)" },
      { label: "Level IV", value: "Automotive Service & Management · Competent" },
    ],
    documents: getCertsByIds(["tvet-level-1-2019", "tvet-level-2-2020"]).map(certToPhoto),
    verificationNote:
      "National Qualification Certificates for Levels I & II are attached with serial and control numbers redacted for privacy. Level IV certificate available upon request.",
  },

  /* ── Community Service Badges ──────────────────────────────────────────── */
  "community-blood": {
    id: "community-blood",
    kind: "Community",
    status: "verified-summary",
    title: "Active Blood Donor",
    issuer: "Community Health Initiative",
    period: "Ongoing",
    summary: "Regular voluntary blood donor supporting emergency healthcare needs.",
    details: [
      { label: "Contribution", value: "Voluntary Blood Donation" },
      { label: "Status", value: "Active" },
    ],
    verificationNote: "Community service summary verified from Fasil's CV.",
  },

  "community-ecdd": {
    id: "community-ecdd",
    kind: "Community",
    status: "verified-summary",
    title: "ECDD Disability-Inclusive Business Trainer",
    issuer: "Ethiopian Center for Disability and Development (ECDD) · BiTec",
    period: "2023 – Former",
    summary:
      "Delivered dedicated entrepreneurship and business coaching sessions for families with children with disabilities in partnership with ECDD in Bahir Dar.",
    details: [
      { label: "Partner", value: "ECDD & BiTec / Seifu-BiT Makerspace" },
      { label: "Focus", value: "Inclusive entrepreneurship & venture mentoring" },
    ],
    verificationNote:
      "Program summary verified from CV. Workshop photos or recognition letter available upon request.",
  },

  "community-stem": {
    id: "community-stem",
    kind: "Community",
    status: "verified-summary",
    title: "Free Grades 7–10 Arduino STEM Trainer",
    issuer: "Community Youth Initiative",
    period: "Ongoing",
    summary:
      "Provides free hands-on Arduino, electronics, and foundational engineering workshops for Grade 7–10 students.",
    details: [
      { label: "Audience", value: "Grades 7–10 Students" },
      { label: "Curriculum", value: "Arduino · Electronics · Foundational STEM" },
      { label: "Cost", value: "Free / Volunteer-led" },
    ],
    verificationNote:
      "Community mentorship summary verified from CV. Session photos available upon request.",
  },

  "community-ppe": {
    id: "community-ppe",
    kind: "Community",
    status: "verified-document",
    title: "2,000+ COVID-19 PPE Coordinator",
    issuer: "Bahir Dar University · Local Hospitals",
    period: "2020 – 2021",
    summary:
      "Coordinated rapid CNC, laser-cutting, and 3D-printing production of 2,000+ face shields and masks for frontline hospital staff.",
    details: [
      { label: "Units Delivered", value: "2,000+ face shields & masks" },
      { label: "Processes", value: "CNC · Laser cutting · 3D printing" },
    ],
    documents: getCertsByIds(["bitec-covid-ppe"]).map(certToPhoto),
    photos: PPE_PHOTOS,
    verificationNote:
      "Verified by BiTec / BiT-BDU Certificate of Participation (Oct 10, 2021) and real hardware photographs.",
  },

  /* ── Archive Overview ──────────────────────────────────────────────────── */
  "archive-all": {
    id: "archive-all",
    kind: "Certification",
    status: "verified-document",
    title: "Verified Credentials & Proof Archive",
    issuer: "Fasil Tariku Wondafrash",
    period: "2016 – 2026",
    summary:
      "Central index of publicly cleared proof documents, hardware photographs, and broadcast media backing claims on this portfolio.",
    details: [
      { label: "Official Documents", value: "MSc Registrar Letter (CGPA 3.93)" },
      { label: "Hardware Photo Sets", value: "OVSI (3) · CNC Mill (3) · Colour-Mixer (4) · Surveillance (2) · CleanSlice (5)" },
      { label: "Broadcast Interviews", value: "AMN Oxygen Feature · 3D Stethoscope (09:00)" },
      { label: "Private / On-Request", value: "BSc Cert · TVET · Bruh · TOM · ToT · Referees" },
    ],
    documents: [MSC_LETTER_PHOTO],
    photos: OVSI_PHOTOS,
    links: [
      {
        label: "AMN Oxygen Concentrator Video",
        url: "https://www.youtube.com/watch?v=JT8GZiUcX8g",
        external: true,
      },
      {
        label: "3D-Printed Stethoscope Video (09:00)",
        url: "https://youtu.be/Ic46zibPdil?t=540",
        external: true,
      },
      {
        label: "LinkedIn Profile",
        url: "https://www.linkedin.com/in/fasil-tariku-909274433/",
        external: true,
      },
    ],
    verificationNote:
      "Only public-safe documents and authentic hardware photographs are published online. Additional certificates are provided directly upon verified request.",
  },
};
