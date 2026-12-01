"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Database,
  LayoutDashboard,
  Server,
  Wrench,
} from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { SKILL_CATEGORIES } from "@/lib/data";

const ICONS: Record<string, typeof Code2> = {
  Code2,
  LayoutDashboard,
  Server,
  Database,
  BrainCircuit,
  Wrench,
};

export default function Skills() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const category = SKILL_CATEGORIES[active];
  const Icon = ICONS[category.icon] ?? Code2;

  return (
    <section id="skills" aria-label="Technical skills" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="A toolkit built by shipping, not by listing"
          subtitle="Six areas, honestly levelled. Every skill here is one I've actually used in a project or an internship."
        />

        <Reveal>
          <div
            role="tablist"
            aria-label="Skill categories"
            className="mb-8 flex flex-wrap justify-center gap-2"
          >
            {SKILL_CATEGORIES.map((cat, i) => {
              const TabIcon = ICONS[cat.icon] ?? Code2;
              const selected = i === active;
              return (
                <button
                  key={cat.name}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(i)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all ${
                    selected
                      ? "border-violet-500 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/25"
                      : "border-zinc-300 bg-white/60 text-zinc-700 hover:border-violet-400 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:text-violet-300"
                  }`}
                >
                  <TabIcon className="h-4 w-4" />
                  {cat.name}
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal>
          <div className="mx-auto max-w-3xl rounded-3xl border border-zinc-200/70 bg-white/60 p-6 shadow-xl backdrop-blur sm:p-8 dark:border-white/10 dark:bg-white/5">
            <AnimatePresence mode="wait">
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -12 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mb-6 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 text-violet-600 dark:text-violet-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white">{category.name}</h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">{category.blurb}</p>
                  </div>
                </div>
                <ul className="space-y-5">
                  {category.skills.map((skill, i) => (
                    <li key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="font-medium text-zinc-800 dark:text-zinc-100">{skill.name}</span>
                        <span className="font-semibold text-violet-600 dark:text-violet-300">{skill.level}%</span>
                      </div>
                      <div
                        className="h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10"
                        role="progressbar"
                        aria-valuenow={skill.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${skill.name} proficiency ${skill.level} percent`}
                      >
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
