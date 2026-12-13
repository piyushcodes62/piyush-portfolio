import { Award, CalendarDays, Database, GraduationCap, MapPin, School } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const education = [
  {
    icon: GraduationCap,
    degree: 'BCA — Bachelor of Computer Applications',
    school: 'Usha Martin University',
    location: 'Ranchi, Jharkhand',
    details: ['Expected Graduation: 2027', 'CGPA: 8.66'],
  },
  {
    icon: School,
    degree: 'Class XII',
    school: '2023',
    location: '',
    details: ['Percentage: 81.4%'],
  },
]

const facts = [
  { icon: Database, value: '≈100k', label: 'orders analyzed' },
  { icon: Award, value: '9', label: 'relational datasets integrated' },
  { icon: CalendarDays, value: '2027', label: 'expected graduation' },
]

export default function About() {
  return (
    <section id="about" className="section-spacing relative border-t border-slate-200/70 dark:border-white/5">
      <div className="page-container">
        <SectionHeading
          eyebrow="01 / About"
          title="A little about me"
          description="Curious about data, careful with details, and always looking for the story behind the numbers."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <Reveal>
            <div className="space-y-5 text-[15px] leading-7 text-slate-600 dark:text-slate-400">
              <p>
                I am an aspiring Data Analyst and Business Intelligence enthusiast pursuing a Bachelor of Computer
                Applications (BCA) at Usha Martin University.
              </p>
              <p>
                I enjoy working with data, performing exploratory data analysis, cleaning datasets, developing dashboards
                and identifying meaningful business insights.
              </p>
              <p>
                My experience includes working on an e-commerce analytics project involving approximately 100,000 orders
                and developing a nutrition and fitness web application.
              </p>
              <p>I am continuously improving my skills in data analytics, business intelligence and web development.</p>
            </div>

            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.035]"
                >
                  <fact.icon className="h-4 w-4 text-accent-500 dark:text-accent-300" strokeWidth={1.8} />
                  <p className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">{fact.value}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">{fact.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="space-y-4">
            <Reveal delay={80}>
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
                <GraduationCap className="h-5 w-5 text-accent-500 dark:text-accent-300" />
                Education
              </h3>
            </Reveal>

            {education.map((item, index) => (
              <Reveal key={item.degree} delay={140 + index * 80}>
                <div className="surface relative p-5 pl-6">
                  <span className="absolute bottom-5 left-0 top-5 w-0.5 rounded-full bg-accent-500/70 dark:bg-accent-400/70" />
                  <item.icon className="h-5 w-5 text-accent-500 dark:text-accent-300" strokeWidth={1.8} />
                  <h4 className="mt-3 font-display text-[15px] font-semibold leading-snug text-slate-900 dark:text-white">
                    {item.degree}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">{item.school}</p>
                  {item.location && (
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5" /> {item.location}
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.details.map((detail) => (
                      <span key={detail} className="tag">
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={300}>
              <p className="pt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">
                Outside of analytics, I like building tools that are genuinely useful — the kind of thing you can open,
                use, and immediately understand.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
