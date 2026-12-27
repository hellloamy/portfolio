import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import logo from '../assets/images/case-study/build-change/bctap-logo.svg'
import navHome from '../assets/images/case-study/build-change/nav-home.svg'
import navScripts from '../assets/images/case-study/build-change/nav-scripts.svg'
import navSort from '../assets/images/case-study/build-change/nav-sort.svg'
import navUpload from '../assets/images/case-study/build-change/nav-upload.svg'
import { you } from '../lib/buildChangePhotos'
import BuildChangeAvatar from './BuildChangeAvatar'

/** The screens' width in Figma. Everything is laid out at this size, then scaled to fit. */
const WIDTH = 1280
/** On phones the screen stays at least this big, and pans to follow the cursor */
const MIN_SCALE = 0.5
/** How long the cursor takes to reach something, and to rest on it before clicking */
const MOVE = 850
const QUICK_MOVE = 420

const nav = [navHome, navUpload, navScripts, navSort]

/** The cursor goes `to` a data-at, clicks (or scrolls), the scene changes, then it holds for `hold` ms.
    Without a `to`, the scene changes by itself. A `quick` cursor gets there in half the time. */
export type Step<Scene> = { to?: string; set: Partial<Scene>; hold: number; scrolls?: true; quick?: boolean }

/** One of Build Change's screens, playing through `steps` in a loop. The last step should leave
    everything as it was at the `start`. It only plays while it's on screen, and stays on the first scene
    for reduced motion. Needs Noto Sans, which BuildChange.tsx loads. Styled by .bcp in index.css. */
export default function BuildChangeScreen<Scene extends object>({
  title,
  height,
  active,
  start,
  steps,
  isCentered,
  label,
  children,
}: {
  /** Without one, there's no top bar or sidebar */
  title?: string
  height: number
  /** Which of the sidebar's icons is on */
  active?: number
  start: Scene
  steps: Step<Scene>[]
  /** Scenes that phones look at the middle of, instead of following the cursor. `to` is what the cursor
      is on its way to, if it hasn't clicked yet. */
  isCentered?: (scene: Scene, to?: string) => boolean
  /** Says what happens, for screen readers */
  label: string
  children: (scene: Scene) => ReactNode
}) {
  const frame = useRef<HTMLElement>(null)
  const screen = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  const [playing, setPlaying] = useState(false)
  /** Two per step: the cursor is on its way, then it has clicked */
  const [tick, setTick] = useState(0)
  const [cursor, setCursor] = useState({ x: 675, y: 470 })

  const step = steps[Math.floor(tick / 2)]
  const clicked = tick % 2 === 1
  const scene: Scene = Object.assign({}, start, ...steps.slice(0, Math.ceil(tick / 2)).map(({ set }) => set))

  useLayoutEffect(() => {
    const observer = new ResizeObserver(() => setWidth(frame.current!.clientWidth))
    setWidth(frame.current!.clientWidth)
    observer.observe(frame.current!)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting), { threshold: 0.4 })
    observer.observe(frame.current!)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing) return
    if (!clicked && step.to) {
      // Measured against the screen, so the scale and the page's zoom cancel out
      const box = screen.current!.getBoundingClientRect()
      const target = screen.current!.querySelector(`[data-at="${step.to}"]`)!.getBoundingClientRect()
      const unit = WIDTH / box.width
      setCursor({
        x: (target.left + target.width / 2 - box.left) * unit,
        y: (target.top + target.height / 2 - box.top) * unit,
      })
    }
    const wait = clicked ? step.hold : step.to ? (step.quick ? QUICK_MOVE : MOVE) : 0
    const timer = setTimeout(() => setTick((tick + 1) % (steps.length * 2)), wait)
    return () => clearTimeout(timer)
  }, [playing, tick, clicked, step, steps])

  const scale = Math.max(MIN_SCALE, width / WIDTH)
  const focus = isCentered?.(scene, clicked ? undefined : step.to) ? WIDTH / 2 : cursor.x
  const pan = Math.min(Math.max(focus * scale - width / 2, 0), WIDTH * scale - width)

  return (
    <figure
      ref={frame}
      className="bcp"
      role="img"
      aria-label={label}
      style={{ '--height': `${height}px`, '--scale': scale, '--pan': `${-pan}px` } as CSSProperties}
    >
      <div ref={screen} className="bcp-screen" aria-hidden="true">
        {title && (
          <>
            <div className="bcp-nav">
              {nav.map((icon, i) => (
                <img key={icon} src={icon} alt="" data-active={i === active || undefined} />
              ))}
              <BuildChangeAvatar person={you} />
            </div>
            <div className="bcp-top">
              <p>{title}</p>
              <img src={logo} alt="" />
            </div>
          </>
        )}
        {children(scene)}
        <div
          className="bcp-cursor"
          style={{ translate: `${cursor.x}px ${cursor.y}px` }}
          data-quick={step.quick || undefined}
          data-clicked={(clicked && step.to && !step.scrolls) || undefined}
        >
          <svg width="26" height="30" viewBox="0 0 26 30">
            <path
              d="M2 2v21l5.6-5.2 3.6 8.6 4.2-1.8-3.6-8.4h7.7z"
              fill="#000"
              stroke="#fff"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </figure>
  )
}
