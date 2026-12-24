import { useEffect, useRef } from 'react'
import lanternSvg from '../assets/images/landing/lantern.svg?raw'

/** Where things hang from in lantern.svg's own 640x900 space. */
const HOOK = '320 0'
const TASSEL_KNOT = '320 640'

const MAX_ANGLE = 0.55
const STEP = 1 / 240

/**
 * The lantern hangs still until someone plays with it: drag it and let go, or
 * click it for a nudge. It swings like a pendulum with the tassel trailing behind,
 * then settles and the animation loop stops.
 */
export default function Lantern({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  // Angles are radians, clockwise positive to match SVG's rotate()
  const sim = useRef({ angle: 0, speed: 0, tassel: 0, tasselSpeed: 0, target: null as number | null, frame: 0, last: 0 })
  const grab = useRef<{ offset: number; x: number; y: number; moved: boolean } | null>(null)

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
    ref.current?.querySelector('.tassel')?.setAttribute('transform', `rotate(${s.tassel * deg} ${TASSEL_KNOT})`)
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
      }

      const still = [s.angle, s.speed, s.tassel, s.tasselSpeed].every((v) => Math.abs(v) < 0.002)
      if (still && !s.target) {
        s.angle = s.speed = s.tassel = s.tasselSpeed = 0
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
    if (!g) return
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
    // A click pushes it away from the side that was clicked
    if (g && !g.moved) nudge(pointerAngle(e) > sim.current.angle ? -1 : 1)
  }

  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      aria-label="Swing the lantern"
      data-draggable
     
      className={`landing-lantern ${className}`}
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
