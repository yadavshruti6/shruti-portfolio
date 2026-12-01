import { CalendarDays, Clock3, Megaphone, Users } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { LEADERSHIP } from "@/lib/data";

export default function Leadership() {
  return (
    <section id="leadership" aria-label="Leadership and clubs" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Leadership & Clubs"
          title="Leading beyond the classroom"
          subtitle="Campus leadership at IIIT Kota — organizing technical events and running club activities alongside the degree."
        />
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {LEADERSHIP.map((item, i) => (
            <Reveal key={item.role + item.organization} delay={i * 0.08}>
              <article className="group flex h-full flex-col rounded-3xl border border-zinc-200/70 bg-white/60 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-xl hover:shadow-violet-500/10 sm:p-7 dark:border-white/10 dark:bg-white/5">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 text-violet-600 transition-transform group-hover:scale-110 dark:text-violet-300">
                  {i === 0 ? <Megaphone className="h-6 w-6" /> : <Users className="h-6 w-6" />}
                </span>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{item.role}</h3>
                <p className="mt-1 text-sm font-semibold text-violet-600 dark:text-violet-300">
                  {item.organization}
                </p>
                <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-zinc-500 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-4 w-4" /> {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 className="h-4 w-4" /> {item.duration}
                  </span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {item.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-zinc-200 px-2.5 py-1 text-[11px] font-medium text-zinc-600 dark:border-white/10 dark:text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
