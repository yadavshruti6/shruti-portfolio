import {
  BrainCircuit,
  Check,
  Layers,
  Rocket,
  Server,
  Sparkles,
} from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const FULLSTACK = [
  {
    icon: Layers,
    title: "Modern frontends",
    text: "React 18/19, Next.js 14, TypeScript, Tailwind CSS — with state that scales: Redux Toolkit + Saga, Zustand.",
  },
  {
    icon: Server,
    title: "APIs & backends",
    text: "Node.js + Express, Flask, FastAPI. REST endpoints, JWT auth, and query optimization that made real APIs ~30% faster.",
  },
  {
    icon: Rocket,
    title: "Ship & deploy",
    text: "Docker, CI/CD fundamentals, and live deployments on Render, Netlify and Vercel — with real health checks, not just HTTP 200.",
  },
];

const AIML = [
  {
    icon: BrainCircuit,
    title: "Real models, real metrics",
    text: "GradientBoosting churn prediction (ROC-AUC 0.8433), TF-IDF retrieval, and InsightFace embeddings — evaluated and reported honestly.",
  },
  {
    icon: Sparkles,
    title: "Generative AI & agents",
    text: "LangGraph StateGraph with Planner, Researcher, Summarizer and Critic agents; LLM applications with SSE progress streaming.",
  },
  {
    icon: Check,
    title: "Tested, not demoed",
    text: "21 passing tests for the RAG app, 35 for the multi-agent assistant — deterministic mode, no LLM key required.",
  },
];

function ExpertiseBlock({
  id,
  eyebrow,
  title,
  subtitle,
  items,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: { icon: typeof Layers; title: string; text: string }[];
}) {
  return (
    <section id={id} aria-label={title} className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <div className="grid gap-5 md:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <article className="group h-full rounded-3xl border border-zinc-200/70 bg-white/60 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-xl hover:shadow-violet-500/10 dark:border-white/10 dark:bg-white/5">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 text-violet-600 transition-transform group-hover:scale-110 dark:text-violet-300">
                  <item.icon className="h-6 w-6" />
                </span>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Expertise() {
  return (
    <>
      <ExpertiseBlock
        id="fullstack"
        eyebrow="Full Stack Expertise"
        title="End to end, frontend to database"
        subtitle="I don't just build screens or just build APIs — I own the whole slice, from the drag-and-drop interaction down to the Prisma schema."
        items={FULLSTACK}
      />
      <ExpertiseBlock
        id="ai-ml"
        eyebrow="AI / ML & Generative AI"
        title="Applied AI, measured honestly"
        subtitle="No inflated claims, no demo-only models. Every AI project here ships with real metrics, real tests, or a real deployed endpoint."
        items={AIML}
      />
    </>
  );
}
