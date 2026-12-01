import { Briefcase, CalendarDays, IndianRupee, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { EXPERIENCE } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" aria-label="Professional experience" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Professional Experience"
          title="Two internships, two very different stacks"
          subtitle="Real production work — backend APIs at Edusaint, production React screens at TickYourList."
        />
        <div className="relative mx-auto max-w-3xl">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[19px] top-2 w-px bg-gradient-to-b from-violet-500 via-fuchsia-500 to-cyan-400 sm:left-[23px]"
          />
          <ol className="space-y-10">
            {EXPERIENCE.map((job, i) => (
              <li key={job.company} className="relative pl-14 sm:pl-16">
                <Reveal delay={i * 0.08}>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-violet-500/40 bg-white text-violet-600 shadow-md dark:bg-zinc-900 dark:text-violet-300 sm:h-12 sm:w-12"
                  >
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <article className="rounded-3xl border border-zinc-200/70 bg-white/60 p-6 backdrop-blur transition-all hover:border-violet-400/60 hover:shadow-xl hover:shadow-violet-500/10 sm:p-7 dark:border-white/10 dark:bg-white/5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{job.role}</h3>
                        <p className="mt-0.5 text-base font-semibold text-violet-600 dark:text-violet-300">
                          {job.company}
                        </p>
                      </div>
                      <span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-600 dark:text-violet-300">
                        Internship
                      </span>
                    </div>
                    <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-zinc-500 dark:text-zinc-400">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-4 w-4" /> {job.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4" /> {job.location}
                      </span>
                      {job.stipend ? (
                        <span className="inline-flex items-center gap-1.5">
                          <IndianRupee className="h-4 w-4" /> Stipend {job.stipend}
                        </span>
                      ) : null}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {job.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {job.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-zinc-200 px-2.5 py-1 text-[11px] font-medium text-zinc-600 dark:border-white/10 dark:text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
