import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import ResumeSection from './components/ResumeSection'
import Connect from './components/Connect'
import Footer from './components/Footer'
import { useTheme } from './lib/useTheme'
import { RESUME_URL, useResume } from './lib/useResume'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const {
    available: resumeAvailable,
    checking: resumeChecking,
    source: resumeSource,
    url: resumeUrlFromHook,
    refresh: refreshResume,
    clearLocal: clearLocalResume,
  } = useResume()
  const resumeUrl = resumeUrlFromHook ?? RESUME_URL
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 700)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-lg focus:bg-accent-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        resumeAvailable={resumeAvailable}
        resumeUrl={resumeUrl}
      />

      <main id="main">
        <Hero resumeAvailable={resumeAvailable} resumeUrl={resumeUrl} />
        <About />
        <Projects />
        <Skills />
        <ResumeSection
          available={resumeAvailable}
          checking={resumeChecking}
          source={resumeSource}
          url={resumeUrlFromHook}
          refresh={refreshResume}
          clearLocal={clearLocalResume}
        />
        <Connect resumeAvailable={resumeAvailable} resumeUrl={resumeUrl} />
      </main>

      <Footer />

      {showScrollTop && (
        <a
          href="#home"
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-accent-400/40 bg-accent-500 text-white shadow-lg shadow-accent-500/25 transition hover:-translate-y-1 hover:bg-accent-600"
        >
          <ArrowUp className="h-4 w-4" />
        </a>
      )}
    </div>
  )
}
