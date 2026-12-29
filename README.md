# Fasil Tariku Wondafrash — Personal Portfolio

A minimalist, tactile personal portfolio for **Fasil Tariku Wondafrash** — Lab Supervisor @ SiT (Addis Ababa), Electromechanical Engineer & Medical Device Innovator.

Built with **Next.js (App Router)**, **TypeScript (strict mode)**, **Tailwind CSS v4**, **Framer Motion**, **Lenis**, and **Lucide React**.

---

## Development & Verification

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run lint       # eslint .
npm run build      # production build
```

---

## Drop-in Asset Swap Guide

The site automatically detects optional photos and your CV PDF (`src/lib/assets.ts`). Until files are placed, visitors see clean architectural SVG blueprints and a printable `/cv` resume — zero broken images, zero developer warnings.

### 1. Portrait Photo
Drop your portrait image here (4:5 aspect ratio recommended):
```
public/images/fasil-portrait.jpg
```
Alternatively, set `profileImageUrl` in [`src/data/portfolio.ts`](src/data/portfolio.ts) to a stable public URL (local file always takes priority; avoid expiring `media.licdn.com` links).

### 2. Project Photographs (Chapter 1 — Built & Deployed)
Replace any project's custom SVG schematic by dropping a 4:3 photo at the matching path:

| Project | File Path |
| --- | --- |
| 01 — Portable Medical Oxygen Concentrator (OVSI) | `public/images/projects/oxygen-concentrator.jpg` |
| 02 — COVID-19 Rapid PPE Manufacturing Response | `public/images/projects/covid-ppe.jpg` |
| 03 — Accessible Medical & Assistive Device Suite | `public/images/projects/assistive-suite.jpg` |
| 04 — Local-Material CNC PCB Milling Machine | `public/images/projects/cnc-pcb-mill.jpg` |
| 05 — Delta-Type 3D Printer | `public/images/projects/delta-printer.jpg` |
| 06 — Turbo Ventilator Project (Nifas Green Energy) | `public/images/projects/turbo-ventilator.jpg` |

### 3. Curriculum Vitae (Two-Tier Automatic UX)
- **Primary PDF download:** Drop your PDF at:
  ```
  public/cv/Fasil-Tariku-CV.pdf
  ```
  The **Download CV** button sends a lightweight `HEAD` check and triggers an immediate PDF download as soon as this file exists.
- **Automatic Printable Fallback (`/cv`):** When no PDF is present, the button smoothly opens `/cv` — a clean, print-styled structured resume with a one-click **Print / Save as PDF** button.

### 4. Certificates Archive Link
Open [`src/data/portfolio.ts`](src/data/portfolio.ts) and paste your public certificates URL:
```ts
export const CERTIFICATES_URL = "https://your-link-here";
```
When left empty (`""`), the archive button stays cleanly hidden on the live site.

---

## Managing the Engineering Trajectory Timeline

All trajectory chapters live in [`src/data/portfolio.ts`](src/data/portfolio.ts):

- **Chapter 1 (`projects`, `stage: "built"`):** Deployed hardware with floating blueprint previews and full spec drawer.
- **Chapter 2 (`currentProjects`, `stage: "building"`):** Active SiT lab builds with progress bars and expandable lab notes.
- **Chapter 3 (`futurePathway`, `stage: "future"`):** Low-transparency horizon roadmap cards.

To advance any work item along your trajectory, move its entry from `futurePathway` → `currentProjects` (`stage: "building"`) → `projects` (`stage: "built"`).

---

## Lab Dispatches & Admin Composer (Supabase)

The site includes a live project news & updates system:

- **Public preview:** `#updates` section on the homepage (latest 3 published dispatches)
- **Full archive:** `/updates` (category filters + search)
- **Read-only JSON API:** `GET /api/dispatches` (supports `?category=`, `?project_id=`, `?limit=`)
- **Private composer:** `/admin` (password-protected browser editor with photo uploads, pin-to-top, draft/publish toggles, and live card preview)

Before Supabase is connected, the public site displays starter updates with zero errors. To activate live posting:

1. Create a free project on [Supabase](https://supabase.com) and run [`supabase/schema.sql`](supabase/schema.sql) in **SQL Editor** (update `admin_emails` if you want a different login email).
2. In **Authentication → Users**, create your admin account with that email and a strong password. *(Keep public email signups disabled for extra security.)*
3. Copy `.env.example` to `.env.local` (and add the same keys in your hosting dashboard):
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR-ANON-KEY
   ```
4. Restart or redeploy, then visit `/admin` to sign in and publish updates live.
