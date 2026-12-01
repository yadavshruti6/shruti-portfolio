import { Award, BrainCircuit, Briefcase, Code2, Trophy, Zap } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { ACHIEVEMENTS } from "@/lib/data";

const ICONS: Record<string, typeof Award> = {
  Code2,
  Award,
  Zap,
  Briefcase,
  Trophy,
  BrainCircuit,
};

export default function Achievements() {
  return (
    <section id="achievements" aria-label="Achievements" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements"
          title="Results I'm proud of"
          subtitle="Milestones earned through consistent work — every one of them verifiable."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, i) => {
            const Icon = ICONS[item.icon] ?? Award;
            return (
              <Reveal key={item.title} delay={i * 0.06}>
                <article className="group h-full rounded-3xl border border-zinc-200/70 bg-white/60 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-xl hover:shadow-violet-500/10 dark:border-white/10 dark:bg-white/5">
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 text-violet-600 transition-transform group-hover:scale-110 dark:text-violet-300">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="text-lg font-bold leading-snug text-zinc-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.detail}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
