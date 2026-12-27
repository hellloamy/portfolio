import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

/** A picture too detailed to read at the page's width, which opens over the whole window. Styled by
    .expandable in index.css. */
export default function Expandable({ src, alt, name }: { src: string; alt: string; name: string }) {
  const [open, setOpen] = useState(false)
  const opener = useRef<HTMLButtonElement>(null)
  const closer = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const button = opener.current
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closer.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      // The close button is the only thing in here to focus
      if (e.key === 'Tab') e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      button?.focus({ preventScroll: true })
    }
  }, [open])

  return (
    <>
      <button ref={opener} type="button" className="expandable" onClick={() => setOpen(true)}>
        <img src={src} alt={alt} />
        <span>
          {/* Lucide's maximize-2 */}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="expand">
            <path d="M15 3h6v6" />
            <path d="m21 3-7 7" />
            <path d="m3 21 7-7" />
            <path d="M9 21H3v-6" />
          </svg>
        </span>
      </button>
      {/* On <body> so #root's zoom doesn't shrink it, and under the site's cursor */}
      {open &&
        createPortal(
          <div role="dialog" aria-modal="true" aria-label={name} className="expanded" onClick={() => setOpen(false)}>
            <img src={src} alt={alt} />
            <button ref={closer} type="button">
              {/* Lucide's x */}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="close">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>,
          document.body,
        )}
    </>
  )
}
