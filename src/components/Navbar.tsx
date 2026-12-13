import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { navLinks } from '../lib/site'
import { RESUME_FILE_NAME } from '../lib/useResume'
import type { Theme } from '../lib/useTheme'

type NavbarProps = {
  theme: Theme
  toggleTheme: () => void
  resumeAvailable: boolean
  resumeUrl: string
}

export default function Navbar({ theme, toggleTheme, resumeAvailable, resumeUrl }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setProgress(scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((section): section is Element => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled || menuOpen
          ? 'border-slate-200/80 bg-white/85 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-navy-950/85'
          : 'border-transparent bg-transparent'
      }`}
    >
      <nav className="page-container flex h-[4.5rem] items-center justify-between gap-4" aria-label="Main navigation">
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="group flex shrink-0 items-center gap-3 rounded-lg"
          aria-label="Piyush Barnawal — back to top"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-accent-400/40 bg-accent-500/10 font-display text-sm font-bold text-accent-600 transition group-hover:bg-accent-500 group-hover:text-white dark:text-accent-300">
            PB
          </span>
          <span className="hidden font-display text-[15px] font-bold tracking-tight text-slate-900 sm:block dark:text-white">
            Piyush Barnawal
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                active === link.href
                  ? 'text-accent-600 dark:text-accent-300'
                  : 'text-slate-600 hover:text-accent-600 dark:text-slate-300 dark:hover:text-white'
              }`}
              aria-current={active === link.href ? 'true' : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-lg p-2.5 text-slate-600 transition hover:bg-slate-100 hover:text-accent-600 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>

          <a
            href={resumeAvailable ? resumeUrl : '#resume'}
            download={resumeAvailable ? RESUME_FILE_NAME : undefined}
            className="hidden rounded-lg border border-accent-500/30 bg-accent-500/10 px-3.5 py-2 text-sm font-semibold text-accent-600 transition hover:bg-accent-500 hover:text-white sm:inline-flex dark:border-accent-400/30 dark:text-accent-300"
          >
            Resume <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="rounded-lg p-2.5 text-slate-700 transition hover:bg-slate-100 md:hidden dark:text-slate-200 dark:hover:bg-white/10"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        className="h-0.5 bg-accent-500/70 transition-[width] duration-150"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-200/70 bg-white/95 px-5 py-4 backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-navy-950/95"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  active === link.href
                    ? 'bg-accent-500/10 text-accent-600 dark:text-accent-300'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={resumeAvailable ? resumeUrl : '#resume'}
              download={resumeAvailable ? RESUME_FILE_NAME : undefined}
              onClick={() => setMenuOpen(false)}
              className="mt-1 rounded-lg bg-accent-500 px-3 py-2.5 text-sm font-semibold text-white"
            >
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
