import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs/promises'
import fsSync from 'node:fs'
import path from 'node:path'

const RESUME_PATH = path.resolve(process.cwd(), 'public', 'resume', 'Piyush_Barnawal_Resume.pdf')
const RESUME_STATUS_PATH = path.resolve(process.cwd(), 'public', 'resume', 'status.json')
const MAX_RESUME_BYTES = 10 * 1024 * 1024

function writeResumeStatus() {
  fsSync.mkdirSync(path.dirname(RESUME_STATUS_PATH), { recursive: true })
  fsSync.writeFileSync(
    RESUME_STATUS_PATH,
    JSON.stringify({ available: fsSync.existsSync(RESUME_PATH), name: 'Piyush_Barnawal_Resume.pdf' }),
  )
}

/** Keeps a small always-present manifest in sync with the public resume file. */
function resumeStatus(): Plugin {
  return {
    name: 'resume-status',
    config() {
      writeResumeStatus()
    },
    buildStart() {
      writeResumeStatus()
    },
    configureServer(server) {
      const sync = (changed: string) => {
        if (path.resolve(changed) === RESUME_PATH) writeResumeStatus()
      }
      server.watcher.on('add', sync)
      server.watcher.on('unlink', sync)
    },
  }
}

/**
 * Development-only endpoint used by the resume drop zone in the UI.
 * It writes an uploaded PDF straight into public/resume so the download link
 * works immediately without a manual copy step. It is never part of a build.
 */
function devResumeUpload(): Plugin {
  return {
    name: 'dev-resume-upload',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__dev/upload-resume', async (req, res, next) => {
        if (req.method !== 'POST') {
          next()
          return
        }

        try {
          const chunks: Buffer[] = []
          for await (const chunk of req) {
            chunks.push(Buffer.from(chunk))
          }
          const buffer = Buffer.concat(chunks)

          if (buffer.length === 0 || buffer.length > MAX_RESUME_BYTES) {
            res.statusCode = 413
            res.setHeader('Content-Type', 'text/plain')
            res.end('The resume must be a PDF smaller than 10 MB.')
            return
          }

          // Validate the PDF magic number rather than trusting a file name.
          if (buffer.subarray(0, 4).toString('latin1') !== '%PDF') {
            res.statusCode = 400
            res.setHeader('Content-Type', 'text/plain')
            res.end('Only PDF files are accepted.')
            return
          }

          await fs.mkdir(path.dirname(RESUME_PATH), { recursive: true })
          await fs.writeFile(RESUME_PATH, buffer)
          writeResumeStatus()

          res.statusCode = 200
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: true, name: path.basename(RESUME_PATH) }))
        } catch (error) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'text/plain')
          res.end(error instanceof Error ? error.message : 'Upload failed.')
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), resumeStatus(), devResumeUpload()],
  build: {
    target: 'es2020',
  },
})
