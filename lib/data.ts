// All facts here are verified only — never invent, never inflate.
// Source of truth: ~/workspace/portfolio-shruti-yadav/lib/data.ts (verified 1 Dec 2026).
// Never claim: AWS, Kubernetes, Go, Spring Boot, Django, Figma, Transformers,
// prompt engineering, a "350+ day streak", or "869 LeetCode".

export const PROFILE = {
  name: "Shruti Yadav",
  firstName: "Shruti",
  headline: "Full Stack Developer · AI/ML Engineer",
  tagline:
    "I build full-stack products and AI-powered systems — from drag-and-drop Kanban boards to multi-agent research assistants — and I back it up with 887 LeetCode problems solved.",
  location: "India",
  education: "B.Tech, Electronics & Communication Engineering — IIIT Kota, 2023–2027",
  cgpa: "7.85/10",
  email: "shrutiyadav7861@gmail.com",
  github: "https://github.com/yadavshruti6",
  linkedin: "https://www.linkedin.com/in/shruti-yadav-57108a2a3/",
  leetcode: "https://leetcode.com/u/shrutiyadav7533gmaicom/",
  codechef: "https://www.codechef.com/users/yadavshruti",
  codeforces: "https://codeforces.com/profile/Shzuty",
  hackerrank: "https://www.hackerrank.com/profile/yadavshruti",
  resumeFullStack: "/resume/Shruti_Yadav_Resume_FullStack.pdf",
  resumeAiMl: "/resume/Shruti_Yadav_Resume_AI_ML.pdf",
  photo: "/shruti-photo.jpg",
};

export const STATS = [
  { value: 887, suffix: "", label: "LeetCode problems solved" },
  { value: 425, suffix: "", label: "Medium problems solved" },
  { value: 125, suffix: "", label: "Hard problems solved" },
  { value: 2, suffix: "", label: "Internships completed" },
  { value: 6, suffix: "", label: "Featured projects shipped" },
  { value: 17, suffix: "", label: "LeetCode badges earned" },
];

export const TECH_TICKER = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express",
  "Python",
  "Flask",
  "FastAPI",
  "Tailwind CSS",
  "MongoDB",
  "PostgreSQL",
  "MySQL",
  "scikit-learn",
  "LangGraph",
  "Docker",
  "Git",
  "Prisma",
];

export type SkillCategory = {
  name: string;
  icon: string;
  blurb: string;
  skills: { name: string; level: number }[];
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: "Languages",
    icon: "Code2",
    blurb: "Strong foundations in systems and application languages.",
    skills: [
      { name: "C++", level: 92 },
      { name: "Python", level: 88 },
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 86 },
      { name: "Java", level: 78 },
      { name: "C", level: 84 },
      { name: "SQL", level: 86 },
      { name: "HTML5 / CSS3", level: 92 },
    ],
  },
  {
    name: "Frontend",
    icon: "LayoutDashboard",
    blurb: "Modern, accessible interfaces with state that stays sane.",
    skills: [
      { name: "React.js", level: 92 },
      { name: "Next.js", level: 88 },
      { name: "Redux Toolkit", level: 85 },
      { name: "Redux Saga", level: 82 },
      { name: "Zustand", level: 84 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Vite", level: 85 },
    ],
  },
  {
    name: "Backend",
    icon: "Server",
    blurb: "APIs that are fast, authenticated and well-tested.",
    skills: [
      { name: "Node.js", level: 88 },
      { name: "Express.js", level: 87 },
      { name: "Flask", level: 84 },
      { name: "FastAPI", level: 82 },
      { name: "REST APIs", level: 90 },
      { name: "JWT Authentication", level: 85 },
    ],
  },
  {
    name: "Databases",
    icon: "Database",
    blurb: "Relational, document and client-side storage.",
    skills: [
      { name: "MySQL", level: 86 },
      { name: "PostgreSQL", level: 82 },
      { name: "MongoDB", level: 84 },
      { name: "Prisma", level: 83 },
      { name: "IndexedDB / Dexie", level: 80 },
    ],
  },
  {
    name: "AI / ML",
    icon: "BrainCircuit",
    blurb: "Real models, real metrics — nothing demo-only.",
    skills: [
      { name: "scikit-learn", level: 88 },
      { name: "Face Recognition", level: 85 },
      { name: "InsightFace", level: 84 },
      { name: "Embeddings & Cosine Similarity", level: 85 },
      { name: "LLM Applications", level: 80 },
      { name: "Multi-Agent Systems", level: 78 },
      { name: "Computer Vision", level: 82 },
    ],
  },
  {
    name: "Tools & Deployment",
    icon: "Wrench",
    blurb: "Ship it, watch it, keep it green.",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Docker", level: 80 },
      { name: "Postman", level: 88 },
      { name: "Render", level: 84 },
      { name: "Netlify", level: 86 },
      { name: "Vercel", level: 86 },
      { name: "CI/CD fundamentals", level: 78 },
    ],
  },
];

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  stipend?: string;
  points: string[];
  tags: string[];
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Edusaint",
    role: "Flask Web Developer Intern",
    period: "Oct 2025 – Jan 2026",
    location: "Remote",
    stipend: "₹30,000/month",
    points: [
      "Built backend applications with Flask and MySQL.",
      "Designed and shipped 5+ REST API endpoints.",
      "Made APIs ~30% faster through query optimization and indexing.",
    ],
    tags: ["Flask", "Python", "MySQL", "REST APIs"],
  },
  {
    company: "TickYourList",
    role: "Frontend Developer Intern",
    period: "Jun – Sep 2025",
    location: "Remote",
    points: [
      "Built 10+ React screens for a production-facing product.",
      "State management with Redux Toolkit and Redux Saga, plus API integrations.",
      "Created forms and reusable UI components used across the app.",
    ],
    tags: ["React.js", "Redux Toolkit", "Redux Saga", "REST APIs"],
  },
];

export type ProjectCategory = "Full Stack" | "AI-ML" | "Frontend";

export type Project = {
  title: string;
  category: ProjectCategory;
  tagline: string;
  problem: string;
  architecture: string;
  features: string[];
  contribution: string;
  stack: string[];
  repo?: string;
  live?: string;
  screenshot?: string;
  status?: "live" | "not-deployed";
  statusNote?: string;
  metrics?: { label: string; value: string }[];
};

export const PROJECTS: Project[] = [
  {
    title: "Smart Attendance AI",
    category: "AI-ML",
    tagline: "Face-recognition attendance system",
    problem:
      "Manual attendance is slow, error-prone and easy to game. The goal: recognise every student in a classroom photo in one pass and record attendance automatically.",
    architecture:
      "React 18 + Vite frontend, Node/Express + Mongoose API, and a Python Flask face service (InsightFace buffalo_l, 512-dim embeddings, cosine-similarity threshold 0.5). JWT + bcrypt secure the API.",
    features: [
      "Single-face and multi-face recognition in one pass",
      "512-dim InsightFace embeddings with cosine matching",
      "Student, teacher and admin workflows with attendance records",
      "JWT + bcrypt authentication across the stack",
    ],
    contribution:
      "Designed the full three-service architecture and built the face-recognition pipeline end to end — embeddings, matching, and the Flask service.",
    stack: ["React 18", "Vite", "Express", "MongoDB", "Mongoose", "JWT", "Flask", "InsightFace", "OpenCV", "PyTorch"],
    repo: "https://github.com/yadavshruti6/Smart-Attendance-AI",
    status: "not-deployed",
    statusNote:
      "Not deployed by design — face-recognition data of real students must not sit on a public server.",
  },
  {
    title: "Trelloban",
    category: "Full Stack",
    tagline: "Kanban project management with drag-and-drop",
    problem:
      "Teams need a fast, visual way to track work across boards, lists and cards — without the bloat of enterprise tools.",
    architecture:
      "Next.js 14 + TypeScript frontend with dnd-kit drag-and-drop and Zustand state, backed by an Express + Prisma + MySQL API with persistent storage.",
    features: [
      "Drag-and-drop boards, lists and cards (dnd-kit)",
      "Boards, workspaces, labels and due dates",
      "Persistent data via Express + Prisma + MySQL",
      "Global state with Zustand; API tests in the repo",
    ],
    contribution:
      "Built the full product — frontend boards and drag-and-drop, the Prisma data model, and the Express API.",
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Zustand", "dnd-kit", "Express", "Prisma", "MySQL"],
    repo: "https://github.com/yadavshruti6/Trelloban-kanban-app",
    live: "https://clinquant-starship-7b9d1d.netlify.app",
    screenshot: "/screenshots/trelloban.png",
    status: "live",
  },
  {
    title: "NexusHire",
    category: "Frontend",
    tagline: "Applicant tracking system prototype",
    problem:
      "Recruiters juggle candidates across spreadsheets and inboxes. NexusHire prototypes a single place for candidates, pipelines and interview stages.",
    architecture:
      "React 19 + TypeScript + Vite SPA with Tailwind 4 and Radix/shadcn UI. Local-first persistence via Dexie over IndexedDB, with an MSW mock API layer and seeded data. React Hook Form + Zod for forms, Recharts for analytics.",
    features: [
      "Candidate profiles, stages, notes and search",
      "Jobs, pipelines and interview-stage workflows",
      "Data survives reloads (Dexie / IndexedDB)",
      "Recharts hiring analytics dashboard",
    ],
    contribution:
      "Designed and built the whole prototype — data model, local persistence, mock API, and every screen.",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind 4", "Dexie", "IndexedDB", "Radix / shadcn", "RHF + Zod", "Recharts", "MSW"],
    repo: "https://github.com/yadavshruti6/NexusHire",
    live: "https://nexus-hire-tawny.vercel.app",
    screenshot: "/screenshots/nexushire.png",
    status: "live",
    statusNote: "Mock data, frontend-only prototype.",
  },
  {
    title: "RAG Document Intelligence",
    category: "AI-ML",
    tagline: "Extractive Q&A over documents, with page citations",
    problem:
      "Answers from documents are only useful if you can check them. This app retrieves the exact passages behind every answer and cites the page each fact came from.",
    architecture:
      "FastAPI backend with TF-IDF retrieval and cosine similarity (scikit-learn) — no embeddings service needed. Extractive QA with page-level citations; optional Gemini generation when a key is set, with fallback to extractive.",
    features: [
      "Upload documents, ask questions, get cited answers",
      "TF-IDF + cosine retrieval (scikit-learn)",
      "Page-level citations for every fact",
      "Optional Gemini generation with extractive fallback",
    ],
    contribution:
      "Built the retrieval pipeline, citation logic and FastAPI service, plus the full test suite.",
    stack: ["FastAPI", "Python", "TF-IDF", "Cosine Similarity", "scikit-learn", "Extractive Q&A"],
    repo: "https://github.com/yadavshruti6/rag-doc-intelligence",
    live: "https://rag-doc-intelligence-of7e.onrender.com",
    screenshot: "/screenshots/rag-doc-intelligence.png",
    status: "live",
    metrics: [{ label: "Tests passed", value: "21 / 21" }],
  },
  {
    title: "Multi-Agent Research Assistant",
    category: "AI-ML",
    tagline: "LangGraph agents that research and write structured briefs",
    problem:
      "Good research briefs need planning, searching, summarising and a critical eye — four jobs. Four specialised agents do them in parallel, with live progress.",
    architecture:
      "LangGraph StateGraph with Planner, Researcher, Summarizer and Critic agents. DuckDuckGo and Wikipedia tools for live research; structured brief as the final output; real-time progress streamed via Server-Sent Events.",
    features: [
      "Planner → Researcher → Summarizer → Critic pipeline",
      "DuckDuckGo + Wikipedia live research tools",
      "Structured research briefs as output",
      "SSE live progress streaming",
    ],
    contribution:
      "Designed the agent graph, wired the tools and SSE streaming, and wrote the deterministic test suite.",
    stack: ["FastAPI", "LangGraph", "Python", "DuckDuckGo", "Wikipedia", "SSE"],
    repo: "https://github.com/yadavshruti6/multi-agent-research-assistant",
    live: "https://multi-agent-research-assistant-t9yn.onrender.com",
    screenshot: "/screenshots/multi-agent-research-assistant.png",
    status: "live",
    metrics: [{ label: "Tests passed", value: "35 / 35" }],
  },
  {
    title: "ChurnGuard ML Platform",
    category: "AI-ML",
    tagline: "Production churn prediction with a real trained model",
    problem:
      "Subscription businesses lose customers silently. ChurnGuard scores churn risk with a real trained model — single predictions, CSV batch scoring and a live dashboard.",
    architecture:
      "GradientBoosting model trained on the public IBM Telco Customer Churn dataset (7,043 rows), served by a FastAPI backend with SQLite persistence and a live scoring UI.",
    features: [
      "Single-customer churn prediction",
      "CSV batch scoring",
      "Live dashboard with model metrics",
      "FastAPI + SQLite persistence",
    ],
    contribution:
      "Trained and evaluated the model, built the FastAPI service and the scoring UI end to end.",
    stack: ["FastAPI", "Python", "scikit-learn", "GradientBoosting", "SQLite", "pandas"],
    repo: "https://github.com/yadavshruti6/churnguard-ml-platform",
    live: "https://churnguard-ml-platform.onrender.com",
    screenshot: "/screenshots/churnguard-ml-platform.png",
    status: "live",
    metrics: [
      { label: "Accuracy", value: "0.8062" },
      { label: "Precision", value: "0.6735" },
      { label: "Recall", value: "0.5241" },
      { label: "F1", value: "0.5895" },
      { label: "ROC-AUC", value: "0.8433" },
    ],
  },
];

export type CodingProfile = {
  platform: string;
  url: string;
  headline: string;
  stats: { label: string; value: string }[];
  note?: string;
};

export const CODING_PROFILES: CodingProfile[] = [
  {
    platform: "LeetCode",
    url: PROFILE.leetcode,
    headline: "887 problems solved",
    stats: [
      { label: "Easy", value: "337" },
      { label: "Medium", value: "425" },
      { label: "Hard", value: "125" },
      { label: "Contest rating", value: "1,455" },
      { label: "Top in contests", value: "60.58%" },
      { label: "Global ranking", value: "537,914" },
      { label: "Contests attended", value: "10" },
      { label: "Total active days", value: "310" },
      { label: "Profile ranking", value: "52,714" },
      { label: "Badges", value: "17" },
    ],
    note: "Max consecutive streak 44 days — no live streak. Acceptance 82.04%. Verified 1 Dec 2026.",
  },
  {
    platform: "CodeChef",
    url: PROFILE.codechef,
    headline: "1★ rated · 54 problems solved",
    stats: [
      { label: "Rating", value: "729" },
      { label: "Star", value: "1★" },
      { label: "Solved", value: "54" },
    ],
    note: "Rating 729 from Starters 222 (Jan 2026), in the 1-star band. Verified 1 Dec 2026.",
  },
  {
    platform: "Codeforces",
    url: PROFILE.codeforces,
    headline: "Rating 720 · Newbie",
    stats: [
      { label: "Rating", value: "720" },
      { label: "Rank", value: "Newbie" },
      { label: "Max rating", value: "720" },
    ],
    note: "Handle: Shzuty. Rating from the official Codeforces API. Verified 1 Dec 2026.",
  },
  {
    platform: "HackerRank",
    url: PROFILE.hackerrank,
    headline: "Verified skill badges",
    stats: [
      { label: "Verified badge", value: "C++" },
      { label: "Verified badge", value: "React" },
    ],
    note: "Gold and bronze badge tiers present. Verified 1 Dec 2026.",
  },
];

export const EDUCATION = [
  {
    school: "Indian Institute of Information Technology, Kota",
    degree: "B.Tech, Electronics & Communication Engineering",
    period: "2023 – 2027",
    detail: "CGPA 7.85/10",
  },
  {
    school: "St. Thomas School",
    degree: "Class XII",
    period: "2022",
    detail: "94.8%",
  },
  {
    school: "St. Thomas School",
    degree: "Class X",
    period: "2020",
    detail: "93.6%",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "887 LeetCode problems solved",
    detail: "337 Easy · 425 Medium · 125 Hard — contest rating 1,455, Top 60.58%.",
    icon: "Code2",
  },
  {
    title: "17 LeetCode badges",
    detail: "Earned across contests and milestones; 310 total active days.",
    icon: "Award",
  },
  {
    title: "APIs made ~30% faster",
    detail: "Query optimization and indexing during the Edusaint internship.",
    icon: "Zap",
  },
  {
    title: "Two internships, two stacks",
    detail: "Flask + MySQL backend at Edusaint; React + Redux at TickYourList.",
    icon: "Briefcase",
  },
  {
    title: "Wispr Flow Hackathon — Round 2",
    detail: "Solo entry: BoloFasal, a voice-first crop advisor in Hindi, Hinglish and English.",
    icon: "Trophy",
  },
  {
    title: "Real models, real metrics",
    detail: "ChurnGuard ships a trained GradientBoosting model (ROC-AUC 0.8433); RAG and multi-agent apps ship with 21 and 35 passing tests.",
    icon: "BrainCircuit",
  },
];

export type LeadershipItem = {
  role: string;
  organization: string;
  period: string;
  duration: string;
  description: string;
  skills: string[];
};

export const LEADERSHIP: LeadershipItem[] = [
  {
    role: "Event Executive",
    organization: "TechKnow Society (Technical Council), IIIT Kota",
    period: "Nov 2023 – May 2024",
    duration: "7 months",
    description:
      "Organized technical events and workshops for 100+ participants.",
    skills: ["Member Development", "Technical Coordination"],
  },
  {
    role: "Member",
    organization: "Incognito Club, IIIT Kota",
    period: "Oct 2023 – May 2024",
    duration: "8 months",
    description: "Assisted in planning and executing club events.",
    skills: ["Communication", "Teamwork"],
  },
];

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Leadership", href: "#leadership" },
  { label: "Education", href: "#education" },
  { label: "Coding", href: "#coding" },
  { label: "Achievements", href: "#achievements" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];
