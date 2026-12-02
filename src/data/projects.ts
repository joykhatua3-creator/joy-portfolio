import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: 1,
    title: "NovaCart Commerce",
    slug: "ecommerce-platform",
    description:
      "Full-stack e-commerce platform with JWT authentication, catalog search, persistent cart, Stripe checkout flow, and an admin inventory dashboard.",
    problem:
      "Small independent brands often struggle with bloated storefronts that suffer from slow product filtering, unreliable cart sync across devices, and manual order tracking.",
    solution:
      "Built a clean, API-driven storefront paired with a PostgreSQL relational schema, optimistic cart updates, webhook-verified payment processing, and role-protected admin analytics.",
    technicalDecisions: [
      "Used PostgreSQL transactions for inventory deduction during checkout to prevent overselling under concurrent requests.",
      "Separated public catalog queries from authenticated user mutations using Express middleware and Zod request validation.",
      "Implemented server-driven pagination and debounced query parameters for fast catalog filtering.",
    ],
    lessonsLearned: [
      "Idempotent payment webhooks are essential so network retries never create duplicate orders.",
      "Keeping cart state synchronized between localStorage for guests and the database on login improves conversion.",
    ],
    image: "/images/projects/ecommerce.webp",
    technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Stripe", "Tailwind CSS"],
    features: [
      "JWT authentication & role-based admin access",
      "Dynamic product search, category & price filtering",
      "Persistent shopping cart & order history",
      "Stripe checkout flow with webhook order confirmation",
      "Admin dashboard for products, stock & order status",
    ],
    category: "Full-Stack",
    github: "https://github.com/yourusername/novacart-commerce",
    liveDemo: "https://novacart-demo.vercel.app",
    featured: true,
    role: "Full-Stack Developer",
    timeline: "4 weeks",
  },
  {
    id: 2,
    title: "TaskFlow Workspace",
    slug: "taskflow",
    description:
      "Collaborative task management application featuring Kanban drag-and-drop workflows, sprint filtering, role permissions, and real-time progress metrics.",
    problem:
      "Engineering and student teams need lightweight sprint tracking without the steep onboarding and latency of enterprise project suites.",
    solution:
      "Designed an intuitive Kanban board and list workspace with optimistic drag-and-drop column transitions, RESTful CRUD endpoints, and visual completion summaries.",
    technicalDecisions: [
      "Modeled task ordering with fractional indexing so drag-and-drop reordering updates a single row instead of rewriting entire lists.",
      "Built optimistic UI state with automatic rollback if an API mutation fails.",
      "Structured reusable filter hooks to slice tasks by priority, assignee, and due date without extra round-trips.",
    ],
    lessonsLearned: [
      "Keyboard-accessible drag-and-drop and clear focus outlines make productivity apps dramatically faster for power users.",
      "Optimistic updates require careful state reconciliation when multiple filters are active.",
    ],
    image: "/images/projects/task-app.webp",
    technologies: ["React", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS", "REST API"],
    features: [
      "User authentication & workspace membership",
      "Kanban board with drag-and-drop status transitions",
      "Task creation, labels, priorities & due dates",
      "Multi-criteria filtering & instant search",
      "Sprint progress & workload summary dashboard",
    ],
    category: "Full-Stack",
    github: "https://github.com/yourusername/taskflow-workspace",
    liveDemo: "https://taskflow-demo.vercel.app",
    featured: true,
    role: "Full-Stack Developer",
    timeline: "3 weeks",
  },
  {
    id: 3,
    title: "PulseChat Live",
    slug: "realtime-chat-app",
    description:
      "Real-time messaging platform powered by WebSockets with private channels, typing indicators, presence status, and persistent message history.",
    problem:
      "Polling-based chat interfaces waste bandwidth, introduce noticeable message lag, and fail to communicate live presence accurately.",
    solution:
      "Engineered a Socket.IO event architecture backed by MongoDB message persistence and Redis-ready room broadcasts for sub-100ms message delivery.",
    technicalDecisions: [
      "Authenticated WebSocket handshakes using signed JWT tokens before joining room subscriptions.",
      "Implemented cursor-based message pagination so scrolling older conversations stays smooth.",
      "Debounced typing events on the client to avoid flooding the socket server during rapid typing.",
    ],
    lessonsLearned: [
      "Graceful reconnection handling and unread state syncing are critical on unstable mobile networks.",
      "Separating socket event handlers from business logic keeps real-time servers testable.",
    ],
    image: "/images/projects/chat-app.webp",
    technologies: ["React", "TypeScript", "Socket.IO", "Node.js", "MongoDB", "Tailwind CSS"],
    features: [
      "Real-time bidirectional messaging via WebSockets",
      "Direct messages and topic-based group channels",
      "Live online presence & typing indicators",
      "Persistent searchable chat history",
      "Secure session auth & unread counters",
    ],
    category: "Real-Time",
    github: "https://github.com/yourusername/pulsechat-live",
    liveDemo: "https://pulsechat-demo.vercel.app",
    featured: true,
    role: "Full-Stack Developer",
    timeline: "3 weeks",
  },
  {
    id: 4,
    title: "HireBridge Job Portal",
    slug: "job-portal",
    description:
      "Two-sided recruitment platform connecting candidates and employers with multi-facet search, role-based dashboards, and application tracking.",
    problem:
      "Early-career developers and boutique companies lose track of applications across fragmented spreadsheets and email threads.",
    solution:
      "Created separate candidate and recruiter portals sharing a unified job indexing API, saved listings, resume upload links, and stage status pipelines.",
    technicalDecisions: [
      "Enforced strict role-based route guards on both the React router and Express API controllers.",
      "Indexed job titles, skills, and locations in PostgreSQL for fast compound filter queries.",
    ],
    lessonsLearned: [
      "Clear status feedback on application submission builds trust with candidates.",
      "Sharing TypeScript request/response interfaces cuts integration bugs between frontend and backend.",
    ],
    image: "/images/projects/job-portal.webp",
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    features: [
      "Multi-filter search by role, stack, remote & salary",
      "Candidate and Recruiter role-based dashboards",
      "One-click application tracking & status updates",
      "Saved jobs bookmarking & company profiles",
    ],
    category: "Full-Stack",
    github: "https://github.com/yourusername/hirebridge-portal",
    liveDemo: "https://hirebridge-demo.vercel.app",
    featured: false,
    role: "Full-Stack Developer",
    timeline: "2 weeks",
  },
  {
    id: 5,
    title: "LedgerFlow Expense Tracker",
    slug: "expense-tracker",
    description:
      "Personal finance and cashflow tracker with categorized transactions, monthly budget limits, CSV export, and interactive spending analytics.",
    problem:
      "Generic banking apps bury recurring category trends and make it tedious to measure monthly savings targets at a glance.",
    solution:
      "Built an analytics-focused interface with clean SVG data visualizations, instant transaction categorization, and budget threshold alerts.",
    technicalDecisions: [
      "Normalized currency amounts as integer cents in storage to eliminate floating-point rounding drift.",
      "Memoized aggregation selectors for monthly breakdowns and category summaries.",
    ],
    lessonsLearned: [
      "Financial tools demand unambiguous formatting, keyboard-friendly entry, and reliable undo/edit flows.",
    ],
    image: "/images/projects/expense-tracker.webp",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    features: [
      "Income & expense transaction ledger with tags",
      "Interactive monthly spending & savings charts",
      "Category budget progress indicators",
      "Filterable history & CSV export",
    ],
    category: "Frontend & Analytics",
    github: "https://github.com/yourusername/ledgerflow-tracker",
    liveDemo: "https://ledgerflow-demo.vercel.app",
    featured: false,
    role: "Full-Stack Developer",
    timeline: "2 weeks",
  },
  {
    id: 6,
    title: "InkStack Blog & CMS",
    slug: "blog-cms",
    description:
      "Developer-focused publishing platform with Markdown/rich-text authoring, draft workflows, tag taxonomy, SEO metadata, and an admin CRUD studio.",
    problem:
      "Technical writers often want the editorial control of a custom CMS with fast static-like reading speeds and clean code block rendering.",
    solution:
      "Implemented a decoupled publishing API with draft/published states, slug generation, sanitized Markdown rendering, and an admin editorial console.",
    technicalDecisions: [
      "Sanitized rendered HTML output strictly on the server and client to prevent XSS in rich-text content.",
      "Generated canonical slugs and Open Graph metadata per article for clean link previews.",
    ],
    lessonsLearned: [
      "Auto-saving article drafts locally prevents accidental content loss during long writing sessions.",
    ],
    image: "/images/projects/blog-cms.webp",
    technologies: ["React", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"],
    features: [
      "Rich-text / Markdown editor with live preview",
      "Draft, schedule, and publish admin CRUD workflow",
      "Tag filtering, reading time & SEO metadata",
      "Responsive distraction-free reader view",
    ],
    category: "Full-Stack",
    github: "https://github.com/yourusername/inkstack-cms",
    liveDemo: "https://inkstack-demo.vercel.app",
    featured: false,
    role: "Full-Stack Developer",
    timeline: "2 weeks",
  },
  {
    id: 7,
    title: "SlotEase Booking Platform",
    slug: "booking-app",
    description:
      "Appointment and service reservation system with real-time slot availability, timezone-aware scheduling, conflict prevention, and booking confirmations.",
    problem:
      "Service providers face double-bookings and back-and-forth messaging when managing client appointments manually.",
    solution:
      "Developed a slot availability engine that checks buffer rules and existing reservations atomically before confirming bookings.",
    technicalDecisions: [
      "Stored all timestamps in UTC in PostgreSQL and formatted display slots using the visitor's local timezone.",
      "Added database exclusion constraints and server-side validation to prevent overlapping reservations.",
    ],
    lessonsLearned: [
      "Timezone edge cases and daylight saving transitions must be tested explicitly with deterministic date fixtures.",
    ],
    image: "/images/projects/booking-app.webp",
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    features: [
      "Real-time calendar & open time-slot selection",
      "Conflict-free reservation validation",
      "Timezone-aware scheduling & reschedule flow",
      "Provider availability & booking management view",
    ],
    category: "Real-Time",
    github: "https://github.com/yourusername/slotease-booking",
    liveDemo: "https://slotease-demo.vercel.app",
    featured: false,
    role: "Full-Stack Developer",
    timeline: "2 weeks",
  },
];
