import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { NAV_LINKS, PROFILE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200/70 py-10 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <a href="#top" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 text-sm font-extrabold text-white shadow-lg shadow-violet-500/30">
              SY
            </span>
            Shruti<span className="text-gradient"> Yadav</span>
          </a>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-500 transition-colors hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shruti Yadav on GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-white/10 dark:text-zinc-400 dark:hover:text-violet-300"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shruti Yadav on LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-white/10 dark:text-zinc-400 dark:hover:text-violet-300"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Shruti Yadav"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-white/10 dark:text-zinc-400 dark:hover:text-violet-300"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-zinc-500 dark:text-zinc-500">
          © {new Date().getFullYear()} Shruti Yadav · B.Tech ECE, IIIT Kota · Built with Next.js, React &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
