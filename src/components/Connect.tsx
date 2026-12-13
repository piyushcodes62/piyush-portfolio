import { useState, type ComponentType, type FormEvent } from 'react'
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { XIcon } from './BrandIcons'
import { site } from '../lib/site'
import { RESUME_FILE_NAME } from '../lib/useResume'

type ContactChannel = {
  label: string
  value: string
  href: string
  icon: ComponentType<{ className?: string }>
  external: boolean
}

const channels: ContactChannel[] = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: Mail, external: false },
  { label: 'Phone', value: site.phone, href: site.phoneHref, icon: Phone, external: false },
  {
    label: 'LinkedIn',
    value: 'in/piyush-barnawal-98a222314',
    href: site.linkedin,
    icon: Linkedin,
    external: true,
  },
  { label: 'GitHub', value: 'piyushcodes62', href: site.github, icon: Github, external: true },
  { label: 'X / Twitter', value: '@Valthyron', href: site.x, icon: XIcon, external: true },
]

type FormValues = { name: string; email: string; subject: string; message: string }
type FormErrors = Partial<Record<keyof FormValues, string>>

const emptyForm: FormValues = { name: '', email: '', subject: '', message: '' }

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  if (values.message.trim().length < 10) errors.message = 'Please write at least 10 characters.'
  return errors
}

export default function Connect({
  resumeAvailable,
  resumeUrl,
}: {
  resumeAvailable: boolean
  resumeUrl: string
}) {
  const [values, setValues] = useState<FormValues>(emptyForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [openedMail, setOpenedMail] = useState(false)

  const update = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const subject = values.subject.trim() || `Portfolio message from ${values.name.trim()}`
    const body = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      '',
      values.message.trim(),
    ].join('\n')

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpenedMail(true)
  }

  return (
    <section id="connect" className="section-spacing border-t border-slate-200/70 dark:border-white/5">
      <div className="page-container">
        <SectionHeading
          eyebrow="04 / Let's Connect"
          title="Let's build something useful"
          description="Have an opportunity, a dataset, a dashboard idea, or just want to talk technology? My inbox is open."
        />

        <Reveal className="mt-12">
          <div className="surface relative overflow-hidden p-7 sm:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 glow-accent" aria-hidden="true" />
            <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="max-w-xl font-display text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                  I'd love to hear what you're working on.
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-400">
                  Whether it's an internship, a collaborative project, or feedback on my work — a short message is
                  enough to start a conversation.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={`mailto:${site.email}`} className="btn-primary">
                    <Mail className="h-4 w-4" /> Say Hello <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={resumeAvailable ? resumeUrl : '#resume'}
                    download={resumeAvailable ? RESUME_FILE_NAME : undefined}
                    className="btn-secondary"
                  >
                    View Resume <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white/70 px-4 py-3 dark:border-white/10 dark:bg-white/5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-500/10 text-accent-600 dark:text-accent-300">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Based in</p>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">Ranchi, Jharkhand, India</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map((channel, index) => (
            <Reveal key={channel.label} delay={(index % 3) * 60}>
              <a
                href={channel.href}
                {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="surface group flex h-full items-center gap-4 p-4 transition duration-300 hover:-translate-y-1 hover:border-accent-400/50"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent-400/25 bg-accent-500/10 text-accent-600 transition group-hover:bg-accent-500 group-hover:text-white dark:text-accent-300">
                  <channel.icon className="h-[18px] w-[18px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {channel.label}
                  </span>
                  <span className="block truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {channel.value}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:text-accent-500 dark:text-white/20" />
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <div className="surface mt-8 p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">Send a quick note</h3>
                <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
                  This form opens your own email app with the message ready to send. Nothing is stored by this website.
                </p>
              </div>
            </div>

            <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={values.name}
                  onChange={(event) => update('name', event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-accent-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={values.email}
                  onChange={(event) => update('email', event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-accent-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Subject <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(event) => update('subject', event.target.value)}
                  placeholder="What would you like to talk about?"
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-accent-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={values.message}
                  onChange={(event) => update('message', event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Tell me a little about your idea or opportunity…"
                  className="mt-2 w-full resize-y rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-accent-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                <button type="submit" className="btn-primary">
                  <Send className="h-4 w-4" /> Open email app
                </button>
                {openedMail && (
                  <p className="text-xs text-emerald-600 dark:text-emerald-400" role="status">
                    Your email app should open with the message ready. If it didn't, email {site.email} directly.
                  </p>
                )}
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
