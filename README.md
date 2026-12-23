# Chandrajit Biswas — Developer Portfolio

> Personal portfolio website showcasing AI/ML pipelines, full-stack applications, education, skills, and hackathon projects.

[![Live Site](https://img.shields.io/badge/Live-chandrajitbiswascloud.github.io-blue)](https://chandrajitbiswascloud.github.io)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## Features

- **Hero & Animated Intro** — Bold display typography (`Kanit`), smooth Framer Motion reveals, and interactive magnetic call-to-action buttons.
- **About, Education & Experience** — Highlights B.Tech CSE @ Techno India University, BS Data Science @ IIT Madras, and AICTE-EduSkills AI-ML internship.
- **Skills Matrix** — Categorized stack covering Languages, Frameworks & Libraries, AI & Data Tools, and Developer Tools.
- **Projects Showcase** — Featured cards linking directly to repositories and live demos (FrontierAtlas, Toughshield.Ai, RelayMem, Fasal Doctor AI, AeroSense AI, and TRACETRU).
- **Activities & Achievements** — Hackathons, Hult Prize campus competition, Make Mania club membership, and competitive swimming.
- **Automated Deployment** — Built and deployed to GitHub Pages via GitHub Actions on every push to `main`.

---

## Build & Deploy Flow

```mermaid
flowchart LR
  DATA["src/data/portfolioData.ts"] --> COMP["React Components (src/components/)"]
  COMP --> BUILD["Vite Build (npm run build -> dist/)"]
  BUILD --> GHA[".github/workflows/deploy.yml"]
  GHA --> PAGES["GitHub Pages"]
```

---

## Tech Stack

- **Framework:** React 18, TypeScript
- **Build Tool:** Vite 5
- **Styling:** Tailwind CSS, PostCSS, Autoprefixer
- **Motion & Icons:** Framer Motion, Lucide React
- **Hosting:** GitHub Pages (GitHub Actions)

---

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD pipeline
├── index.html                     # Document shell and Google Fonts
├── src/
│   ├── App.tsx                    # Root layout composition
│   ├── main.tsx                   # React entrypoint
│   ├── index.css                  # Tailwind directives & global styles
│   ├── assets/                    # Static media assets
│   ├── components/                # UI sections and animation primitives
│   └── data/portfolioData.ts      # Centralized profile, skills & project data
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Local Development

```bash
git clone https://github.com/Chandrajitbiswascloud/Chandrajitbiswascloud.github.io.git
cd Chandrajitbiswascloud.github.io
npm install
npm run dev
```

### Build & Preview

```bash
npm run build
npm run preview
```

---

## Deployment

Pushing to the `main` branch triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which installs dependencies with `npm ci`, builds the production bundle to `./dist`, and deploys it to GitHub Pages.

---

## Links

- **Live Portfolio:** [chandrajitbiswascloud.github.io](https://chandrajitbiswascloud.github.io)
- **GitHub:** [github.com/Chandrajitbiswascloud](https://github.com/Chandrajitbiswascloud)
- **LinkedIn:** [linkedin.com/in/chandrajit-biswas-93a8b82b5](https://www.linkedin.com/in/chandrajit-biswas-93a8b82b5)

---

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
