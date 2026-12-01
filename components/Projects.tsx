"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import {
  CheckCircle2,
  ExternalLink,
  Info,
  Layers,
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { PROJECTS, type ProjectCategory } from "@/lib/data";

const FILTERS: ("All" | ProjectCategory)[] = ["All", "Full Stack", "AI-ML", "Frontend"];

const FILTER_LABEL: Record<string, string> = {
  All: "All projects",
  "Full Stack": "Full Stack",
  "AI-ML": "AI-ML",
  Frontend: "Frontend",
};

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const visible = useMemo(
    () => (filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="projects" aria-label="Featured projects" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Six projects, each one real"
          subtitle="Every project below is a real repo with real code. Live links are shown only where the app is actually deployed — and where it isn't, I say so."
        />

        <Reveal>
          <div
            className="mb-10 flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Filter projects by category"
          >
            {FILTERS.map((f) => {
              const active = filter === f;
              const count = f === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={active}
                  data-filter={f}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all ${
                    active
                      ? "border-violet-500 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/25"
                      : "border-zinc-300 bg-white/60 text-zinc-700 hover:border-violet-400 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:text-violet-300"
                  }`}
                >
                  {FILTER_LABEL[f]}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold leading-none ${
                      active ? "bg-white/25 text-white" : "bg-zinc-200 text-zinc-600 dark:bg-white/10 dark:text-zinc-300"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.article
                layout
                key={project.title}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                data-project={project.title}
                className="group flex flex-col overflow-hidden rounded-3xl border border-zinc-200/70 bg-white/70 shadow-sm backdrop-blur transition-all hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-xl hover:shadow-violet-500/10 dark:border-white/10 dark:bg-white/5"
              >
                {project.screenshot ? (
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-zinc-200/70 dark:border-white/10">
                    <Image
                      src={project.screenshot}
                      alt={`Screenshot of ${project.title}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                      {project.category}
                    </span>
                    {project.status === "live" ? (
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" /> Live
                      </span>
                    ) : null}
                  </div>
                ) : (
                  <div className="relative flex aspect-[16/9] flex-col justify-center gap-3 border-b border-zinc-200/70 bg-gradient-to-br from-violet-500/15 via-fuchsia-500/10 to-cyan-400/15 p-6 dark:border-white/10">
                    <Layers className="h-8 w-8 text-violet-500 dark:text-violet-300" aria-hidden="true" />
                    <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                      Three-service architecture
                    </p>
                    <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      React frontend → Express API → Flask face service · InsightFace embeddings ·
                      JWT + bcrypt
                    </p>
                    <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                      {project.category}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-violet-600 dark:text-violet-300">
                    {project.tagline}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">Problem: </span>
                    {project.problem}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">Architecture: </span>
                    {project.architecture}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 rounded-xl bg-violet-500/5 p-3 text-sm leading-relaxed text-zinc-600 dark:bg-violet-500/10 dark:text-zinc-300">
                    <span className="font-semibold text-zinc-800 dark:text-zinc-100">My contribution: </span>
                    {project.contribution}
                  </p>

                  {project.metrics ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.metrics.map((m) => (
                        <span
                          key={m.label}
                          className="rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-700 dark:bg-white/10 dark:text-zinc-200"
                        >
                          {m.label}: {m.value}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-zinc-200 px-2.5 py-1 text-[11px] font-medium text-zinc-600 dark:border-white/10 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.statusNote ? (
                    <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-700 dark:text-amber-300">
                      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      {project.statusNote}
                    </p>
                  ) : null}

                  <div className="mt-auto flex gap-2 pt-5">
                    {project.repo ? (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-zinc-300 px-4 py-2.5 text-sm font-semibold text-zinc-800 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-white/15 dark:text-zinc-100 dark:hover:border-violet-400/60 dark:hover:text-violet-300"
                      >
                        <GithubIcon className="h-4 w-4" /> GitHub
                      </a>
                    ) : null}
                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-transform hover:scale-[1.02]"
                      >
                        <ExternalLink className="h-4 w-4" /> Live Demo
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
