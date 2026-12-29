/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  VERIFIED CERTIFICATES, OFFICIAL CONFIRMATIONS & ENDORSEMENTS
 * ─────────────────────────────────────────────────────────────────────────────
 *  All 24 unique public-safe documents extracted into /public/evidence/certificates/
 *  (Grade 8, 10, 11–12 transcripts excluded; TVET serial/control numbers blurred;
 *   personal phone numbers & emails excluded from endorsements.)
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { ProjectPhoto } from "@/data/engineeringProjects";

export type CertificateCategory =
  | "Awards & Grants"
  | "Engineering & MedTech"
  | "UN / EU / GIZ ToT"
  | "Mentorship & Conferences"
  | "Vocational";

export const certificateCategories = [
  "All",
  "Awards & Grants",
  "Engineering & MedTech",
  "UN / EU / GIZ ToT",
  "Mentorship & Conferences",
  "Vocational",
] as const;

export type CertificateFilter = (typeof certificateCategories)[number];

export interface CertificateRecord {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: CertificateCategory;
  src: string;
  caption: string;
  verifyUrl?: string;
  verifyLabel?: string;
  highlight?: boolean;
}

export interface EndorsementRecord {
  id: string;
  name: string;
  role: string;
  organization: string;
  date: string;
  quote: string;
  highlights: string[];
}

export const OPENWHO_VERIFY_URL =
  "https://openwho.org/verify/xopip-cazed-godyk-sopyt-ceged";

export const certificates: CertificateRecord[] = [
  /* ── Awards & Grants ────────────────────────────────────────────────────── */
  {
    id: "bruh-2023-winner",
    title: "Bruh-Ethiopia 2023 Innovative Business Idea Competition — Winner",
    issuer: "Ministry of Labor & Skills · EDI Ethiopia · Mastercard Foundation",
    date: "June 5–19, 2023",
    category: "Awards & Grants",
    src: "/evidence/certificates/bruh-ethiopia-2023-winner.jpg",
    caption:
      "Winner certificate for the 2023 Bruh-Ethiopia Innovative Business Idea Competition (15 days of Entrepreneurship, Prototype Development, Pitching & Legal Business Setup; Burayu Talent Development School).",
    highlight: true,
  },
  {
    id: "bruh-2023-bootcamp",
    title: "Bruh-Ethiopia 2023 — 17-Day Innovation Bootcamp",
    issuer: "Ministry of Labor & Skills · EDI Ethiopia · Mastercard Foundation",
    date: "June 5–21, 2023",
    category: "Awards & Grants",
    src: "/evidence/certificates/bruh-ethiopia-2023-bootcamp.jpg",
    caption:
      "17-day Entrepreneurship, Prototype Development, Pitching Skills & Business Formalization Bootcamp certificate (Burayu Talent Development School).",
  },
  {
    id: "awash-tatariwochu-r1",
    title: 'Awash Bank "Tatariwochu" Entrepreneurship Training — Round 1',
    issuer: "Awash Bank",
    date: "2022",
    category: "Awards & Grants",
    src: "/evidence/certificates/awash-tatariwochu-round1.jpg",
    caption:
      'Certificate of Participation for completing the Business Development Training of the "Tatariwochu" Entrepreneurship Competition.',
  },
  {
    id: "awash-tatariwochu-r2",
    title: 'Awash Bank "Tatariwochu" Entrepreneurship Training — Round 2',
    issuer: "Awash Bank",
    date: "Nov 24–26, 2022",
    category: "Awards & Grants",
    src: "/evidence/certificates/awash-tatariwochu-round2.jpg",
    caption:
      'Certificate of Recognition for the 2nd Round Business Development Training of the "Tatariwochu" Entrepreneurship Competition.',
  },

  /* ── Engineering & MedTech ──────────────────────────────────────────────── */
  {
    id: "bit-ovsi-confirmation",
    title: "Official BiT-BDU Confirmation — Completion of OVSI Research Project",
    issuer: "Office of the Deputy Scientific Director for R&CS, BiT-BDU",
    date: "Feb 27 / May 1, 2023",
    category: "Engineering & MedTech",
    src: "/evidence/certificates/bit-ovsi-confirmation-letter.jpg",
    caption:
      "Official BiT-BDU confirmation letter (Ref. 6090/406) verifying OVSI Portable Medical Oxygen Concentrator specifications (10 LPM, 90±3% O₂, 110–260V, locally available spares) and joint testing at University of Cambridge & BiT-BDU.",
    highlight: true,
  },
  {
    id: "openwho-respiratory-2023",
    title: "WHO / OpenWHO — COVID-19 Respiratory Equipment",
    issuer: "World Health Organization — Health Emergencies Programme",
    date: "June 27, 2023",
    category: "Engineering & MedTech",
    src: "/evidence/certificates/openwho-covid19-respiratory-2023.jpg",
    caption:
      "Verified OpenWHO certificate confirming 100% completion of COVID-19 Respiratory Equipment course materials.",
    verifyUrl: OPENWHO_VERIFY_URL,
    verifyLabel: "Verify Live on OpenWHO",
    highlight: true,
  },
  {
    id: "bitec-ovsi-delta-medtech",
    title: "BiTec Recognition — Oxygen Concentrator, Delta 3D Printer & MedTech",
    issuer: "BiTec / BiT Makerspace — Bahir Dar University",
    date: "October 10, 2021",
    category: "Engineering & MedTech",
    src: "/evidence/certificates/bitec-ovsi-delta-medtech.jpg",
    caption:
      'Certificate of Recognition for "Medical Oxygen Concentrator, Delta type 3D Printer Machine, Digital Weighing Scale, Temperature Measuring Device" projects.',
  },
  {
    id: "bitec-covid-ppe",
    title: "BiTec Participation — Hospital Face Shields & Masks (COVID-19)",
    issuer: "BiTec / BiT Makerspace — Bahir Dar University",
    date: "October 10, 2021",
    category: "Engineering & MedTech",
    src: "/evidence/certificates/bitec-covid-ppe-participation.jpg",
    caption:
      "Certificate of Participation for outstanding service in producing Face Shields and Face Masks for hospitals following the COVID-19 outbreak.",
  },
  {
    id: "bitec-cnc-laser-3d",
    title: "BiTec Recognition — CNC Laser, 3D Printers & CNC Router Operation",
    issuer: "BiTec / BiT Makerspace — Bahir Dar University",
    date: "October 10, 2021",
    category: "Engineering & MedTech",
    src: "/evidence/certificates/bitec-cnc-3d-laser-recognition.jpg",
    caption:
      'Certificate of Recognition for operating and supporting "CNC LASER, 3D PRINTERS AND CNC ROUTER" digital fabrication systems.',
  },
  {
    id: "bitec-turbo-ventilator",
    title: "BiTec Recognition — Turbo Ventilator (Nifas) Group",
    issuer: "BiTec / BiT Makerspace — Bahir Dar University",
    date: "January 31, 2022",
    category: "Engineering & MedTech",
    src: "/evidence/certificates/bitec-turbo-ventilator-nifas.jpg",
    caption:
      "Certificate of Recognition awarded to the Turbo Ventilator (Nifas) Group (Tirualem Teshome, Yohannes Tamiru & Fasil Tariku) for incubation and prototyping.",
  },
  {
    id: "icast-2021-digital-scale",
    title: 'ICAST-2021 Exhibition — "Digital Scale"',
    issuer: "BiT-BDU · EAI ICAST-2021 (9th International Conference)",
    date: "August 27–29, 2021",
    category: "Engineering & MedTech",
    src: "/evidence/certificates/icast-2021-digital-scale.jpg",
    caption:
      'Exhibition Certificate presenting the "Digital Scale" project at the 9th International Conference on the Advancements of Science and Technology.',
  },

  /* ── UN / EU / GIZ ToT ──────────────────────────────────────────────────── */
  {
    id: "fao-un-tot-2023",
    title: "FAO-UN — Trainer for Agri-entrepreneurship & Venture Design",
    issuer: "Food and Agriculture Organization (FAO-UN) · BiT-BDU",
    date: "Dec 13–16, 2023",
    category: "UN / EU / GIZ ToT",
    src: "/evidence/certificates/fao-un-agri-entrepreneurship-tot.jpg",
    caption:
      "Certificate of Appreciation as Trainer for Agri-entrepreneurship and Agribusiness Venture Design Training at Bahir Dar University.",
    highlight: true,
  },
  {
    id: "eu-bic-tot-2022",
    title: "EU / BIC Ethiopia — 4-Day Agri-tech Incubation ToT",
    issuer: "European Union · BIC Ethiopia · adelphi research gGmbH",
    date: "Oct 17–20, 2022",
    category: "UN / EU / GIZ ToT",
    src: "/evidence/certificates/eu-bic-ethiopia-tot-2022.jpg",
    caption:
      "4-day Training of Trainers on Agri-tech and Agri-business Enterprise Incubation (BIC Starter & BIC Catalyser Toolkits), Addis Ababa.",
  },
  {
    id: "giz-step-abic-2024",
    title: "GIZ / Ethio-German STEP — Applied Entrepreneurship (ABIC 2024)",
    issuer: "GIZ · Ministry of Labor & Skills · R&D Group · GrowthAfrica",
    date: "Apr 30 – May 2, 2024",
    category: "UN / EU / GIZ ToT",
    src: "/evidence/certificates/giz-step-abic-2024.jpg",
    caption:
      "Three-day training on delivering applied entrepreneurship under the Ethio-German Sustainable Training and Education Programme (ABIC 2024).",
  },
  {
    id: "seed-cohort5-branding",
    title: "SEED Incubation Cohort 5 — Trainer & Consultant (Branding & Media)",
    issuer: "Mastercard Foundation · EDI · Orbit Innovation Hub · Ethiopian Aviation Univ.",
    date: "Cohort 5",
    category: "UN / EU / GIZ ToT",
    src: "/evidence/certificates/seed-cohort5-branding-media.jpg",
    caption:
      "Certificate of Recognition as Trainer & Consultant in Branding & Digital Media training and coaching sessions for Cohort 5.",
  },
  {
    id: "abic-giz-lab-supervision",
    title: "ABIC-GIZ & BiTec Student Innovation Lab Support",
    issuer: "BiT-BDU · BiTec · ABIC-GIZ",
    date: "2014 E.C.",
    category: "UN / EU / GIZ ToT",
    src: "/evidence/certificates/abic-giz-lab-supervision.jpg",
    caption:
      "Appreciation certificate (Amharic) recognizing lab supervision and technical support for students and innovators at the ABIC-GIZ / BiTec innovation space.",
  },

  /* ── Mentorship & Conferences ───────────────────────────────────────────── */
  {
    id: "bdu60-startups-mentorship",
    title: "BDU60 Startups Mentorship & Incubation Support",
    issuer: "BiTec · Seifu-BiT Makerspace — Bahir Dar University",
    date: "BDU 60th Anniversary",
    category: "Mentorship & Conferences",
    src: "/evidence/certificates/bdu60-startups-mentorship.jpg",
    caption:
      "Certificate of Recognition for assisting and mentoring BDU60 Startups incubated in BiTec.",
  },
  {
    id: "gew-2022-organizer-designer",
    title: "GEW2022 — Organizer & Graphics Designer",
    issuer: "Bahir Dar University (signed by University President) · GEW",
    date: "Nov 15–16, 2022",
    category: "Mentorship & Conferences",
    src: "/evidence/certificates/gew-2022-organizer-designer.jpg",
    caption:
      "Certificate of Appreciation for organizing and graphics design at Global Entrepreneurship Week 2022, signed by Firew Tegegne (PhD), President of BDU.",
  },
  {
    id: "eihg-2022-facilitator",
    title: "Ethiopian Innovation Hub Gathering (EIHG2022) — Facilitator",
    issuer: "BiTec · BiT-BDU",
    date: "Sep 30 – Oct 1, 2022",
    category: "Mentorship & Conferences",
    src: "/evidence/certificates/eihg-2022-facilitator.jpg",
    caption:
      "Certificate of Appreciation for facilitating the Ethiopian Innovation Hub Gathering 2022 in Bahir Dar.",
  },
  {
    id: "icast-2022-organizing",
    title: "ICAST-2022 — Organizing Committee (Poster & Exhibition)",
    issuer: "BiT-BDU · EAI ICAST-2022 (10th International Conference)",
    date: "Nov 4–6, 2022",
    category: "Mentorship & Conferences",
    src: "/evidence/certificates/icast-2022-organizing-committee.jpg",
    caption:
      "Certificate of Appreciation as a member of the Poster & Exhibition Organizing Committee for the 10th EAI ICAST Conference.",
  },
  {
    id: "mint-undp-science-cafe",
    title: "MinT & UNDP — Bahir Dar Science Café Innovation Exhibition",
    issuer: "Ministry of Innovation & Technology (MinT) · UNDP",
    date: "Aug 19–21, 2022",
    category: "Mentorship & Conferences",
    src: "/evidence/certificates/mint-undp-science-cafe-2022.jpg",
    caption:
      "Certificate of Participation for the innovation and technology exhibition and workshop held at Bahir Dar Science Café.",
  },
  {
    id: "dot-startup-2018",
    title: "DOT Start Up! Programme & Coaching",
    issuer: "Digital Opportunity Trust (DOT) · Bahir Dar Polytechnic",
    date: "July 2–6, 2018",
    category: "Mentorship & Conferences",
    src: "/evidence/certificates/dot-startup-programme-2018.jpg",
    caption:
      "Certificate of Participation for completing DOT's Start Up! entrepreneurship programme and coaching.",
  },

  /* ── Vocational ─────────────────────────────────────────────────────────── */
  {
    id: "tvet-level-1-2019",
    title: "Federal TVET Level I — Automotive Engine & Electrical/Electronics Servicing",
    issuer: "Federal Democratic Republic of Ethiopia TVET Agency",
    date: "Sept 30, 2019",
    category: "Vocational",
    src: "/evidence/certificates/tvet-level-1-automotive-2019.jpg",
    caption:
      "National Qualification Certificate (serial & control numbers redacted for privacy) confirming competence in Automotive Engine and Electrical/Electronics Servicing — Level I.",
  },
  {
    id: "tvet-level-2-2020",
    title: "Federal TVET Level II — Automotive Engine Servicing",
    issuer: "Federal Democratic Republic of Ethiopia TVET Agency",
    date: "Nov 26, 2020",
    category: "Vocational",
    src: "/evidence/certificates/tvet-level-2-automotive-2020.jpg",
    caption:
      "National Qualification Certificate (serial & control numbers redacted for privacy) confirming competence in Automotive Engine Servicing — Level II.",
  },
];

export const endorsements: EndorsementRecord[] = [
  {
    id: "prof-seifu",
    name: "Prof. Seifu Admassu Tilahun",
    role: "Professor of Hydrology & Former Scientific Director",
    organization: "Bahir Dar Institute of Technology (BiT-BDU)",
    date: "December 12, 2023",
    quote:
      "Fasil, along with his dedicated team, embarked on the development of an Oxygen concentrator device during the challenging times of the COVID-19 pandemic in 2020. Their remarkable work not only caught the attention of various higher officials but also drew visits from personnel and staff at the university, regional, and national administrative levels. His commitment to medical apparatus projects is evident, and under my guidance and provision, he successfully designed and constructed a CNC PCB Milling machine.",
    highlights: [
      "COVID-19 Oxygen Concentrator leadership",
      "CNC PCB Milling Machine build",
      "BiTec startup mentoring",
      "Engineering + graphic design versatility",
    ],
  },
  {
    id: "henok-mebratie",
    name: "Henok Mebratie Mesfin",
    role: "Former Instructor (FMIE-BiT) & Manager",
    organization: "Lik3D Digital Manufacturing P.L.C. · BiT-BDU",
    date: "Official Letter",
    quote:
      "In 2020, he played an important engineering role in the development of a Portable Medical Oxygen Concentrator through a collaborative international project. He contributed to the mechanical design, system assembly, and testing of the device. In addition, Fasil independently designed and built a CNC PCB milling machine for campus prototyping. More importantly, he has proven that he can successfully design and implement electromechanical systems, even in resource-limited environments.",
    highlights: [
      "International Oxygen Concentrator design & testing",
      "Independent CNC PCB milling machine",
      "Delta-type 3D printer & medical sensors",
      "Delivery in resource-limited settings",
    ],
  },
];

export function certToPhoto(cert: CertificateRecord): ProjectPhoto {
  return {
    src: cert.src,
    alt: `${cert.title} — ${cert.issuer}`,
    caption: `${cert.title} (${cert.issuer}, ${cert.date}). ${cert.caption}`,
  };
}

export function getCertsByIds(ids: string[]): CertificateRecord[] {
  return ids
    .map((id) => certificates.find((c) => c.id === id))
    .filter((c): c is CertificateRecord => Boolean(c));
}
