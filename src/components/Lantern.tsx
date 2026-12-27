import { useEffect, useRef } from 'react'
import lanternSvg from '../assets/images/landing/lantern.svg?raw'

/** Where it hangs from in lantern.svg's own 640x900 space. The tassel's own pivots are in index.css. */
const HOOK = '320 0'

const MAX_ANGLE = 0.55
const STEP = 1 / 240
/** The fastest brushing past can get it going, so doing it over and over doesn't fling it */
const MAX_BRUSH = 1.1

/**
 * The lantern hangs still until someone plays with it: brush past it with the mouse,
 * drag it and let go, or tap it on a touch screen. It swings like a pendulum with the tassel trailing behind,
 * and the tassel's strands trailing behind that, then settles and the animation loop stops.
 * At rest only the tassel moves, stirring in a light breeze, which is all in index.css.
 */
export default function Lantern({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  // Angles are radians, clockwise positive to match SVG's rotate()
  const sim = useRef({ angle: 0, speed: 0, tassel: 0, tasselSpeed: 0, strands: 0, strandsSpeed: 0, target: null as number | null, frame: 0, last: 0 })
  const grab = useRef<{ offset: number; x: number; y: number; moved: boolean } | null>(null)
  const entered = useRef(false)

  useEffect(() => {
    const s = sim.current
    return () => {
      cancelAnimationFrame(s.frame)
      s.frame = 0
    }
  }, [])

  function draw() {
    const s = sim.current
    const deg = 180 / Math.PI
    ref.current?.querySelector('.lantern')?.setAttribute('transform', `rotate(${s.angle * deg} ${HOOK})`)
    // Read by the tassel's styles, which add the breeze on top
    ref.current?.style.setProperty('--tassel', `${s.tassel * deg}deg`)
    ref.current?.style.setProperty('--strands', `${s.strands * deg}deg`)
    // Lets the cursor recolour when the lantern swings out from under it
    document.dispatchEvent(new Event('lantern-swing'))
  }

  function wake() {
    const s = sim.current
    if (s.frame) return
    // With reduced motion it eases back to rest instead of swinging to and fro
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    s.last = performance.now()

    const tick = (now: number) => {
      const elapsed = Math.min(Math.max((now - s.last) / 1000, 0), 0.05)
      s.last = now
      const steps = Math.max(1, Math.round(elapsed / STEP))
      const dt = elapsed / steps
      for (let i = 0; i < steps; i++) {
        const pull =
          s.target === null
            ? -9 * s.angle - (calm ? 6 : 0.6) * s.speed
            : 160 * (s.target - s.angle) - 20 * s.speed
        s.speed += pull * dt
        s.angle += s.speed * dt
        // The tassel is dragged along by the lantern's acceleration, so it lags
        const trail = -45 * s.tassel - (calm ? 14 : 2.4) * s.tasselSpeed - 1.6 * pull
        s.tasselSpeed += trail * dt
        s.tassel = Math.min(Math.max(s.tassel + s.tasselSpeed * dt, -0.6), 0.6)
        // And the strands are dragged along by the tassel in the same way
        const flick = -70 * s.strands - (calm ? 16 : 5) * s.strandsSpeed - 3 * trail
        s.strandsSpeed += flick * dt
        s.strands = Math.min(Math.max(s.strands + s.strandsSpeed * dt, -0.3), 0.3)
      }

      const still = [s.angle, s.speed, s.tassel, s.tasselSpeed, s.strands, s.strandsSpeed].every((v) => Math.abs(v) < 0.002)
      if (still && !s.target) {
        s.angle = s.speed = s.tassel = s.tasselSpeed = s.strands = s.strandsSpeed = 0
        s.frame = 0
      } else {
        s.frame = requestAnimationFrame(tick)
      }
      draw()
    }
    s.frame = requestAnimationFrame(tick)
  }

  function nudge(direction: number) {
    sim.current.speed += direction * 0.6
    wake()
  }

  /** The mouse pushes it the way it was going as it came in, and harder the faster it was */
  function brush(e: React.PointerEvent) {
    // Moving right swings it counterclockwise. Straight up or down pushes from the nearer side.
    const across = e.nativeEvent.movementX
    const direction = across ? -Math.sign(across) : pointerAngle(e) > sim.current.angle ? -1 : 1
    const push = direction * Math.min(0.4 + Math.abs(across) / 60, 0.9)
    const s = sim.current
    if (Math.abs(s.speed + push) > MAX_BRUSH && Math.sign(s.speed) === direction) {
      s.speed = direction * Math.max(MAX_BRUSH, Math.abs(s.speed))
    } else {
      s.speed += push
    }
    wake()
  }

  /** The angle of the pointer as seen from the hook, which is the top centre of the box. */
  function pointerAngle(e: React.PointerEvent) {
    const box = ref.current!.getBoundingClientRect()
    return Math.atan2(box.left + box.width / 2 - e.clientX, Math.max(e.clientY - box.top, 40))
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    grab.current = { offset: pointerAngle(e) - sim.current.angle, x: e.clientX, y: e.clientY, moved: false }
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const g = grab.current
    if (!g) {
      // Waits for a real move, since the lantern can also swing into a mouse that's still
      if (entered.current && e.pointerType === 'mouse' && !e.buttons) {
        entered.current = false
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) brush(e)
      }
      return
    }
    if (!g.moved && Math.hypot(e.clientX - g.x, e.clientY - g.y) < 4) return
    g.moved = true
    sim.current.target = Math.min(Math.max(pointerAngle(e) - g.offset, -MAX_ANGLE), MAX_ANGLE)
    wake()
  }

  function release() {
    grab.current = null
    sim.current.target = null
  }

  function onPointerUp(e: React.PointerEvent<HTMLDivElement>) {
    const g = grab.current
    release()
    // There's no hover on a touch screen, so a tap pushes it away from the side that was tapped
    if (g && !g.moved && e.pointerType !== 'mouse') nudge(pointerAngle(e) > sim.current.angle ? -1 : 1)
  }

  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      aria-label="Swing the lantern"
      data-draggable
      className={`landing-lantern ${className}`}
      onPointerEnter={() => (entered.current = true)}
      onPointerLeave={() => (entered.current = false)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={release}
      onKeyDown={(e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return
        e.preventDefault()
        if (!e.repeat) nudge(1)
      }}
      dangerouslySetInnerHTML={{ __html: lanternSvg }}
    />
  )
}
