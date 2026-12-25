import { useState } from 'react'
import { useTyping } from './useTyping'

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
  const count = useTyping(open, FULL, PER_LETTER)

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
