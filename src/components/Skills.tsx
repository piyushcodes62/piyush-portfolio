import {
  BarChart3,
  Braces,
  Database,
  Globe2,
  LineChart,
  Search,
  Table2,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { skillCategories, type SkillCategory } from '../data/skills'

const iconMap: Record<SkillCategory['icon'], LucideIcon> = {
  code: Braces,
  chart: BarChart3,
  database: Database,
  search: Search,
  table: Table2,
  line: LineChart,
  globe: Globe2,
  tools: Wrench,
}

export default function Skills() {
  return (
    <section id="skills" className="section-spacing border-t border-slate-200/70 dark:border-white/5">
      <div className="page-container">
        <SectionHeading
          eyebrow="03 / Skills"
          title="Tools I work with"
          description="A practical toolkit for analysis, visualization and building things that work. I'm continuously learning and refining each one."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.icon]
            return (
              <Reveal key={category.title} delay={(index % 3) * 70}>
                <div className="surface group h-full p-5 transition duration-300 hover:-translate-y-1 hover:border-accent-400/50 dark:hover:border-accent-400/40">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-400/25 bg-accent-500/10 text-accent-600 transition group-hover:bg-accent-500 group-hover:text-white dark:text-accent-300">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                      {category.skills.length} {category.skills.length === 1 ? 'skill' : 'skills'}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">{category.description}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <span key={skill} className="tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={100}>
          <p className="mt-8 text-center text-xs text-slate-500 dark:text-slate-500">
            No proficiency percentages shown — I'd rather let the work speak for itself.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
