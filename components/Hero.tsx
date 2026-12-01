"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  Download,
  MapPin,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { PROFILE, STATS, TECH_TICKER } from "@/lib/data";

function CountUp({ value, suffix }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const start = performance.now();
    const duration = 1400;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduce]);

  return (
    <span ref={ref}>
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-24"
      aria-label="Introduction"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1.5 text-xs font-semibold text-violet-600 dark:text-violet-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available for full-time roles — joining immediately
            </p>

            <h1 className="text-[2.9rem] font-extrabold leading-[1.02] tracking-tight text-zinc-900 sm:text-6xl lg:text-7xl dark:text-white">
              Hi, I&apos;m{" "}
              <span className="text-gradient">Shruti&nbsp;Yadav</span>
            </h1>

            <p className="mt-5 text-xl font-semibold text-zinc-800 sm:text-2xl dark:text-zinc-100">
              Full Stack Developer <span className="text-violet-500">·</span>{" "}
              AI/ML Engineer
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
              {PROFILE.tagline}
            </p>

            <p className="mt-4 flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400">
              <MapPin className="h-4 w-4" />
              {PROFILE.location} · {PROFILE.education}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-violet-500/30 transition-all hover:scale-[1.03] hover:shadow-violet-500/40"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={PROFILE.resumeFullStack}
                download
                className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white/70 px-6 py-3 text-sm font-semibold text-zinc-800 backdrop-blur transition-all hover:border-violet-400 hover:text-violet-600 dark:border-white/15 dark:bg-white/5 dark:text-zinc-100 dark:hover:border-violet-400/60 dark:hover:text-violet-300"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Shruti Yadav on GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 bg-white/70 text-zinc-700 backdrop-blur transition-all hover:border-violet-400 hover:text-violet-600 dark:border-white/15 dark:bg-white/5 dark:text-zinc-200 dark:hover:text-violet-300"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Shruti Yadav on LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 bg-white/70 text-zinc-700 backdrop-blur transition-all hover:border-violet-400 hover:text-violet-600 dark:border-white/15 dark:bg-white/5 dark:text-zinc-200 dark:hover:text-violet-300"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-zinc-200/80 pt-8 sm:grid-cols-3 dark:border-white/10">
              {STATS.slice(0, 3).map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </dd>
                  <dd className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    {s.label}
                  </dd>
                </div>
              ))}
              <div>
                <dt className="sr-only">CGPA</dt>
                <dd className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                  7.85<span className="text-lg text-zinc-400">/10</span>
                </dd>
                <dd className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  CGPA · IIIT Kota
                </dd>
              </div>
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-sm lg:max-w-none"
          >
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-violet-500/40 via-fuchsia-500/30 to-cyan-400/40 blur-2xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/20 shadow-2xl shadow-violet-500/20 dark:border-white/10">
              <Image
                src={PROFILE.photo}
                alt="Portrait of Shruti Yadav"
                width={900}
                height={900}
                priority
                className="aspect-square w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-5 pt-16">
                <p className="text-sm font-semibold text-white">Shruti Yadav</p>
                <p className="text-xs text-zinc-300">
                  B.Tech ECE · IIIT Kota · Class of 2027
                </p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-3 rounded-2xl border border-zinc-200/70 bg-white/90 px-4 py-3 shadow-xl backdrop-blur sm:-left-6 dark:border-white/10 dark:bg-zinc-900/90">
              <p className="text-lg font-extrabold leading-none text-zinc-900 dark:text-white">
                1,455
              </p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                LeetCode contest rating · Top 60.58%
              </p>
            </div>
            <div className="absolute -right-2 -top-4 rounded-2xl border border-zinc-200/70 bg-white/90 px-4 py-3 shadow-xl backdrop-blur sm:-right-5 dark:border-white/10 dark:bg-zinc-900/90">
              <p className="text-lg font-extrabold leading-none text-zinc-900 dark:text-white">
                2 internships
              </p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Edusaint · TickYourList
              </p>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 flex justify-center lg:mt-20">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 text-zinc-500 transition-colors hover:border-violet-400 hover:text-violet-500 dark:border-white/15 dark:text-zinc-400"
          >
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>

      {/* Tech ticker */}
      <div className="ticker-mask mt-14 overflow-hidden border-y border-zinc-200/70 py-4 dark:border-white/10" aria-label="Technologies I work with">
        <div className="animate-ticker flex w-max items-center gap-10">
          {[...TECH_TICKER, ...TECH_TICKER].map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="flex items-center gap-10 whitespace-nowrap text-sm font-semibold tracking-wide text-zinc-500 dark:text-zinc-400"
              aria-hidden={i >= TECH_TICKER.length}
            >
              {tech}
              <span className="text-violet-500" aria-hidden="true">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
