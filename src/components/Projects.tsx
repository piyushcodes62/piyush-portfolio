import { useState } from 'react'
import { ArrowUpRight, BarChart3, CheckCircle2, Github, Globe2, Images, Layers3 } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import Lightbox from './Lightbox'
import { projects, type Project, type ProjectImage } from '../data/projects'

function TagList({ tags }: { tags: string[] }) {
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span key={tag} className="tag">
          {tag}
        </span>
      ))}
    </div>
  )
}

function FeaturedOlist() {
  const project = projects.olist
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const preview = (image: ProjectImage, index: number, className = '') => (
    <button
      key={image.src}
      type="button"
      onClick={() => setLightboxIndex(index)}
      aria-label={`Open screenshot: ${image.caption ?? image.alt}`}
      className={`image-frame group block text-left ${className}`}
    >
      <img
        src={image.src}
        alt={image.alt}
        loading={index < 2 ? 'eager' : 'lazy'}
        className="aspect-[2/1] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
      />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-navy-950/80 to-transparent p-3 pt-8">
        <span className="text-[11px] font-medium text-white/90">{image.caption ?? image.alt}</span>
      </span>
    </button>
  )

  return (
    <Reveal>
      <article className="surface overflow-hidden">
        <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
          <div className="min-w-0 p-6 sm:p-8 lg:p-9">
            <div className="flex flex-wrap gap-2">
              <span className="tag border-accent-400/40 text-accent-700 dark:text-accent-300">{project.category}</span>
              <span className="tag">
                <Layers3 className="mr-1.5 h-3 w-3" /> Featured Project
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-[1.75rem] dark:text-white">
              {project.title}
            </h3>
            <p className="mt-4 text-[15px] leading-7 text-slate-600 dark:text-slate-400">{project.description}</p>

            <h4 className="mt-7 text-sm font-semibold text-slate-800 dark:text-slate-100">Key contributions</h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2.5 text-[13px] leading-6 text-slate-600 dark:text-slate-400">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent-500 dark:text-accent-300" strokeWidth={1.8} />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <TagList tags={project.tags} />

            <div className="mt-7 flex flex-wrap gap-3">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <Github className="h-4 w-4" /> View on GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <button type="button" onClick={() => setLightboxIndex(0)} className="btn-secondary">
                <Images className="h-4 w-4" /> Browse screenshots
              </button>
            </div>
          </div>

          <div className="min-w-0 border-t border-slate-200/80 bg-slate-50/50 p-5 sm:p-7 dark:border-white/10 dark:bg-white/[0.015] lg:border-l lg:border-t-0">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                Power BI dashboard preview
              </p>
              <span className="text-[11px] text-slate-400 dark:text-slate-500">{project.images.length} images</span>
            </div>

            <div className="space-y-3">
              {preview(project.images[0], 0)}
              <div className="grid grid-cols-3 gap-3">
                {project.images.slice(1, 4).map((image, index) => preview(image, index + 1))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 px-6 py-4 dark:border-white/10 sm:px-8">
          <p className="text-[11px] text-slate-500 dark:text-slate-500">
            All screenshots are genuine exports from the project repository.
          </p>
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            className="text-xs font-semibold text-accent-600 transition hover:underline dark:text-accent-300"
          >
            Open full gallery →
          </button>
        </div>
      </article>

      {lightboxIndex !== null && (
        <Lightbox
          images={project.images}
          index={lightboxIndex}
          onIndexChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </Reveal>
  )
}

function SaveYourLifeProject() {
  const project = projects.saveYourLife
  const [activeIndex, setActiveIndex] = useState(0)
  const activeImage = project.images[activeIndex]

  return (
    <Reveal delay={80}>
      <article className="surface p-6 sm:p-8 lg:p-9">
        <div className="grid gap-9 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <div className="flex flex-wrap gap-2">
              <span className="tag border-accent-400/40 text-accent-700 dark:text-accent-300">{project.category}</span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-[1.75rem] dark:text-white">
              {project.title}
            </h3>
            <p className="mt-4 text-[15px] leading-7 text-slate-600 dark:text-slate-400">{project.description}</p>

            <h4 className="mt-7 text-sm font-semibold text-slate-800 dark:text-slate-100">Features</h4>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2 text-[13px] leading-6 text-slate-600 dark:text-slate-400">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent-500 dark:text-accent-300" strokeWidth={1.8} />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <TagList tags={project.tags} />

            <div className="mt-7 flex flex-wrap gap-3">
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <Globe2 className="h-4 w-4" /> Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  <Github className="h-4 w-4" /> GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          <div className="min-w-0">
            <div className="image-frame">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                loading="lazy"
                className="aspect-[10/7] w-full object-cover object-top"
              />
              <span className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-navy-950/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
                {activeImage.caption}
              </span>
            </div>

            <div className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Choose a screenshot">
              {project.images.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show screenshot: ${image.caption ?? image.alt}`}
                  aria-pressed={index === activeIndex}
                  className={`h-14 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                    index === activeIndex
                      ? 'border-accent-500 opacity-100'
                      : 'border-transparent opacity-55 hover:opacity-90'
                  }`}
                >
                  <img src={image.src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
                </button>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-500">
              Screenshots captured from the live application at saveyourlife-app.netlify.app.
            </p>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function PlaceholderProject({ project, delay = 0 }: { project: Project; delay?: number }) {
  const inProgress = project.status === 'In Progress'

  return (
    <Reveal delay={delay}>
      <article className="surface p-6 sm:p-8 lg:p-9">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <div className="flex flex-wrap gap-2">
              <span className="tag border-accent-400/40 text-accent-700 dark:text-accent-300">{project.category}</span>
              {inProgress && (
                <span className="inline-flex items-center rounded-md border border-amber-400/50 bg-amber-400/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                  <span className="mr-1.5 h-1.5 w-1.5 animate-pulse-dot rounded-full bg-amber-500" />
                  {project.status}
                </span>
              )}
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
              {project.title}
            </h3>
            <p className="mt-4 text-[15px] leading-7 text-slate-600 dark:text-slate-400">{project.description}</p>

            <TagList tags={project.tags} />

            <p className="mt-6 text-xs text-slate-500 dark:text-slate-500">
              {inProgress
                ? 'This project is still in progress — no completed results or report links are shown yet.'
                : 'No public report link is available for this project yet.'}
            </p>
          </div>

          <div className="flex min-w-0 aspect-[10/7] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center dark:border-white/15 dark:bg-white/[0.02]">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white dark:border-white/10 dark:bg-white/5">
              <BarChart3 className="h-6 w-6 text-slate-400 dark:text-white/30" strokeWidth={1.6} />
            </div>
            <p className="mt-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Screenshot placeholder</p>
            <p className="mt-1.5 max-w-xs text-xs leading-5 text-slate-500 dark:text-slate-500">
              {inProgress
                ? 'Genuine dashboard images will appear here once the analysis is complete.'
                : 'Genuine report images will be added here when available.'}
            </p>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="work" className="section-spacing border-t border-slate-200/70 dark:border-white/5">
      <div className="page-container">
        <SectionHeading
          eyebrow="02 / Work"
          title="Featured projects"
          description="A selection of analytics and web development work — with genuine screenshots from the projects themselves."
        />

        <div className="mt-12 space-y-7">
          <FeaturedOlist />
          <SaveYourLifeProject />
          <PlaceholderProject project={projects.hr} />
          <PlaceholderProject project={projects.banking} delay={80} />
        </div>
      </div>
    </section>
  )
}
