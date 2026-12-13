import { copyFile, mkdir, readFile } from 'node:fs/promises'
import path from 'node:path'

const sourceArgument = process.argv[2]

if (!sourceArgument) {
  console.error('Usage: npm run resume:import -- path/to/your/resume.pdf')
  process.exit(1)
}

const source = path.resolve(process.cwd(), sourceArgument)
const targetDirectory = path.resolve(process.cwd(), 'public', 'resume')
const target = path.join(targetDirectory, 'Piyush_Barnawal_Resume.pdf')
const MAX_BYTES = 10 * 1024 * 1024

try {
  const buffer = await readFile(source)

  if (buffer.subarray(0, 4).toString('latin1') !== '%PDF') {
    throw new Error('The source file is not a valid PDF.')
  }
  if (buffer.length > MAX_BYTES) {
    throw new Error('The resume PDF is larger than 10 MB.')
  }

  await mkdir(targetDirectory, { recursive: true })
  await copyFile(source, target)

  console.log(`Resume copied to ${path.relative(process.cwd(), target)}`)
  console.log('The download buttons will activate automatically. Run `npm run build` before deploying.')
} catch (error) {
  console.error(error instanceof Error ? error.message : 'Could not import the resume.')
  process.exit(1)
}
