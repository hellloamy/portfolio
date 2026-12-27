import { useEffect, useRef, useState, type MouseEvent, type RefObject } from 'react'
import arrow from '../assets/images/case-study/back-to-top.svg'

/** What would mean the reader has taken over the scroll */
const takeovers = ['wheel', 'touchstart', 'pointerdown', 'keydown']

/** Glides to the top. Any [data-skippable] scroll track, such as the early dashboard's, folds down to
    what's on screen until the page gets there, so the trip doesn't play through it. */
function backToTop() {
  const root = document.documentElement
  const tracks = [...document.querySelectorAll<HTMLElement>('[data-skippable]:not([data-skipped])')]
  const jumpTo = (top: number) => window.scrollTo({ top, behavior: 'instant' })
  /** How far the track's stage has stuck its way down it */
  const progress = (track: HTMLElement) =>
    track.firstElementChild!.getBoundingClientRect().top - track.getBoundingClientRect().top

  // Each fold moves the page by as much as was scrolled through, so nothing on screen jumps
  root.style.overflowAnchor = 'none' // or the browser would make up for it too
  tracks.forEach((track) => {
    const y = window.scrollY
    const before = progress(track)
    track.dataset.skipped = ''
    jumpTo(y - (before - progress(track)))
  })

  const unfold = () => {
    cancelAnimationFrame(frame)
    takeovers.forEach((type) => window.removeEventListener(type, unfold))
    tracks.forEach((track) => {
      const { top, height } = track.getBoundingClientRect()
      const stuckAt = parseFloat(getComputedStyle(track.firstElementChild!).top)
      const y = window.scrollY
      delete track.dataset.skipped
      // Only if the trip was cut short below it
      if (top < stuckAt) jumpTo(y + track.getBoundingClientRect().height - height)
    })
    root.style.overflowAnchor = ''
  }
  // Until the top, or 60 frames of standing still in case the page stops some other way. Frames,
  // not time, so a slow start doesn't count.
  let last = window.scrollY
  let still = 0
  const watch = () => {
    still = window.scrollY === last ? still + 1 : 0
    last = window.scrollY
    if (last < 1 || still > 60) unfold()
    else frame = requestAnimationFrame(watch)
  }
  let frame = requestAnimationFrame(watch)
  takeovers.forEach((type) => window.addEventListener(type, unfold, { passive: true }))
  window.scrollTo({ top: 0 }) // glides where motion is welcome: see scroll-behavior in index.css
}

/** A link to a section that's stuck to the window, such as the one after the early dashboard, would go to
    where it is now. This goes to where it lets go: the end of the section before it. */
function goToStuck(e: MouseEvent, id: string) {
  const section = document.getElementById(id)!
  if (getComputedStyle(section).position !== 'sticky' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  e.preventDefault()
  history.pushState(history.state, '', `#${id}`)
  window.scrollTo({ top: window.scrollY + section.previousElementSibling!.getBoundingClientRect().bottom })
}

/** The case study's sections down the left side of the window. Each one's bar is as long as its
    section is, next to the others, and fills in as it's read. It waits for the cover to scroll
    out from behind it before it shows. A way back to the top sits in the window's bottom right corner. Styled by .case-rail in index.css. */
export default function SectionRail({
  sections,
  cover,
}: {
  sections: { id: string; label: string }[]
  cover: RefObject<HTMLElement | null>
}) {
  const rail = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const links = [...rail.current!.querySelectorAll<HTMLElement>('a')]
    const parts = sections.map(({ id }) => document.getElementById(id)!)

    const update = () => {
      const view = window.innerHeight
      const left = document.documentElement.scrollHeight - view - window.scrollY
      // Where reading is up to: 40% down the window, sinking to the bottom of it at the end of
      // the page, so the last section can finish
      const line = view - Math.min(Math.max(left, 0), view * 0.6)
      let current = 0
      parts.forEach((part, i) => {
        const { top, height } = part.getBoundingClientRect()
        if (top <= line) current = i
        // Not while a track is folded, so the bars keep their lengths
        if (!document.querySelector('[data-skipped]')) links[i].style.flexGrow = String(height)
        links[i].style.setProperty('--read', String(Math.min(Math.max((line - top) / height, 0), 1)))
      })
      // How much of the footer is in view, for the button to stay above
      const footer = document.querySelector('.site-footer')!.getBoundingClientRect().top
      rail.current!.style.setProperty('--footer', `${Math.max(view - footer, 0)}px`)
      setActive(current)
      setShown(cover.current!.getBoundingClientRect().bottom < rail.current!.getBoundingClientRect().top)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    // Sections grow as their pictures load
    const observer = new ResizeObserver(update)
    parts.forEach((part) => observer.observe(part))
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      observer.disconnect()
    }
  }, [sections, cover])

  return (
    <nav ref={rail} aria-label="Case study sections" className="case-rail" data-shown={shown || undefined}>
      {sections.map(({ id, label }, i) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={i === active ? 'location' : undefined}
          onClick={(e) => goToStuck(e, id)}
        >
          {label}
        </a>
      ))}
      <button type="button" onClick={backToTop}>
        back to top
        <span style={{ maskImage: `url("${arrow}")` }} />
      </button>
    </nav>
  )
}
