import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import crypto from 'node:crypto'
import fsSync from 'node:fs'
import path from 'node:path'

const RESUME_PATH = path.resolve(process.cwd(), 'public', 'resume', 'Piyush_Barnawal_Resume.pdf')
const RESUME_STATUS_PATH = path.resolve(process.cwd(), 'public', 'resume', 'status.json')

function writeResumeStatus() {
  fsSync.mkdirSync(path.dirname(RESUME_STATUS_PATH), { recursive: true })
  const available = fsSync.existsSync(RESUME_PATH)
  const version = available
    ? crypto.createHash('sha256').update(fsSync.readFileSync(RESUME_PATH)).digest('hex').slice(0, 10)
    : ''
  fsSync.writeFileSync(
    RESUME_STATUS_PATH,
    JSON.stringify({ available, name: 'Piyush_Barnawal_Resume.pdf', version }),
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

export default defineConfig({
  plugins: [react(), resumeStatus()],
  build: {
    target: 'es2020',
  },
})
