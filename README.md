# Prashik Gondane — Generative AI Engineer Portfolio

Personal portfolio website built with React, TypeScript, Vite, and Tailwind CSS, showcasing autonomous agentic workflows, production RAG pipelines, experience, and open-source projects.

**Live URL (GitHub Pages):** https://prashikgondane.github.io/portfolio/

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS v4 + custom dark/light theme tokens
- **Animations & Icons:** Framer Motion, Lucide React

## Sections & Features

- **Hero & Interactive Pipeline Viewer:** Rotating role highlights and switchable architecture breakdowns for featured AI workflows.
- **Profile & Technical Stack:** Career summary, core focus areas, and categorized skills.
- **Projects & GitHub Repos:** Filterable project showcase across `AI / Agents`, `RAG`, `Full-Stack / Web`, and `ML / Data`.
- **Experience & Education:** Timeline covering software engineering internships and B.Tech in Information Technology.
- **Contact & Resume:** One-click email copy, `mailto:` contact form, social links, and resume PDF download.
- **Theme Toggle:** Persistent dark and light mode via `localStorage`.

## Project Structure

```text
├── .github/workflows/deploy.yml  # GitHub Pages CI/CD workflow
├── public/                       # Static assets (place PrashikGondane_Resume.pdf here)
├── src/
│   ├── components/               # Navbar, Hero, AboutSkills, Projects, Timeline, ContactFooter
│   ├── data/portfolio.ts         # Centralized profile, pipeline demos, skills, projects & timeline data
│   ├── App.tsx                   # Root layout and theme state
│   ├── index.css                 # Tailwind CSS import and theme variables
│   └── main.tsx                  # React entry point
├── index.html
├── package.json
└── vite.config.ts
```

## Local Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Lint the codebase
npm run lint

# Build for production (outputs to dist/)
npm run build

# Preview the production build locally
npm run preview
```

## Customization & Deployment

- Edit [src/data/portfolio.ts](src/data/portfolio.ts) to update profile details, projects, skills, experience, or education.
- Place `PrashikGondane_Resume.pdf` in `public/` to enable the resume download links.
- Pushes to `main` automatically build and deploy to GitHub Pages via [.github/workflows/deploy.yml](.github/workflows/deploy.yml) (ensure **Settings → Pages → Source** is set to **GitHub Actions**).
