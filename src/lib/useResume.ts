import { useCallback, useEffect, useState } from 'react'

export const RESUME_FILE_NAME = 'Piyush_Barnawal_Resume.pdf'
export const RESUME_URL = `/resume/${RESUME_FILE_NAME}`

type ResumeState = {
  available: boolean
  checking: boolean
  url: string | null
  refresh: () => Promise<void>
}

/** Reads the generated manifest so the UI never links to a missing file. */
export function useResume(): ResumeState {
  const [state, setState] = useState<{ available: boolean; checking: boolean; url: string | null }>({
    available: false,
    checking: true,
    url: null,
  })

  const refresh = useCallback(async () => {
    setState((current) => ({ ...current, checking: true }))
    try {
      const response = await fetch(`/resume/status.json?check=${Date.now()}`, { cache: 'no-store' })
      const manifest = (await response.json()) as { available?: boolean; version?: string }
      const available = response.ok && manifest.available === true
      const version = manifest.version ?? '1'
      setState({ available, checking: false, url: available ? `${RESUME_URL}?v=${version}` : null })
    } catch {
      setState({ available: false, checking: false, url: null })
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  return { ...state, refresh }
}
