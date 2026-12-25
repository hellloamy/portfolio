import { useEffect, useRef, useState } from 'react'

/** Each letter of "uiuc" and what grows out of it */
const PARTS = [
  ['u', 'niversity of '],
  ['i', 'llinois '],
  ['u', 'rbana-'],
  ['c', 'hampaign'],
]
const FULL = PARTS.reduce((sum, [, rest]) => sum + rest.length, 0)
const PER_LETTER = 12 // ms

/** Must match the .landing-line media query in index.css, which gives it room to grow */
const ROOMY = '(min-width: 900px) and (min-height: 500px) and (hover: hover)'

/** The name with this many letters typed, filling in from the left */
function typed(count: number) {
  return PARTS.map(([initial, rest]) => {
    const some = rest.slice(0, Math.max(0, count))
    count -= rest.length
    return initial + some
  }).join('')
}

/** The landing's third line. Hovering "uiuc" types it out in full, and leaving folds it back. */
export default function Studying() {
  const [open, setOpen] = useState(false)
  const [count, setCount] = useState(0)
  const shown = useRef(0)

  useEffect(() => {
    const target = open ? FULL : 0
    const from = shown.current
    if (from === target) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const began = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const letters = calm ? FULL : Math.max(0, Math.floor((now - began) / PER_LETTER))
      shown.current = open ? Math.min(target, from + letters) : Math.max(target, from - letters)
      setCount(shown.current)
      if (shown.current !== target) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [open])

  return (
    // Closes on leaving the whole line, since the name can move out from under the mouse
    <p className="landing-line" onMouseLeave={() => setOpen(false)}>
      <b>cs&nbsp;+&nbsp;advertising</b>{' '}
      <b
        className="landing-chip landing-school"
        data-open={open || count > 0 || undefined}
        onMouseEnter={() => window.matchMedia(ROOMY).matches && setOpen(true)}
      >
        <span className="font-normal">@&nbsp;</span>
        <span aria-hidden="true">{typed(count)}</span>
        <span className="sr-only">University of Illinois Urbana-Champaign</span>
      </b>
    </p>
  )
}
