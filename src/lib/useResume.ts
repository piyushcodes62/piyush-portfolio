import { useCallback, useEffect, useRef, useState } from 'react'
import { deleteResume, getResume } from './resumeStore'

export const RESUME_FILE_NAME = 'Piyush_Barnawal_Resume.pdf'
export const RESUME_URL = `/resume/${RESUME_FILE_NAME}`

type ResumeSource = 'public' | 'local' | null

type ResumeState = {
  available: boolean
  checking: boolean
  source: ResumeSource
  url: string | null
  refresh: () => Promise<void>
  clearLocal: () => Promise<void>
}

export function useResume(): ResumeState {
  const [state, setState] = useState<{
    available: boolean
    checking: boolean
    source: ResumeSource
    url: string | null
  }>({ available: false, checking: true, source: null, url: null })
  const localUrlRef = useRef<string | null>(null)

  const refresh = useCallback(async () => {
    setState((current) => ({ ...current, checking: true }))

    let publicAvailable = false
    try {
      const response = await fetch(`/resume/status.json?check=${Date.now()}`, { cache: 'no-store' })
      const manifest = (await response.json()) as { available?: boolean }
      publicAvailable = response.ok && manifest.available === true
    } catch {
      publicAvailable = false
    }

    if (publicAvailable) {
      if (localUrlRef.current) {
        URL.revokeObjectURL(localUrlRef.current)
        localUrlRef.current = null
      }
      setState({ available: true, checking: false, source: 'public', url: RESUME_URL })
      return
    }

    try {
      const blob = await getResume()
      if (blob) {
        if (localUrlRef.current) URL.revokeObjectURL(localUrlRef.current)
        localUrlRef.current = URL.createObjectURL(blob)
        setState({ available: true, checking: false, source: 'local', url: localUrlRef.current })
        return
      }
    } catch {
      // Browser storage may be blocked — treat as no local resume.
    }

    if (localUrlRef.current) {
      URL.revokeObjectURL(localUrlRef.current)
      localUrlRef.current = null
    }
    setState({ available: false, checking: false, source: null, url: null })
  }, [])

  useEffect(() => {
    void refresh()
    return () => {
      if (localUrlRef.current) URL.revokeObjectURL(localUrlRef.current)
    }
  }, [refresh])

  const clearLocal = useCallback(async () => {
    await deleteResume()
    await refresh()
  }, [refresh])

  return { ...state, refresh, clearLocal }
}
