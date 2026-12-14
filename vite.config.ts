import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import fsSync from 'node:fs'
import path from 'node:path'

const RESUME_PATH = path.resolve(process.cwd(), 'public', 'resume', 'Piyush_Barnawal_Resume.pdf')
const RESUME_STATUS_PATH = path.resolve(process.cwd(), 'public', 'resume', 'status.json')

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

export default defineConfig({
  plugins: [react(), resumeStatus()],
  build: {
    target: 'es2020',
  },
})
