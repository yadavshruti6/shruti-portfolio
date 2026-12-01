import Image from "next/image";
import { GraduationCap, MapPin, Sparkles, Users } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { PROFILE } from "@/lib/data";

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    title: "B.Tech ECE · IIIT Kota",
    text: "Class of 2027 · CGPA 7.85/10",
  },
  {
    icon: Sparkles,
    title: "887 LeetCode problems",
    text: "425 Medium · 125 Hard · Top 60.58% in contests",
  },
  {
    icon: Users,
    title: "Leadership on campus",
    text: "Event Executive at TechKnow Society and member of Incognito Club, IIIT Kota — organizing technical events for 100+ participants.",
  },
];

export default function About() {
  return (
    <section id="about" aria-label="About Shruti Yadav" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About"
          title="Engineer who ships, learns fast, and backs it up with code"
          subtitle="I'm a final-year B.Tech student at IIIT Kota who fell in love with building real things — products people can click, and models that actually predict something."
        />
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-zinc-200/70 shadow-xl dark:border-white/10">
              <Image
                src={PROFILE.photo}
                alt="Shruti Yadav — portrait"
                width={800}
                height={800}
                className="aspect-[4/3] w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 pt-14">
                <p className="flex items-center gap-1.5 text-sm font-medium text-white">
                  <MapPin className="h-4 w-4" /> India · Open to relocate · Remote-friendly
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              <p>
                I&apos;m <strong className="font-semibold text-zinc-900 dark:text-white">Shruti Yadav</strong>,
                a B.Tech Electronics &amp; Communication Engineering student at{" "}
                <strong className="font-semibold text-zinc-900 dark:text-white">IIIT Kota (2023–2027)</strong>{" "}
                with a CGPA of 7.85/10. My sweet spot is where full-stack engineering meets applied AI:
                I&apos;ve built a face-recognition attendance system, a drag-and-drop Kanban app, an ATS
                prototype, and a multi-agent research assistant — each one deployed or honestly labelled
                when it isn&apos;t.
              </p>
              <p>
                I&apos;ve completed two remote internships — backend work with Flask and MySQL at Edusaint,
                where I made APIs ~30% faster, and frontend work with React and Redux at TickYourList,
                shipping 10+ production screens. Alongside that, I&apos;ve solved{" "}
                <strong className="font-semibold text-zinc-900 dark:text-white">887 LeetCode problems</strong>{" "}
                (425 Medium, 125 Hard) and hold a contest rating of 1,455.
              </p>
              <p>
                Beyond code, I&apos;ve led on campus too — as Event Executive at the TechKnow Society
                (Technical Council), organizing technical events and workshops for 100+ participants, and
                as a member of the Incognito Club. I&apos;m available to join full-time immediately and
                I&apos;m looking for a team where I can keep shipping and keep learning.
              </p>
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-1">
              {HIGHLIGHTS.map((h) => (
                <li
                  key={h.title}
                  className="flex items-start gap-4 rounded-2xl border border-zinc-200/70 bg-white/60 p-4 backdrop-blur transition-colors hover:border-violet-400/60 dark:border-white/10 dark:bg-white/5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 text-violet-600 dark:text-violet-300">
                    <h.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-zinc-900 dark:text-white">{h.title}</span>
                    <span className="mt-0.5 block text-sm text-zinc-500 dark:text-zinc-400">{h.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
