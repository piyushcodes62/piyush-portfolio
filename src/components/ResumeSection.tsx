import { Download, ExternalLink, FileText } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { RESUME_FILE_NAME } from '../lib/useResume'

type ResumeSectionProps = {
  available: boolean
  checking: boolean
  url: string | null
}

export default function ResumeSection({ available, checking, url }: ResumeSectionProps) {
  return (
    <section id="resume" className="section-spacing border-t border-slate-200/70 dark:border-white/5">
      <div className="page-container">
        <SectionHeading
          eyebrow="Resume"
          title="My resume"
          description="My latest resume is available below. You can view it in a new tab or download a copy."
        />

        <Reveal className="mt-12">
          <div className="surface flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent-400/30 bg-accent-500/10 text-accent-500 dark:text-accent-300">
                <FileText className="h-6 w-6" strokeWidth={1.7} />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {checking ? 'Checking for a resume…' : available ? 'Piyush Barnawal — Resume' : 'Resume unavailable'}
                </h3>
                <p className="mt-1.5 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {available ? `PDF · ${RESUME_FILE_NAME}` : 'No resume file is available at the moment.'}
                </p>
              </div>
            </div>

            {available && url && (
              <div className="flex shrink-0 flex-wrap gap-3">
                <a href={url} download={RESUME_FILE_NAME} className="btn-primary">
                  <Download className="h-4 w-4" /> Download Resume
                </a>
                <a href={url} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  <ExternalLink className="h-4 w-4" /> Open PDF
                </a>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
