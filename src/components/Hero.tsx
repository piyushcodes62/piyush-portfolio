import { useRef, useState, type MouseEvent } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, BarChart3, Download, Github, Sparkles } from 'lucide-react'
import Reveal from './Reveal'
import { RESUME_FILE_NAME } from '../lib/useResume'

type HeroProps = {
  resumeAvailable: boolean
  resumeUrl: string
}

const tools = ['Python', 'SQL', 'Power BI']

function HeroVisual() {
  const sceneRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [pointer, setPointer] = useState({ x: 50, y: 50 })

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height
    setTilt({ x: (0.5 - py) * 14, y: (px - 0.5) * 18 })
    setPointer({ x: px * 100, y: py * 100 })
  }

  const onLeave = () => {
    setTilt({ x: 0, y: 0 })
    setPointer({ x: 50, y: 50 })
  }

  return (
    <div
      ref={sceneRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="tilt-scene relative mx-auto w-full max-w-[30rem]"
    >
      <div className="pointer-events-none absolute -inset-12 glow-accent blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-10 -right-10 h-72 w-72 glow-flare blur-3xl" aria-hidden="true" />

      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[27rem] w-[27rem] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border border-dashed border-accent-400/25"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[21rem] w-[21rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-flare-500/15"
        aria-hidden="true"
      />

      <div
        className="tilt-card relative rounded-[2rem] border border-white/10 bg-gradient-to-br from-navy-800 via-navy-900 to-black p-3 shadow-lift"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-[2rem]"
          style={{
            background: `radial-gradient(circle at ${pointer.x}% ${pointer.y}%, rgba(168,85,247,0.22), rgba(239,68,68,0.06) 35%, transparent 62%)`,
          }}
          aria-hidden="true"
        />

        <div className="relative flex items-center justify-between px-2 pb-3 pt-1">
          <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/50">
            <Sparkles className="h-3 w-3 text-accent-300" /> Portrait / 2026
          </span>
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-flare-500" />
            <span className="h-2 w-2 rounded-full bg-accent-400" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
          </span>
        </div>

        <div className="relative overflow-hidden rounded-[1.4rem] border border-white/10 bg-navy-900">
          <img
            src="/images/profile.jpg"
            alt="Portrait of Piyush Barnawal"
            className="h-[21rem] w-full object-cover object-top sm:h-[25rem]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

          <span
            className="pointer-events-none absolute left-4 top-4 h-8 w-8 border-l-2 border-t-2 border-accent-400/70"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-16 right-4 h-8 w-8 border-b-2 border-r-2 border-flare-500/70"
            aria-hidden="true"
          />

          <div className="absolute inset-x-0 bottom-0 p-5" style={{ transform: 'translateZ(30px)' }}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-accent-300">
              Aspiring Data Analyst
            </p>
            <p className="mt-1 font-display text-2xl font-bold tracking-tight text-white">Piyush Barnawal</p>
          </div>
        </div>

        <div className="relative flex flex-wrap gap-2 px-1 pb-1 pt-4" style={{ transform: 'translateZ(40px)' }}>
          {tools.map((tool, index) => (
            <span
              key={tool}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-medium ${
                index === 2
                  ? 'border-flare-500/40 bg-flare-500/15 text-flare-300'
                  : 'border-accent-400/30 bg-accent-500/15 text-accent-300'
              }`}
            >
              {tool}
            </span>
          ))}
          <span className="ml-auto flex items-center gap-1.5 rounded-md border border-white/10 px-2 py-1 text-[11px] text-white/60">
            <Github className="h-3.5 w-3.5" /> piyushcodes62
          </span>
        </div>

        <div className="absolute -left-5 top-16" style={{ transform: 'translateZ(75px)' }} aria-hidden="true">
          <div className="animate-float rounded-xl border border-accent-400/30 bg-navy-900/90 px-3 py-2 shadow-xl backdrop-blur">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-accent-300">Insights</p>
            <p className="text-xs font-bold text-white">Data → Story</p>
          </div>
        </div>

        <div className="absolute -right-6 bottom-20" style={{ transform: 'translateZ(90px)' }} aria-hidden="true">
          <div className="animate-float-slow flex items-center gap-2 rounded-xl border border-flare-500/30 bg-navy-900/90 px-3 py-2 shadow-xl backdrop-blur">
            <BarChart3 className="h-4 w-4 text-flare-400" />
            <p className="text-xs font-bold text-white">Dashboards</p>
          </div>
        </div>
      </div>

      <p className="mt-5 text-center text-[11px] text-slate-500 dark:text-white/35">
        Move your cursor over the portrait
      </p>
    </div>
  )
}

export default function Hero({ resumeAvailable, resumeUrl }: HeroProps) {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40 lg:pt-44">
      <div className="grid-backdrop pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[40rem] w-[40rem] glow-accent" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-52 top-1/3 h-[32rem] w-[32rem] glow-flare" aria-hidden="true" />

      <div className="page-container relative grid items-center gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        <div>
          <Reveal>
            <p className="eyebrow">Hello, I'm</p>
          </Reveal>

          <Reveal delay={70}>
            <h1 className="mt-4 font-display text-[3.25rem] font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl dark:text-white">
              Piyush <span className="text-accent-500 dark:text-accent-300">Barnawal</span>
              <span className="text-flare-500">.</span>
            </h1>
          </Reveal>

          <Reveal delay={130}>
            <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-semibold text-slate-700 sm:text-lg dark:text-slate-200">
              <span>Aspiring Data Analyst</span>
              <span className="h-1 w-1 rounded-full bg-flare-500" aria-hidden="true" />
              <span>Business Intelligence</span>
            </p>
          </Reveal>

          <Reveal delay={190}>
            <h2 className="mt-7 max-w-xl font-display text-2xl font-semibold leading-snug tracking-tight text-slate-800 sm:text-[1.75rem] dark:text-slate-100">
              Turning Data Into <span className="text-accent-500 dark:text-accent-300">Insights</span>.
              <br className="hidden sm:block" /> Building Solutions Through{' '}
              <span className="text-flare-500 dark:text-flare-400">Technology</span>.
            </h2>
          </Reveal>

          <Reveal delay={250}>
            <p className="mt-5 max-w-xl text-[15px] leading-7 text-slate-600 dark:text-slate-400">
              I work with Python, SQL, Excel and Power BI to transform raw data into meaningful insights. I also enjoy
              building practical web applications that solve real-world problems.
            </p>
          </Reveal>

          <Reveal delay={310}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn-primary">
                Explore My Projects <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#connect" className="btn-secondary">
                Contact Me <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={resumeAvailable ? resumeUrl : '#resume'}
                download={resumeAvailable ? RESUME_FILE_NAME : undefined}
                className="btn-ghost"
                title={resumeAvailable ? undefined : 'Add a resume PDF to enable this download'}
              >
                <Download className="h-4 w-4" /> Download Resume
              </a>
            </div>
          </Reveal>

          <Reveal delay={370}>
            <a
              href="#about"
              className="mt-10 inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition hover:text-accent-500 dark:text-slate-500 dark:hover:text-accent-300"
            >
              <ArrowDown className="h-3.5 w-3.5 animate-bounce motion-reduce:animate-none" />
              Scroll to explore
            </a>
          </Reveal>
        </div>

        <Reveal delay={220}>
          <HeroVisual />
        </Reveal>
      </div>
    </section>
  )
}
