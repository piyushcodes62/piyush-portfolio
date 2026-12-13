import { useCallback, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { ProjectImage } from '../data/projects'

type LightboxProps = {
  images: ProjectImage[]
  index: number
  onIndexChange: (index: number) => void
  onClose: () => void
}

export default function Lightbox({ images, index, onIndexChange, onClose }: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const current = images[index]

  const go = useCallback(
    (direction: number) => {
      onIndexChange((index + direction + images.length) % images.length)
    },
    [index, images.length, onIndexChange],
  )

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') go(-1)
      if (event.key === 'ArrowRight') go(1)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose, go])

  if (!current) return null

  // Portal avoids animated/transformed ancestors becoming the containing block.
  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-navy-950/95 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Project screenshot gallery"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="flex shrink-0 items-center justify-between gap-4 pb-4">
        <p className="truncate text-sm text-slate-300">
          <span className="font-semibold text-white">
            {index + 1} / {images.length}
          </span>
          <span className="mx-2 text-slate-600">·</span>
          {current.caption ?? current.alt}
        </p>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close screenshot gallery"
          className="rounded-lg border border-white/15 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center">
        {images.length > 1 && (
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous screenshot"
            className="absolute left-0 z-10 rounded-full border border-white/15 bg-navy-900/80 p-2.5 text-white transition hover:bg-accent-500 sm:left-2"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <img
          src={current.src}
          alt={current.alt}
          className="max-h-full max-w-full rounded-lg object-contain shadow-2xl"
        />

        {images.length > 1 && (
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next screenshot"
            className="absolute right-0 z-10 rounded-full border border-white/15 bg-navy-900/80 p-2.5 text-white transition hover:bg-accent-500 sm:right-2"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex shrink-0 gap-2 overflow-x-auto pb-1" aria-label="Choose a screenshot">
          {images.map((image, imageIndex) => (
            <button
              key={image.src}
              type="button"
              onClick={() => onIndexChange(imageIndex)}
              aria-label={`Show screenshot ${imageIndex + 1}: ${image.caption ?? image.alt}`}
              aria-current={imageIndex === index}
              className={`h-12 w-20 shrink-0 overflow-hidden rounded-md border-2 transition ${
                imageIndex === index
                  ? 'border-accent-400 opacity-100'
                  : 'border-transparent opacity-55 hover:opacity-90'
              }`}
            >
              <img src={image.src} alt="" className="h-full w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>,
    document.body,
  )
}
