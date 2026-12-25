# Kanishthika — Personal Portfolio

<p align="center">
  <img src="public/images/logo/logo.svg" alt="Kani Logo" width="64" height="64" />
</p>

<p align="center">
  <strong>Building with Code. Exploring with AI. Driven by Data.</strong><br/>
  Personal portfolio of <strong>K Kanishthika</strong> — B.Tech Computer Science and Engineering student at Amrita Vishwa Vidyapeetham, Coimbatore.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15.3.5-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/License-MIT-021541?style=flat-square" alt="License" />
</p>

---

## Overview

A clean, responsive, single-page developer portfolio designed around a light aesthetic (`#FFFFFF` / `#F0F0F0`) with deep navy (`#021541`) accents, smooth per-section scroll animations, interactive UI patterns, and static export support for both **Vercel** and **GitHub Pages**.

### Highlights

- **Custom Fixed Navigation:** Minimal `Kani` wordmark with scroll-spy active indicators, animated link underlines, smooth anchor scrolling, and a responsive mobile menu.
- **Unique Per-Section Animations:** Lightweight native `IntersectionObserver`-driven reveal choreography (`clip-up`, `blur-in`, `slide-left`, `slide-right`, `zoom-soft`, `flip-up`, `rise`) with `prefers-reduced-motion` and print-stylesheet support.
- **Swipeable Card Decks:** Interactive drag/swipe stacked photo and certificate decks with tilt physics, arrow controls, and a full-size click-to-preview lightbox (`Esc` to close).
- **Working Contact Form:** Web3Forms API integration wired directly to `kkanishthika1@gmail.com` with inline field validation, loading state, error handling, and a styled confirmation popup modal.
- **Official Vector Tech Icons:** 37 locally bundled SVG logos for reliable rendering offline and in static exports.

---

## Website Sections

| # | Section | Description |
| - | --- | --- |
| — | **Hero & Contact Bar** | Single-line intro, bold tagline, bio, live CTA buttons, framed portrait, email, phone, Google Drive resume, and GitHub / LinkedIn / Mail badges |
| `01` | **About Me** | Workspace visual, background & creative pursuits (*Bharathasree* classical dancer, Veena, chess, sketching), `Build / Explore / Collaborate` pillars, and languages (English, Tamil) |
| `02` | **Education** | Timeline covering Amrita Vishwa Vidyapeetham (`CGPA: 8.58`), Adithya International School (`CBSE - Class 12`, `90.0%`), and Little Angels English Higher Secondary School (`ICSE - Class 10`, `91.6%`) |
| `03` | **Technical Skills** | Categorized rows of compact icon cards across Programming Languages, Frontend, Backend & Databases, AI/ML & GenAI, Data Science & Analytics, Developer Tools & IDEs, and DevOps & Testing |
| `04` | **Projects** | 3-column showcase where hovering the image opens the **Live Demo** (`↗`) and clicking the title or arrow (`→`) opens the **GitHub Repository** |
| `05` | **Certifications** | Frameless testimonial-style carousel with credential thumbnails, summaries, pill-dot pagination, and direct credential links |
| `06` | **Achievements & Highlights** | HackfiniX 2026 (Top 8 Finalist) and Anokha 2026 (Student Coordinator) with overview, key learnings, and swipeable stacked card decks |
| `07` | **Contact Me** | Two-column form sending directly to `kkanishthika1@gmail.com` with confirmation popup modal and quick contact links |

---

## Featured Projects

| Project | Description | Live Demo | Source Code |
| --- | --- | --- | --- |
| **Schedula** | Intelligent scheduling system using greedy algorithms and backtracking to assign courses, faculty, and time slots while minimizing conflicts. | [Live Demo](https://schedula-ivory.vercel.app/login) | [GitHub](https://github.com/Kanishthika11/Schedula) |
| **Industrial Knowledge Intelligence Platform** | AI-powered platform transforming fragmented industrial documents into a unified knowledge system for retrieval and operational insights. | [Live Demo](https://industrial-knowledge-intelligences.vercel.app/) | [GitHub](https://github.com/Ravindranbit/industrial-knowledge-intelligence) |
| **SecureDocs** | Full-stack student document verification portal with encrypted handling, multi-factor authentication, and role-based access control. | [Live Demo](https://secure-document-verification-portal.vercel.app/) | [GitHub](https://github.com/Kanishthika11/Secure-Document-Verification-portal) |
| **NEXUS Foundry – Digital Twin** | Foundry optimization platform integrating Digital Twin technology, ML, and real-time data processing for manufacturing operations. | [Live Demo](https://nexus-foundry-frontend.onrender.com/) | [GitHub](https://github.com/NEXUSFoundry-Your-Foundry-Optimizer) |
| **Study Behavior Analytics** | End-to-end analytics pipeline and Tableau dashboard uncovering patterns in study habits, stress, performance, and digital tool usage. | [Tableau](https://public.tableau.com/app/profile/kanishthika.k/viz/ba_project_updated/Dashboard1?publish=yes) | [GitHub](https://github.com/JAY-cloudbuster/study_tools_survey) |
| **SurfaceGuard AI** | Deep learning defect segmentation using U-Net & EfficientNet-B3 ensembles for steel-strip images (`0.72065` public leaderboard score). | [HF Space](https://huggingface.co/spaces/KKanishthika/surfaceguard-ai) | [GitHub](https://github.com/Kanishthika11/dl-genai-project-26-t3) |

---

## Tech Stack

- **Framework:** Next.js 15 (`App Router`, Turbopack, static `output: "export"`)
- **UI & Language:** React 19, TypeScript 5
- **Styling:** Tailwind CSS v4, custom CSS keyframes & theme tokens
- **Fonts:** Bricolage Grotesque (`next/font/google`)
- **Contact Delivery:** Web3Forms API (`NEXT_PUBLIC_WEB3FORMS_KEY`)
- **Deployment:** Vercel / GitHub Pages (`.github/workflows/deploy.yml`)

---

## Project Structure

```text
portfolio-by-kani/
├── .github/workflows/deploy.yml     # GitHub Pages CI/CD workflow
├── public/
│   ├── data/
│   │   ├── page-data.json           # Contact bar & social links metadata
│   │   └── work-data.json           # Projects showcase metadata
│   └── images/
│       ├── achievements/            # HackfiniX 2026 & Anokha 2026 photos/certificates
│       ├── certificates/            # IIT Madras & Infosys Springboard thumbnails
│       ├── home/
│       │   ├── about-me/            # About section workspace photo
│       │   └── banner/              # Hero portrait
│       ├── icon/                    # Contact, social, and UI SVG icons
│       ├── logo/                    # Blue K brand icon
│       ├── skills/                  # 37 official tech stack SVG logos
│       └── work/                    # Project card screenshots
└── src/
    ├── app/
    │   ├── components/
    │   │   ├── home/
    │   │   │   ├── about-me/
    │   │   │   ├── achievements/
    │   │   │   ├── certifications/
    │   │   │   ├── contact/
    │   │   │   ├── education-skills/
    │   │   │   ├── experience-sec/
    │   │   │   ├── hero-section/
    │   │   │   └── latest-work/
    │   │   ├── layout/
    │   │   │   ├── footer/
    │   │   │   ├── header/
    │   │   │   └── logo/
    │   │   └── shared/
    │   │       └── ScrollReveal.tsx # Reusable IntersectionObserver reveal component
    │   ├── favicon.ico
    │   ├── globals.css
    │   ├── icon.svg
    │   ├── layout.tsx
    │   └── page.tsx
    └── utils/
        └── image.ts                 # basePath-aware asset helper
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (20 LTS recommended)
- **npm** 9+

### Run Locally

```bash
git clone https://github.com/Kanishthika11/portfolio-by-kani.git
cd portfolio-by-kani
npm install
cp .env.example .env.local
# Add your Web3Forms access key inside .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

This generates the static export inside `out/`. `next.config.ts` automatically sets `basePath` to `""` on Vercel and `"/portfolio-by-kani"` for GitHub Pages builds.

---

## Contact

- **Name:** K Kanishthika
- **Email:** [kkanishthika1@gmail.com](mailto:kkanishthika1@gmail.com)
- **Phone:** +91 6379873249
- **GitHub:** [github.com/Kanishthika11](https://github.com/Kanishthika11)
- **LinkedIn:** [linkedin.com/in/kanishthika-k-a9aba7300](https://www.linkedin.com/in/kanishthika-k-a9aba7300/)
- **Resume:** [View on Google Drive](https://drive.google.com/file/d/1dW4GqyqiYEmJ-H2TbKkcJGBQgiKPgc46/view?usp=sharing)
