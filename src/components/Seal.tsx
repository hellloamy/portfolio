import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import stamp from '../assets/images/landing/stamp-mimi.svg'
import lantern from '../assets/images/landing/lantern.svg'
import cloud from '../assets/images/footer/cloud-right.svg'

/** Must match the seal-out animations in index.css */
const CLOSING = 220

/** The red 咪咪 stamp by the name. Clicking it opens a postcard that says what it means. */
export default function Seal() {
  const [state, setState] = useState<'closed' | 'open' | 'closing'>('closed')
  const seal = useRef<HTMLButtonElement>(null)

  return (
    <>
      <button
        ref={seal}
        type="button"
        className="landing-stamp"
        aria-label="The story behind my seal, 咪咪"
        aria-haspopup="dialog"
        onClick={() => setState('open')}
      >
        <img src={stamp} alt="" />
      </button>
      {state !== 'closed' && (
        <Postcard
          closing={state === 'closing'}
          onClose={() => setState('closing')}
          onClosed={() => {
            setState('closed')
            seal.current?.focus({ preventScroll: true })
          }}
        />
      )}
    </>
  )
}

function Postcard({ closing, onClose, onClosed }: { closing: boolean; onClose: () => void; onClosed: () => void }) {
  const card = useRef<HTMLDivElement>(null)
  const closed = useRef(onClosed)
  useEffect(() => {
    closed.current = onClosed
  })

  // The page behind can't be scrolled, clicked or tabbed to while the card is up. This isn't
  // a <dialog>, since that would be drawn over the site's own cursor.
  useEffect(() => {
    const page = document.getElementById('root')!
    const root = document.documentElement
    page.inert = true
    root.style.overflow = 'hidden'
    card.current?.focus({ preventScroll: true })
    return () => {
      page.inert = false
      root.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    if (!closing) return
    const timer = setTimeout(() => {
      // Has to be undone before the focus can go back to the seal
      document.getElementById('root')!.inert = false
      closed.current()
    }, CLOSING)
    return () => clearTimeout(timer)
  }, [closing])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  // On <body> so #root's zoom doesn't shrink it
  return createPortal(
    <div className="seal-overlay" data-closing={closing || undefined} onClick={onClose}>
      <div
        ref={card}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="seal-title"
        className="seal-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clicking off the card or pressing Escape closes it; this is for screen readers */}
        <button type="button" className="sr-only" onClick={onClose}>
          Close
        </button>
        <div className="seal-paper">
          <img src={cloud} alt="" className="seal-cloud" />

          <div className="seal-story">
            <div className="seal-name">
              <img src={stamp} alt="咪咪" className="seal-stamp" />
              <div>
                <h2 id="seal-title">mī mī</h2>
                <p className="seal-meaning">what my family calls me</p>
              </div>
            </div>
            <p>
              a childhood nickname born from how you say my american name, <span className="whitespace-nowrap">ay-mee</span>. my grandparents took the
              &ldquo;mee&rdquo; sound and translated it into mandarin. it stuck, and even now my younger cousins call
              me <span lang="zh-Hans">咪咪姐姐</span>, mimi sister :&rsquo;)
            </p>
          </div>

          <div className="seal-address">
            <Postage />
            <dl>
              <div>
                <dt>from</dt>
                <dd>amy</dd>
              </div>
              <div>
                <dt>to</dt>
                <dd>you</dd>
              </div>
            </dl>
            <p>thanks for being curious :)</p>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

/** A postage stamp with the landing's lantern on it, cancelled with a postmark */
function Postage() {
  return (
    <svg viewBox="0 0 196 150" className="seal-postage" aria-hidden="true">
      <g transform="rotate(2 136 75)">
        <rect x="80" y="4" width="112" height="142" fill="#e4301f" />
        {/* The bites along its edge */}
        <rect
          x="80"
          y="4"
          width="112"
          height="142"
          fill="none"
          stroke="#fff"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="0 10.16"
        />
        <rect x="90" y="14" width="92" height="122" fill="#e8eef2" />
        <image href={lantern} x="96" y="14" width="80" height="112.5" />
      </g>
      <g fill="none" stroke="#2a1410" strokeWidth="1.3" opacity="0.6">
        <circle cx="76" cy="50" r="25" />
        <circle cx="76" cy="50" r="19" />
        {[36, 45, 54, 63].map((y) => (
          <path key={y} d={`M2 ${y}q6-6 12 0t12 0 12 0 12 0`} />
        ))}
      </g>
    </svg>
  )
}
