import { Download, FileText } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { PROFILE } from "@/lib/data";

const RESUMES = [
  {
    title: "Full Stack Developer Resume",
    description:
      "React, Next.js, Node.js, Express, databases and full-stack projects — for SDE / Full Stack / Frontend / Backend roles.",
    href: PROFILE.resumeFullStack,
    file: "Shruti_Yadav_Resume_FullStack.pdf",
    tag: "Full Stack",
  },
  {
    title: "AI / ML Engineer Resume",
    description:
      "Machine learning, computer vision, LLM applications and multi-agent systems — for AI/ML and Generative AI roles.",
    href: PROFILE.resumeAiMl,
    file: "Shruti_Yadav_Resume_AI_ML.pdf",
    tag: "AI / ML",
  },
];

export default function ResumeSection() {
  return (
    <section id="resume" aria-label="Resume" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Resume"
          title="Two resumes, one for each track"
          subtitle="Pick the version that fits the role — both are the latest, verified copies."
        />
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {RESUMES.map((resume, i) => (
            <Reveal key={resume.title} delay={i * 0.08}>
              <article className="group flex h-full flex-col rounded-3xl border border-zinc-200/70 bg-white/60 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-xl hover:shadow-violet-500/10 sm:p-7 dark:border-white/10 dark:bg-white/5">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 text-violet-600 transition-transform group-hover:scale-110 dark:text-violet-300">
                  <FileText className="h-6 w-6" />
                </span>
                <span className="mb-2 inline-flex w-fit rounded-full bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-600 dark:text-violet-300">
                  {resume.tag}
                </span>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{resume.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {resume.description}
                </p>
                <div className="mt-6 flex gap-2">
                  <a
                    href={resume.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-zinc-300 px-4 py-2.5 text-sm font-semibold text-zinc-800 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-white/15 dark:text-zinc-100 dark:hover:text-violet-300"
                  >
                    View PDF
                  </a>
                  <a
                    href={resume.href}
                    download={resume.file}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-transform hover:scale-[1.02]"
                  >
                    <Download className="h-4 w-4" /> Download
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
