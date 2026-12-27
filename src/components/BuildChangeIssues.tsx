import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import dashboard from '../assets/images/case-study/build-change/process-dashboard-v1.webp'

/** What was wrong with the early dashboard. `at` is where its number sits on the screen, in percent
    across and down. The view zooms in on it unless `whole`. */
const issues: { at: [number, number]; whole?: boolean; title: string; note: string }[] = [
  {
    at: [3, 8.4],
    title: 'Not enough green',
    note: 'The client wanted to incorporate more green, to match the existing brand.',
  },
  {
    at: [10.8, 30],
    title: 'Labels on the photos',
    note: 'The title and buttons sat on the photo itself, so they would blend into one with a white background.',
  },
  {
    at: [78.6, 12.4],
    title: 'Blue outlines',
    note: 'The filter buttons looked out of place, since nothing else was outlined.',
  },
  {
    at: [7, 43],
    whole: true,
    title: 'State colors',
    note: 'The colors for in queue, processing and done didn’t match the brand either.',
  },
  {
    at: [91, 40.2],
    title: 'Icons with no words',
    note: 'The filter buttons needed to say what they change, not just show an icon.',
  },
  {
    at: [97.7, 97.2],
    whole: true,
    title: 'Too large a frame',
    note: 'The size we designed at didn’t translate well to development, so we made everything smaller.',
  },
  {
    at: [98.2, 71.6],
    title: 'A confusing chevron',
    note: 'It was easy to mistake for scrolling, so we added a scroll button and a new expand button.',
  },
]

const ZOOM = 1.6
/** Phones show the screen much smaller */
const PHONE_ZOOM = 2.4
const PHONE = '(max-width: 767px)'
/** The least time a note stays up the first time through, in ms, however fast the scroll */
const HOLD = 900
const SCROLL_KEYS = [' ', 'PageDown', 'ArrowDown']

/** Zoomed in on a spot, without showing past the screen's edges. Offsets are in percent of the frame. */
function viewOf(zoom: number, issue?: (typeof issues)[number]) {
  const scale = !issue || issue.whole ? 1 : zoom
  const [x, y] = (issue?.at ?? [0, 0]).map((spot) => Math.min(0, Math.max(100 - 100 * scale, 50 - scale * spot)))
  return { scale, x, y }
}

/** The early dashboard, which stays put while the page scrolls through what was wrong with it: each
    issue's number and note pop up in turn. A fast scroll waits for each one. `titles` stay put above it. Styled by .issues in index.css. */
export default function BuildChangeIssues({ titles }: { titles: ReactNode }) {
  const track = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  /** -1 is the whole screen, before the first issue */
  const [active, setActive] = useState(-1)
  const [zoom, setZoom] = useState(ZOOM)

  useEffect(() => {
    /** The first issue not yet read, and when its note came up */
    let next = 0
    let since: number | null = null
    /** Whether the reader is scrolling by hand. Links and the scrollbar go straight past. */
    let byHand = false
    const onHand = (e: Event) => {
      if (!(e instanceof KeyboardEvent) || SCROLL_KEYS.includes(e.key)) byHand = true
    }
    const onJump = () => {
      byHand = false
    }

    /** Keeps the page from passing an unread issue. The stage is stuck, so the wait doesn't show. */
    const hold = () => {
      const outer = track.current!.getBoundingClientRect()
      const { height } = stage.current!.getBoundingClientRect()
      const stepLength = (outer.height - height) / (issues.length + 1)
      const travelled = parseFloat(getComputedStyle(stage.current!).top) - outer.top
      while (next < issues.length && travelled >= stepLength * (next + 1)) {
        since ??= performance.now()
        const over = travelled - stepLength * (next + 1.5) // halfway through its step
        if (over <= 1) return
        if (byHand && performance.now() - since < HOLD) {
          window.scrollTo({ top: window.scrollY - over, behavior: 'instant' })
          return
        }
        next += 1
        since = null
      }
    }

    const update = () => {
      // Holds still while "back to top" has it folded, in SectionRail.tsx
      if ('skipped' in track.current!.dataset) return
      hold()
      setZoom(window.matchMedia(PHONE).matches ? PHONE_ZOOM : ZOOM)
      const outer = track.current!.getBoundingClientRect()
      const inner = stage.current!.getBoundingClientRect()
      const through = (inner.top - outer.top) / (outer.height - inner.height)
      const step = Math.floor(through * (issues.length + 1))
      setActive(Math.min(Math.max(step, 0), issues.length) - 1)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('wheel', onHand, { passive: true })
    window.addEventListener('touchmove', onHand, { passive: true })
    window.addEventListener('keydown', onHand)
    window.addEventListener('pointerdown', onJump)
    window.addEventListener('click', onJump)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('wheel', onHand)
      window.removeEventListener('touchmove', onHand)
      window.removeEventListener('keydown', onHand)
      window.removeEventListener('pointerdown', onJump)
      window.removeEventListener('click', onJump)
    }
  }, [])

  const { scale, x, y } = viewOf(zoom, issues[active])

  return (
    <div ref={track} className="issues" data-skippable style={{ '--steps': issues.length + 1 } as CSSProperties}>
      <div ref={stage} className="issues-stage">
        {titles}
        <div className="issues-view">
          <p className="issues-count" aria-hidden="true">
            {active < 0 ? `${issues.length} issues` : `${active + 1} / ${issues.length}`}
          </p>
          <div className="issues-screen">
            <img
              src={dashboard}
              alt="Early dashboard with rows of photos on pink, blue and green for in queue, processing and done, and blue outlined buttons"
              width={2880}
              height={2352}
              loading="lazy"
              style={{ transform: `translate(${x}%, ${y}%) scale(${scale})` }}
            />
            {issues.map(({ at, title }, i) => (
              <span
                key={title}
                aria-hidden="true"
                className="issues-mark"
                data-on={i === active || undefined}
                style={{ left: `${x + scale * at[0]}%`, top: `${y + scale * at[1]}%` }}
              >
                {i + 1}
              </span>
            ))}
          </div>
          {/* Every note stays in the page for screen readers. Only the current one is seen. */}
          <ol>
            {issues.map((issue, i) => {
              const view = viewOf(zoom, issue)
              const left = view.x + view.scale * issue.at[0]
              const top = view.y + view.scale * issue.at[1]
              return (
                <li
                  key={issue.title}
                  data-on={i === active || undefined}
                  data-side={left > 50 ? 'right' : 'left'}
                  data-above={top > 45 || undefined}
                  style={{ '--x': `${left}%`, '--y': `${top}%` } as CSSProperties}
                >
                  <h3>{issue.title}</h3>
                  <p>{issue.note}</p>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </div>
  )
}
