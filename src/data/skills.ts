import type { SkillGroup } from "../types/project";

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "Accessible, responsive interfaces with strict type safety",
    skills: [
      "React",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "HTML5 & CSS3",
      "React Router",
      "Framer Motion",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    subtitle: "RESTful APIs, authentication, and real-time services",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "WebSockets / Socket.IO",
      "JWT Authentication",
      "Zod Validation",
    ],
  },
  {
    id: "database",
    title: "Database",
    subtitle: "Relational schema design, indexing, and document stores",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "Prisma ORM",
      "Mongoose",
      "SQL Queries & Indexing",
    ],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    subtitle: "Version control, bundling, testing, and cloud deployment",
    skills: [
      "Git & GitHub",
      "Vite",
      "Vercel",
      "Postman",
      "Docker (Basics)",
      "Figma",
      "VS Code",
    ],
  },
  {
    id: "learning",
    title: "Currently Learning",
    subtitle: "Deepening systems, testing, and full-stack architecture",
    skills: [
      "Next.js App Router",
      "Redis Caching",
      "Automated Testing (Vitest)",
      "CI/CD Pipelines",
    ],
  },
];
