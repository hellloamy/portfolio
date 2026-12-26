import { useEffect, useRef, useState, type RefObject } from 'react'
import arrow from '../assets/images/case-study/back-to-top.svg'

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
        links[i].style.flexGrow = String(height)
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
        <a key={id} href={`#${id}`} aria-current={i === active ? 'location' : undefined}>
          {label}
        </a>
      ))}
      {/* Glides up where motion is welcome: see scroll-behavior in index.css */}
      <button type="button" onClick={() => window.scrollTo({ top: 0 })}>
        back to top
        <span style={{ maskImage: `url("${arrow}")` }} />
      </button>
    </nav>
  )
}
