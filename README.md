# DEVFOLIO — Full-Stack Developer Portfolio

A clean, responsive, dark-navy & emerald developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **React Router**, **Framer Motion**, and **Lucide React**.

## Features

- **Responsive Navigation**: Sticky navbar with active section highlighting, smooth scrolling, and mobile drawer menu.
- **Hero & About**: Clear developer positioning, resume download CTA, social links, and concise bio.
- **Skills Matrix**: Grouped skills across Frontend, Backend, Database, Tools & Workflow, and Currently Learning.
- **7-Project Showcase**: 3 featured case studies + 4 additional projects with category filtering (`All`, `Full-Stack`, `Real-Time`, `Frontend & Analytics`).
- **Project Case Studies**: Dedicated `/projects/:slug` pages detailing problem, solution, features, technical decisions, and lessons learned.
- **Experience & Education Timeline**: Chronological overview of work, education, and certifications.
- **Contact Form**: Client-side validation, anti-spam honeypot field, and Formspree integration (`VITE_FORMSPREE_ENDPOINT`).

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- React Router
- Framer Motion
- Lucide React

## Getting Started

```bash
npm install
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

## Customization

- Update project data in `src/data/projects.ts`
- Update skills in `src/data/skills.ts`
- Update timeline entries in `src/data/experience.ts`
- Replace `public/resume.pdf` and images in `public/images/` with your own assets
- Optional: set `VITE_FORMSPREE_ENDPOINT` in `.env` for live contact form delivery
