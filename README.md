# Sumit Upadhyay — Personal Portfolio

Personal portfolio website for **Sumit Upadhyay**, final-year (6th semester) **Diploma in Computer Science & Engineering** student at **R&D Polytechnic College**.

Built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **lucide-react**.

## Features

- **Full-Viewport Hero** — Sunlit meadow and cherry-blossom backdrop with slow Ken Burns motion, subtle pointer parallax, falling petals `<canvas>` overlay (respects `prefers-reduced-motion`), glassmorphic navigation bar, and staggered entrance animations.
- **Responsive Navigation** — Desktop glass pill bar and mobile slide-down menu below `900px`.
- **About & Academic Profile** — Bio, academic details strip, and one-click email copy (`sumitup383@gmail.com`).
- **Projects Showcase** — Interactive category filtering (`All Work`, `Python & Flask`, `Web Apps`, `AI & Security`, `Academic`, `Tools`) and detail preview modal with ESC/backdrop dismissal:
  - **Lost and Found Management System** (Python, Flask, SQLAlchemy, SQLite)
  - **BookNest – Online Bookstore** (HTML5, CSS3, JavaScript, Responsive UI)
  - **CyberGuard AI – AI Chatbot** (Botpress, AI Chatbot, Cybersecurity)
  - **Campus Notes & Attendance Portal**
  - **Algorithm Visualizer Studio**
  - **Student Budget Ledger**
  - **Polytechnic Notice & Event Board**
- **Certifications** — Python Programming (`3 Months`, `Programming / Technical Training`) card ready to display and lightbox-preview an actual certificate image when added.
- **Skills & Education** — Technical stack grouped by languages, web craft, backend/databases/tools, and core CSE subjects alongside the 1st–6th semester diploma timeline.
- **Contact Form** — Validated client-side contact form with inline confirmation and direct email copy.

## Folder Structure

```text
.
├── .env.example
├── .gitignore
├── README.md
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── assets/
    │   └── images/
    │       ├── about_studio_desk_1798132029055.jpg
    │       ├── hero_skybloom_meadow_1798132027064.jpg
    │       ├── project_algo_visualizer_1798132030090.jpg
    │       ├── project_booknest_bookstore_1798132957806.jpg
    │       ├── project_campus_portal_1798132028505.jpg
    │       ├── project_cyberguard_ai_1798132958474.jpg
    │       ├── project_event_board_1798132028095.jpg
    │       ├── project_expense_tracker_1798132028705.jpg
    │       └── project_lost_and_found_1798132957811.jpg
    ├── components/
    │   ├── CertificateModal.tsx
    │   ├── HeroSection.tsx
    │   ├── PetalCanvas.tsx
    │   ├── PortfolioSections.tsx
    │   ├── ProjectModal.tsx
    │   └── QuickIntroModal.tsx
    └── data/
        └── portfolioData.ts
```

## Getting Started Locally

### Prerequisites

- **Node.js** `18+` (recommended `20+`)
- **npm** `9+`

### Installation & Run

```bash
# 1. Install dependencies
npm install

# 2. Start the local development server (http://localhost:3000)
npm run dev
```

### Build & Preview Production Bundle

```bash
# Type-check with TypeScript
npm run lint

# Build production assets into dist/
npm run build

# Preview the production build locally
npm run preview
```

## Updating Links & Certificate Image

All portfolio content lives in `src/data/portfolioData.ts`:

- **Project Links**: Add `githubUrl` and/or `liveDemoUrl` to any item in `PROJECTS`. The **GitHub** and **Live Demo** buttons appear automatically only when real URLs are provided.
- **Certificate Image**: Save your actual scanned certificate image inside `src/assets/images/` and set `imageUrl` (and optional `imageAlt` / `verificationUrl`) on the matching item in `CERTIFICATIONS`.

## Environment Variables

No API keys are required to run this frontend portfolio. `.env.example` contains placeholder keys inherited from the workspace template; actual `.env*` files are excluded from Git via `.gitignore`.
