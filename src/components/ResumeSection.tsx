import { useRef, useState, type ChangeEvent, type DragEvent } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Trash2,
  UploadCloud,
} from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { RESUME_FILE_NAME } from '../lib/useResume'
import { saveResume } from '../lib/resumeStore'

type ResumeSectionProps = {
  available: boolean
  checking: boolean
  source: 'public' | 'local' | null
  url: string | null
  refresh: () => Promise<void>
  clearLocal: () => Promise<void>
}

type UploadStatus = { state: 'idle' | 'working' | 'success' | 'error'; message: string }

const MAX_BYTES = 10 * 1024 * 1024
const isDev = import.meta.env.DEV

export default function ResumeSection({
  available,
  checking,
  source,
  url,
  refresh,
  clearLocal,
}: ResumeSectionProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [status, setStatus] = useState<UploadStatus>({ state: 'idle', message: '' })

  const upload = async (file: File) => {
    const looksLikePdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
    if (!looksLikePdf) {
      setStatus({ state: 'error', message: 'Please choose a PDF file.' })
      return
    }
    if (file.size > MAX_BYTES) {
      setStatus({ state: 'error', message: 'The PDF must be smaller than 10 MB.' })
      return
    }

    setStatus({ state: 'working', message: `Uploading ${file.name}…` })
    try {
      if (isDev) {
        const response = await fetch('/__dev/upload-resume', {
          method: 'POST',
          headers: { 'Content-Type': 'application/pdf' },
          body: file,
        })
        if (!response.ok) throw new Error((await response.text()) || 'Upload failed.')
      } else {
        await saveResume(file)
      }
      setStatus({
        state: 'success',
        message: isDev
          ? `${RESUME_FILE_NAME} is now available for download.`
          : 'Your resume is saved in this browser and ready to download.',
      })
      await refresh()
    } catch (error) {
      setStatus({
        state: 'error',
        message: error instanceof Error ? error.message : 'Upload failed. Please try again.',
      })
    }
  }

  const onFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) void upload(file)
    event.target.value = ''
  }

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setDragging(false)
    const file = event.dataTransfer.files?.[0]
    if (file) void upload(file)
  }

  return (
    <section id="resume" className="section-spacing border-t border-slate-200/70 dark:border-white/5">
      <div className="page-container">
        <SectionHeading
          eyebrow="Resume"
          title="My resume"
          description="Add, replace or download my latest resume. The buttons across the site update as soon as a PDF is available."
        />

        <Reveal className="mt-12">
          <div className="surface p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
                    available
                      ? 'border-accent-400/30 bg-accent-500/10 text-accent-500 dark:text-accent-300'
                      : 'border-slate-200 bg-slate-50 text-slate-400 dark:border-white/10 dark:bg-white/5 dark:text-white/30'
                  }`}
                >
                  <FileText className="h-6 w-6" strokeWidth={1.7} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {checking ? 'Checking for a resume…' : available ? 'Piyush Barnawal — Resume' : 'No resume added yet'}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {available
                      ? source === 'public'
                        ? `PDF · ${RESUME_FILE_NAME} · available to every visitor`
                        : 'PDF · saved in this browser on this device'
                      : 'Add a PDF using the control below. No resume content is generated or fabricated here.'}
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

            <div className="my-7 h-px bg-slate-200/80 dark:bg-white/10" />

            <div
              onDragOver={(event) => {
                event.preventDefault()
                setDragging(true)
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              className={`rounded-xl border-2 border-dashed p-6 text-center transition ${
                dragging
                  ? 'border-accent-500 bg-accent-500/5'
                  : 'border-slate-300 bg-slate-50/60 dark:border-white/15 dark:bg-white/[0.02]'
              }`}
            >
              <UploadCloud className="mx-auto h-7 w-7 text-accent-500 dark:text-accent-300" strokeWidth={1.6} />
              <p className="mt-3 text-sm font-semibold text-slate-800 dark:text-slate-100">
                {available ? 'Change or replace resume' : 'Add your resume'}
              </p>
              <p className="mx-auto mt-1 max-w-lg text-xs leading-5 text-slate-500 dark:text-slate-400">
                {isDev
                  ? 'Drop a PDF here or choose a file — it will be written to the site assets and shared with every visitor on the next build.'
                  : 'Drop a PDF here or choose a file — it will be saved in this browser and available to download immediately.'}
              </p>

              <input
                ref={inputRef}
                type="file"
                accept="application/pdf,.pdf"
                onChange={onFileChange}
                className="sr-only"
                aria-label="Add or replace a resume PDF"
                id="resume-upload"
              />
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <button type="button" onClick={() => inputRef.current?.click()} className="btn-secondary !py-2">
                  {available ? 'Choose new PDF' : 'Choose PDF'}
                </button>
                {source === 'local' && (
                  <button
                    type="button"
                    onClick={() => {
                      void clearLocal().then(() =>
                        setStatus({ state: 'idle', message: 'Saved resume removed.' }),
                      )
                    }}
                    className="btn-ghost !py-2 text-red-600 dark:text-flare-400"
                  >
                    <Trash2 className="h-4 w-4" /> Remove saved resume
                  </button>
                )}
              </div>

              {status.state !== 'idle' && (
                <p
                  className={`mt-3 inline-flex items-center gap-2 text-xs ${
                    status.state === 'error'
                      ? 'text-red-600 dark:text-flare-400'
                      : status.state === 'success'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-500 dark:text-slate-400'
                  }`}
                  role="status"
                >
                  {status.state === 'error' && <AlertCircle className="h-4 w-4" />}
                  {status.state === 'success' && <CheckCircle2 className="h-4 w-4" />}
                  {status.message}
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
