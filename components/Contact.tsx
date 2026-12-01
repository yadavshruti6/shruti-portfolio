"use client";

import { useState } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { PROFILE } from "@/lib/data";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // Clipboard API unavailable — fall back to selecting via a temporary input.
      const input = document.createElement("input");
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Hello Shruti${name ? ` — ${name}` : ""}`
  )}&body=${encodeURIComponent(
    message ? `${message}\n\n— ${name || "A visitor from your portfolio"}` : ""
  )}`;

  return (
    <section id="contact" aria-label="Contact" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          subtitle="I'm available for full-time roles and joining immediately. Write me a message — it opens in your email app, ready to send."
        />
        <Reveal>
          <div className="mx-auto max-w-2xl rounded-3xl border border-zinc-200/70 bg-white/60 p-6 shadow-xl backdrop-blur sm:p-8 dark:border-white/10 dark:bg-white/5">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2.5 text-sm font-semibold text-zinc-800 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-white/15 dark:text-zinc-100 dark:hover:text-violet-300"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2.5 text-sm font-semibold text-zinc-800 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-white/15 dark:text-zinc-100 dark:hover:text-violet-300"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied!" : "Copy email"}
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = mailtoHref;
              }}
              className="space-y-4"
            >
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Recruiter"
                  autoComplete="name"
                  className="w-full rounded-xl border border-zinc-300 bg-white/80 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Shruti, we'd love to talk about a Software Engineer role…"
                  rows={5}
                  className="w-full resize-y rounded-xl border border-zinc-300 bg-white/80 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-violet-500/25 transition-transform hover:scale-[1.01]"
              >
                <Send className="h-4 w-4" />
                Open in my email app
              </button>
              <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">
                This opens your email app with the message pre-filled — nothing is sent from this site itself.
              </p>
            </form>

            <div className="mt-6 flex justify-center gap-3 border-t border-zinc-200/70 pt-6 dark:border-white/10">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Shruti Yadav on GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-white/15 dark:text-zinc-200 dark:hover:text-violet-300"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Shruti Yadav on LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-white/15 dark:text-zinc-200 dark:hover:text-violet-300"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Shruti Yadav"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-white/15 dark:text-zinc-200 dark:hover:text-violet-300"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
