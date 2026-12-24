import { useLayoutEffect, useRef, type RefObject } from 'react'
import { useLocation } from 'react-router-dom'

type Point = [number, number]

/** Turns the slice of p between a and b into its own 0 to 1 progress. */
const seg = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)))
const io = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const out = (t: number) => 1 - Math.pow(1 - t, 3)
const mix = (a: number, b: number, t: number) => a + (b - a) * t

/** The glow: a flat 12-sided shape, slightly uneven like the rest of the artwork. */
function gon(cx: number, cy: number, r: number, turn: number): Point[] {
  return Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6 + turn
    const k = Math.max(0.1, r) * (i % 2 ? 1.03 : 0.97)
    return [cx + Math.cos(a) * k, cy + Math.sin(a) * k]
  })
}
const px = (points: Point[]) => points.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',')

/** Radii of the three stepped holes in the night, and of the warm light inside them */
const GLOWS = [300, 368, 440]
const WARM = 435

/** The big lantern's paper, by its fill in lantern.svg, and what each turns to when lit */
const PAPER: Record<string, [from: number[], to: number[]]> = {
  '#FF6B2C': [[255, 107, 44], [255, 190, 92]],
  '#E4301F': [[228, 48, 31], [255, 112, 48]],
  '#B4161B': [[180, 22, 27], [226, 58, 32]],
}

/** How far scrolling can sway the lantern, in degrees */
const MAX_SWAY = 12

/** Must match the phone layout's media query in index.css */
const PHONE = '(max-width: 559px), (max-width: 899px) and (max-aspect-ratio: 9/10)'

// When each beat starts and ends, as shares of the pinned scroll
const WIDE = {
  night: [0.01, 0.2], on: [0.13, 0.25], lit: [0.1, 0.2], unlit: [0.25, 0.36],
  rise: [0.22, 0.58], fade: [0.3, 0.54], shrink: [0.22, 0.48], left: [0.42, 0.6], right: [0.6, 0.82],
  morning: [0.84, 0.98], hoist: [0.84, 1],
} as const
// Shorter and simpler: no swing across, and the words fade rather than climb past the lantern
const NARROW = {
  night: [0.01, 0.22], on: [0.12, 0.28], lit: [0.1, 0.22], unlit: [0.3, 0.42],
  rise: [0.28, 0.72], fade: [0.36, 0.62], shrink: [0.28, 0.6], left: [0.28, 0.6], right: [2, 3],
  morning: [0.76, 0.97], hoist: [0.76, 1],
} as const

/**
 * Plays the landing-to-projects transition from the page's scroll position: night falls,
 * the projects rise in the dark, the lantern swings across them, then it's morning.
 * Everything comes from one number, p, so scrolling back up plays it in reverse.
 */
export function useLanternScroll(root: RefObject<HTMLElement | null>) {
  const jump = useRef<(y?: number) => void>(() => {})

  useLayoutEffect(() => {
    const el = root.current!
    const all = (name: string) => [...el.querySelectorAll<HTMLElement>(`[data-l~="${name}"]`)]
    const one = (name: string) => all(name)[0]
    const pinEl = one('pin')
    const scene = one('scene')
    const roofs = all('roofs')
    const lit = one('lit')
    const words = all('words')
    const nightWords = one('night-words')
    const projects = one('projects')
    const warm = one('warm')
    const dims = all('dim')
    const hang = one('hang')
    const lantern = hang.querySelector<HTMLElement>('.landing-lantern')!
    const paper = [...lantern.querySelectorAll('.lantern > polygon')].flatMap((node) => {
      const colors = PAPER[node.getAttribute('fill') ?? '']
      return colors ? [{ node, colors }] : []
    })

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    const phone = window.matchMedia(PHONE)
    const size = { w: 0, h: 0, pin: 1, zoom: 1, unit: 1, x: 0, y: 0, left: 0, right: 0 }
    let y = 0 // the scroll position being drawn, which eases towards the real one
    let angle = 0
    let speed = 0
    let frame = 0
    let last = 0
    let glowing = -1

    function measure() {
      const layer = warm.getBoundingClientRect()
      size.w = layer.width
      size.h = layer.height
      size.pin = pinEl.getBoundingClientRect().height
      // The projects sit in #root's zoom, so their lengths aren't real pixels
      size.zoom = projects.getBoundingClientRect().width / projects.offsetWidth || 1
      // One pixel of the 1280x832 reference, and the middle of the lantern's body
      size.unit = lantern.offsetWidth / 566
      size.x = lantern.offsetLeft + lantern.offsetWidth / 2
      size.y = lantern.offsetTop + lantern.offsetHeight * 0.4375
      const columns = [...el.querySelectorAll('[data-column]')].map((c) => c.getBoundingClientRect())
      const middle = (box?: DOMRect) => (box?.width && !phone.matches ? box.left + box.width / 2 : size.w / 2)
      size.left = middle(columns[0])
      size.right = middle(columns[1])
    }

    function show(node: HTMLElement, opacity: number) {
      node.style.opacity = String(opacity)
      node.style.visibility = opacity > 0 ? 'visible' : 'hidden'
    }

    function draw() {
      const p = calm.matches ? 0 : Math.min(1, y / size.pin)
      const beats = phone.matches ? NARROW : WIDE
      const at = (beat: keyof typeof WIDE) => seg(p, beats[beat][0], beats[beat][1])
      const { w, h, unit } = size
      const night = io(at('night'))
      const on = out(at('on'))
      const morning = io(at('morning'))
      const rise = io(at('rise'))
      const gone = at('fade')
      const x1 = io(at('left'))
      const x2 = io(at('right'))
      const arc = Math.sin(x2 * Math.PI)

      projects.style.transform = calm.matches || rise === 1 ? '' : `translateY(${(h * (1 - rise)) / size.zoom}px)`

      // The town never scrolls. It fades into the night behind the projects.
      show(scene, 1 - gone)
      for (const node of roofs) {
        node.style.transformOrigin = '38% 55%'
        node.style.transform = gone ? `translateY(${gone * -26 * unit}px) scale(${1 + gone * 0.05})` : ''
      }
      show(lit, Math.min(at('lit'), 1 - at('unlit')))

      const wordsLeft = phone.matches ? 1 - at('unlit') : 1
      for (const node of words) {
        node.style.transform = rise && !phone.matches ? `translateY(${-h * rise}px)` : ''
        node.style.opacity = String(wordsLeft)
      }
      show(nightWords, rise < 1 ? seg(night, 0.3, 0.6) : 0)

      // The lantern comes down with you, then swings across to the other covers
      const k = mix(1, 0.44, io(at('shrink')))
      const cx = mix(mix(size.x, size.left, x1), size.right, x2)
      const cy = mix(size.y, h * 0.397, x1) + arc * 80 * unit
      const up = io(at('hoist')) * h * 0.914
      hang.style.visibility = p < 1 ? 'visible' : 'hidden'
      hang.style.transform =
        p || angle
          ? `translate(${cx}px, ${cy - up}px) scale(${k}) translateY(${-size.y}px) rotate(${angle * 0.9 - arc * 9}deg) translateX(${-size.x}px)`
          : ''
      if (glowing !== on) {
        glowing = on
        for (const { node, colors: [from, to] } of paper) {
          node.setAttribute('fill', `rgb(${from.map((v, i) => Math.round(mix(v, to[i], on))).join(',')})`)
        }
      }

      const turn = p * 1.4
      const spread = unit * (1 + morning * 3)
      show(warm, on * (1 - morning))
      warm.style.clipPath = `polygon(${px(gon(cx, cy, WARM * spread, turn + 0.26))})`
      dims.forEach((dim, i) => {
        show(dim, night * (1 - morning))
        const hole = gon(cx, cy, GLOWS[i] * on * spread, turn + i * 0.13)
        dim.style.clipPath = `polygon(evenodd, 0px 0px, ${w}px 0px, ${w}px ${h}px, 0px ${h}px, 0px 0px, ${px([...hole, hole[0]])}, 0px 0px)`
      })
    }

    function tick(now: number) {
      frame = 0
      if (calm.matches) {
        angle = speed = 0
        draw()
        return
      }
      const target = Math.min(window.scrollY, size.pin)
      // Eased per 60th of a second, so it feels the same on faster screens
      const step = Math.min(now - last, 50) / (1000 / 60)
      last = now
      const from = y
      y += (target - y) * (1 - Math.pow(0.85, step))
      // On a fast flick, morning still arrives before the pinned screen is far behind
      y = Math.min(size.pin, Math.max(y, window.scrollY - 400))
      const push = Math.min(20 * step, Math.max(-20 * step, y - from)) // a long jump shouldn't fling it
      speed = (speed + push * 0.016 - angle * 0.012 * step) * Math.pow(0.95, step)
      angle = Math.min(MAX_SWAY, Math.max(-MAX_SWAY, angle + speed * step))
      const rest = Math.abs(target - y) < 0.3 && Math.abs(angle) < 0.03 && Math.abs(speed) < 0.01
      if (rest) {
        y = target
        angle = speed = 0
      }
      draw()
      if (!rest) frame = requestAnimationFrame(tick)
    }

    function wake() {
      if (frame) return
      last = performance.now() - 1000 / 60
      frame = requestAnimationFrame(tick)
    }

    /** Puts everything where it belongs for the current scroll position, without easing. */
    function settle() {
      measure()
      y = Math.min(window.scrollY, size.pin)
      angle = speed = 0
      draw()
    }

    function resize() {
      const before = size.pin
      measure()
      y = Math.min(size.pin, (y / before) * size.pin)
      draw()
      wake()
    }

    jump.current = (offset = 0) => {
      measure()
      // With reduced motion there's no pin: the projects simply follow the landing
      const top = calm.matches ? projects.getBoundingClientRect().top + window.scrollY : size.pin
      window.scrollTo({ top: top + offset, behavior: 'instant' })
      settle()
    }

    // Tabbing to a project that's still in the dark goes straight to it in daylight
    function onFocus(e: FocusEvent) {
      const target = e.target as HTMLElement
      if (calm.matches || y >= size.pin || !target.matches(':focus-visible')) return
      const offset = target.getBoundingClientRect().top - projects.getBoundingClientRect().top
      jump.current(Math.max(0, offset - 110))
    }

    settle()

    const observer = new ResizeObserver(resize)
    observer.observe(warm)
    observer.observe(pinEl)
    observer.observe(projects)
    window.addEventListener('scroll', wake, { passive: true })
    projects.addEventListener('focusin', onFocus)
    calm.addEventListener('change', settle)
    phone.addEventListener('change', settle)
    return () => {
      cancelAnimationFrame(frame)
      // Hand the paper back its own colours, which is how it's found again on a remount
      for (const { node, colors } of paper) {
        node.setAttribute('fill', Object.keys(PAPER).find((fill) => PAPER[fill] === colors)!)
      }
      observer.disconnect()
      window.removeEventListener('scroll', wake)
      projects.removeEventListener('focusin', onFocus)
      calm.removeEventListener('change', settle)
      phone.removeEventListener('change', settle)
    }
  }, [root])

  // The nav's "work" link skips the transition, from this page or any other. The key
  // changes on every click, so it works again after scrolling away.
  const { hash, key } = useLocation()
  useLayoutEffect(() => {
    if (hash === '#work') jump.current()
  }, [hash, key])
}
