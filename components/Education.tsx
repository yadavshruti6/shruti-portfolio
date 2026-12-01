import { GraduationCap, School } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { EDUCATION } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" aria-label="Education" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Learning, from school to IIIT Kota"
        />
        <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-3">
          {EDUCATION.map((edu, i) => (
            <Reveal key={edu.degree + edu.period} delay={i * 0.08}>
              <article className="group h-full rounded-3xl border border-zinc-200/70 bg-white/60 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-xl hover:shadow-violet-500/10 dark:border-white/10 dark:bg-white/5">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 text-violet-600 transition-transform group-hover:scale-110 dark:text-violet-300">
                  {i === 0 ? <GraduationCap className="h-6 w-6" /> : <School className="h-6 w-6" />}
                </span>
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {edu.period}
                </p>
                <h3 className="mt-1.5 text-lg font-bold leading-snug text-zinc-900 dark:text-white">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{edu.school}</p>
                <p className="mt-3 inline-block rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3 py-1 text-xs font-bold text-white">
                  {edu.detail}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
