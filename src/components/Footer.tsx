import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { navLinks, site } from '../lib/site'
import { XIcon } from './BrandIcons'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-white/60 py-10 dark:border-white/10 dark:bg-navy-900/40">
      <div className="page-container">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-display text-lg font-bold text-slate-900 dark:text-white">{site.name}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Aspiring Data Analyst · Business Intelligence · Web Development
            </p>
            <p className="mt-3 max-w-md text-xs leading-5 text-slate-400 dark:text-slate-500">
              Turning data into insights. Building solutions through technology.
            </p>
          </div>

          <div className="flex gap-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                Navigate
              </p>
              <ul className="mt-3 space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-600 transition hover:text-accent-600 dark:text-slate-300 dark:hover:text-accent-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                Elsewhere
              </p>
              <div className="mt-3 flex gap-2">
                <a
                  href={`mailto:${site.email}`}
                  aria-label="Email Piyush Barnawal"
                  className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-accent-400 hover:text-accent-600 dark:border-white/10 dark:text-slate-400 dark:hover:text-accent-300"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-accent-400 hover:text-accent-600 dark:border-white/10 dark:text-slate-400 dark:hover:text-accent-300"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-accent-400 hover:text-accent-600 dark:border-white/10 dark:text-slate-400 dark:hover:text-accent-300"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={site.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X profile"
                  className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-accent-400 hover:text-accent-600 dark:border-white/10 dark:text-slate-400 dark:hover:text-accent-300"
                >
                  <XIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-6 dark:border-white/10">
          <p className="text-xs text-slate-400 dark:text-slate-500">
            © {new Date().getFullYear()} {site.name}. Built with React, TypeScript & Tailwind CSS.
          </p>
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-accent-600 dark:text-slate-400 dark:hover:text-accent-300"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
