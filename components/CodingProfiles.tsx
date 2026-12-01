import { ArrowUpRight, Code2 } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { CODING_PROFILES } from "@/lib/data";

export default function CodingProfiles() {
  return (
    <section id="coding" aria-label="Coding profiles" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Coding Profiles"
          title="The numbers behind the practice"
          subtitle="Competitive programming, verified — including the honest note that there is no live streak right now."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {CODING_PROFILES.map((profile, i) => (
            <Reveal key={profile.platform} delay={i * 0.06}>
              <article className="group flex h-full flex-col rounded-3xl border border-zinc-200/70 bg-white/60 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-xl hover:shadow-violet-500/10 sm:p-7 dark:border-white/10 dark:bg-white/5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 text-violet-600 dark:text-violet-300">
                      <Code2 className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-zinc-900 dark:text-white">{profile.platform}</h3>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">{profile.headline}</p>
                    </div>
                  </div>
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View Shruti's ${profile.platform} profile`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-white/10 dark:text-zinc-400 dark:hover:text-violet-300"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
                <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {profile.stats.map((stat) => (
                    <div
                      key={stat.label + stat.value}
                      className="rounded-2xl bg-zinc-100/80 px-3 py-2.5 dark:bg-white/5"
                    >
                      <dt className="text-[11px] font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                        {stat.label}
                      </dt>
                      <dd className="mt-0.5 text-base font-bold text-zinc-900 dark:text-white">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                {profile.note ? (
                  <p className="mt-4 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {profile.note}
                  </p>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
