import type { TimelineItem } from "../types/project";

export const timelineItems: TimelineItem[] = [
  {
    id: "exp-1",
    type: "experience",
    title: "Full-Stack Developer (Freelance & Capstone Projects)",
    organization: "Independent / Open Source",
    period: "2025 — Present",
    location: "Remote",
    description:
      "Designing, developing, and deploying end-to-end web applications using React, TypeScript, Node.js, PostgreSQL, and MongoDB.",
    highlights: [
      "Architected full-stack apps with JWT auth, payment flows, and real-time WebSocket communication.",
      "Focused on clean component architecture, responsive mobile-first layouts, and sub-second page loads.",
    ],
  },
  {
    id: "exp-2",
    type: "experience",
    title: "Web Development Intern",
    organization: "Digital Product Studio",
    period: "2024 — 2025",
    location: "Hybrid",
    description:
      "Collaborated with senior engineers to build reusable UI components, integrate REST APIs, and fix responsive layout bugs across client dashboards.",
    highlights: [
      "Translated Figma wireframes into accessible Tailwind CSS and TypeScript components.",
      "Reduced redundant API calls through debounced search inputs and structured state hooks.",
    ],
  },
  {
    id: "edu-1",
    type: "education",
    title: "Bachelor of Technology in Computer Science",
    organization: "University Institute of Technology",
    period: "2022 — 2026",
    location: "India",
    description:
      "Coursework in Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks, and Software Engineering.",
    highlights: [
      "Built 7 full-stack portfolio projects applying relational modeling, API security, and modern UI engineering.",
    ],
  },
  {
    id: "cert-1",
    type: "certification",
    title: "Full-Stack Web Development & Modern TypeScript",
    organization: "Verified Technical Training",
    period: "2024",
    location: "Online",
    description:
      "Completed hands-on training covering React state architecture, Node.js/Express APIs, PostgreSQL transactions, and cloud deployment.",
    highlights: [
      "Delivered capstone applications with automated validation, responsive QA, and production deployment.",
    ],
  },
];
