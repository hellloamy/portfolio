import { useEffect, useLayoutEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { useNavigationType } from 'react-router-dom'
import back from '../assets/images/seal-intro/back.webp'
import front from '../assets/images/seal-intro/front.webp'
import flap from '../assets/images/seal-intro/flap.webp'
import flapOpen from '../assets/images/seal-intro/flap-open.webp'
import letter from '../assets/images/seal-intro/letter.webp'
import stamp from '../assets/images/seal-intro/stamp.webp'
import burst from '../assets/images/seal-intro/burst.webp'
import petal from '../assets/images/seal-intro/petal.webp'
import seal from '../assets/images/seal-intro/seal.webp'

const ART = [back, front, flap, flapOpen, letter, stamp, burst, petal, seal]

/** How long the envelope scene runs (see the seal-* keyframes in index.css), then the panel lifts away. */
const PLAY_MS = 3100
const EXIT_MS = 800
/** Never hold the page hostage to a slow connection: start with whatever has loaded. */
const MAX_LOAD_MS = 1500

const PANEL_COLOR = '#fde4ec'

/** Where each petal lands relative to the seal, and how far it spins on the way. */
const PETALS = [
  { x: -325, y: -150, r: -150 },
  { x: -300, y: 70, r: -70 },
  { x: 320, y: -175, r: 130 },
  { x: 310, y: 40, r: 210 },
  { x: 90, y: -285, r: 40 },
]

/** Read-only so it stays safe to call during render, including StrictMode's double pass. */
function canPlay() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  // Phones sit this one out, as with IntroSplash: iOS paints its own toolbar strips,
  // which can't travel with the panel.
  return window.matchMedia('(min-width: 768px)').matches
}

/** The scene is drawn on a 560x360 envelope; fit it, plus its open flap, to the window. */
function sceneScale() {
  return Math.min(1.25, window.innerHeight / 780, window.innerWidth / 820)
}

/** One layer of artwork: a strip of three redrawn frames that index.css flips through. */
function Ink({ src, w, h, className = '', style }: { src: string; w: number; h: number; className?: string; style?: CSSProperties }) {
  return (
    <div
      className={`seal-ink ${className}`}
      style={{ width: w, height: h, backgroundImage: `url(${src})`, '--strip': `${-w * 3}px`, ...style } as CSSProperties}
    />
  )
}

type State = 'loading' | 'playing' | 'leaving' | 'done'

export default function SealIntro() {
  // 'POP' is a fresh document load, 'PUSH' an in-site link, so this plays on refresh
  // but not when navigating back to Home from the nav.
  const navigationType = useNavigationType()
  const [state, setState] = useState<State>(() => (canPlay() && navigationType === 'POP' ? 'loading' : 'done'))
  const [scale] = useState(sceneScale)

  // Cursor hidden and page locked for as long as the panel is up.
  const showing = state !== 'done'
  useLayoutEffect(() => {
    if (!showing) return
    window.scrollTo(0, 0)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.dataset.intro = ''
    return () => {
      document.body.style.overflow = previousOverflow
      delete document.documentElement.dataset.intro
    }
  }, [showing])

  useEffect(() => {
    if (state === 'loading') {
      let cancelled = false
      const start = () => {
        if (!cancelled) setState('playing')
      }
      const timeout = setTimeout(start, MAX_LOAD_MS)
      Promise.allSettled(
        ART.map((src) => {
          const img = new Image()
          img.src = src
          return img.decode()
        }),
      ).then(start)
      return () => {
        cancelled = true
        clearTimeout(timeout)
      }
    }
    if (state === 'playing') {
      const id = setTimeout(() => setState('leaving'), PLAY_MS)
      return () => clearTimeout(id)
    }
    if (state === 'leaving') {
      const id = setTimeout(() => setState('done'), EXIT_MS)
      return () => clearTimeout(id)
    }
  }, [state])

  if (state === 'done') return null

  // Portalled to <body> so the page's 66.667% zoom doesn't shrink it. Absolute rather
  // than fixed keeps Safari from tinting its toolbars with the panel's pink.
  return createPortal(
    <div
      aria-hidden="true"
      className={`seal-intro absolute inset-x-0 top-0 z-[100] flex h-screen items-center justify-center overflow-hidden ${
        state === 'leaving' ? 'is-leaving' : ''
      }`}
      style={{ backgroundColor: PANEL_COLOR }}
    >
      {state !== 'loading' && (
        <div className="shrink-0" style={{ transform: `scale(${scale})` }}>
          <div className="seal-mail">
            <div className="seal-scene">
              {/* Art carries a 12px bleed for its rough edges, hence the -12 offsets */}
              <Ink src={flapOpen} w={584} h={260} className="seal-flap-open" style={{ left: -12, top: -248 }} />
              <Ink src={back} w={584} h={384} style={{ left: -12, top: -12 }} />
              <Ink src={letter} w={494} h={324} className="seal-letter" style={{ left: 33, top: 20 }} />
              <Ink src={front} w={584} h={384} style={{ left: -12, top: -12 }} />
              <Ink src={flap} w={584} h={260} className="seal-flap-closed" style={{ left: -12, top: -12 }} />

              <Ink src={burst} w={444} h={444} className="seal-burst" style={{ left: 58, top: -17 }} />
              <img src={seal} alt="" className="seal-mark" />
              {PETALS.map((p) => (
                <div
                  key={p.r}
                  className="seal-petal"
                  style={{ '--x': `${p.x}px`, '--y': `${p.y}px`, '--r': `${p.r}deg` } as CSSProperties}
                >
                  <Ink src={petal} w={72} h={82} />
                </div>
              ))}
              <Ink src={stamp} w={170} h={356} className="seal-stamp" style={{ left: 195, top: -32 }} />
            </div>
          </div>
        </div>
      )}
    </div>,
    document.body,
  )
}
