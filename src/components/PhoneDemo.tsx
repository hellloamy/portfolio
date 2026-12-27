import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

/** The screen's width, which everything on it is laid out at */
const WIDTH = 393
/** From the finger touching down to the screen reacting */
const TAP = 300
const SWIPE = 120
/** How far the finger travels in a swipe */
const REACH = { left: [-190, 0], right: [190, 0], up: [0, -260], down: [0, 260] }

/** The finger taps `to`, a data-at, or swipes across it. Without a `to`, it swipes the middle of the page.
    Then the scene changes and holds for `hold` ms. Without either, the scene changes by itself. */
export type PhoneStep<Scene> = {
  to?: string
  swipe?: keyof typeof REACH
  set: Partial<Scene>
  hold: number
}

export type PhoneFlow<Scene> = {
  start: Scene
  steps: PhoneStep<Scene>[]
  /** The scene for reduced motion */
  still: Scene
  /** Says what happens, for screen readers */
  label: string
}

type Touch = { id: number; x: number; y: number; dx: number; dy: number }

/** A prototype on a phone, playing through a flow in a loop. The last step should leave everything as it
    was at the start. It only plays while it's on screen, and shows one still scene for reduced motion.
    `photos` load before it plays. Styled by .xp in index.css. */
export default function PhoneDemo<Scene extends object>({
  flow: { start, steps, still, label },
  photos,
  children,
}: {
  flow: PhoneFlow<Scene>
  photos?: string[]
  children: (scene: Scene) => ReactNode
}) {
  const frame = useRef<HTMLDivElement>(null)
  const screen = useRef<HTMLDivElement>(null)
  const [reduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [playing, setPlaying] = useState(false)
  /** Two per step: the finger touches down, then the screen reacts */
  const [tick, setTick] = useState(0)
  const [touch, setTouch] = useState<Touch>()

  const step = steps[Math.floor(tick / 2)]
  const reacted = tick % 2 === 1
  const scene: Scene = reduced
    ? still
    : Object.assign({}, start, ...steps.slice(0, Math.ceil(tick / 2)).map(({ set }) => set))

  useEffect(() => {
    if (reduced) return
    const observer = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting), { threshold: 0.4 })
    observer.observe(frame.current!)
    return () => observer.disconnect()
  }, [reduced])

  useEffect(() => {
    if (playing) photos?.forEach((src) => (new Image().src = src))
  }, [playing, photos])

  useEffect(() => {
    if (!playing) return
    const touches = step.to || step.swipe
    if (!reacted && touches) {
      const [dx, dy] = step.swipe ? REACH[step.swipe] : [0, 0]
      let x = WIDTH / 2
      let y = 480
      if (step.to) {
        // Measured against the screen, so the scale and the page's zoom cancel out
        const box = screen.current!.getBoundingClientRect()
        const target = screen.current!.querySelector(`[data-at="${step.to}"]`)!.getBoundingClientRect()
        const unit = WIDTH / box.width
        x = (target.left + target.width / 2 - box.left) * unit
        y = (target.top + target.height / 2 - box.top) * unit
      }
      setTouch({ id: tick, x: x - dx / 2, y: y - dy / 2, dx, dy })
    }
    const wait = reacted ? step.hold : step.swipe ? SWIPE : step.to ? TAP : 0
    const timer = setTimeout(() => setTick((tick + 1) % (steps.length * 2)), wait)
    return () => clearTimeout(timer)
  }, [playing, tick, reacted, step, steps])

  return (
    <div ref={frame} className="x-clip" role="img" aria-label={label}>
      <div className="xp" aria-hidden="true">
        <div className="xp-frame">
          <div ref={screen} className="xp-screen">
            {children(scene)}
            {touch && (
              <div
                key={touch.id}
                className="xp-touch"
                data-swipe={touch.dx || touch.dy ? true : undefined}
                style={{ left: touch.x, top: touch.y, '--to': `${touch.dx}px ${touch.dy}px` } as CSSProperties}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
