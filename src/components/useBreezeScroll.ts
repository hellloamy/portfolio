import { useLayoutEffect, useRef, type RefObject } from 'react'
import { useLocation } from 'react-router-dom'

/** Turns the slice of p between a and b into its own 0 to 1 progress. */
const seg = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)))
const io = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const out = (t: number) => 1 - Math.pow(1 - t, 3)
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const DEG = 180 / Math.PI

/** roofs.svg is drawn mirrored: x on its canvas is this minus x in its shapes */
const MIRROR = 1440

/**
 * The leaves that fly, as [cluster, leaf, when it lets go] with clusters in roofs.svg's
 * order. Every branch loses some. The first leaf lands on the first cover.
 */
const FLYERS = [
  [2, 0, 0.07], [1, 0, 0.104], [3, 2, 0.138], [3, 1, 0.172], [2, 1, 0.206],
  [1, 3, 0.24], [0, 1, 0.274], [1, 1, 0.308], [2, 3, 0.342],
  // These branches start out behind the lantern, so they wait until it has moved away
  [7, 2, 0.26], [6, 1, 0.29], [5, 2, 0.325], [4, 1, 0.355],
  [7, 1, 0.38], [6, 2, 0.4], [5, 1, 0.42], [4, 2, 0.44],
]
/** Places in that list that also fly on phones: one from each branch */
const PHONE_FLYERS = [0, 1, 3, 6, 9, 10, 11, 12]

/**
 * When the town starts and finishes fading. On phones the words' paper scrolls straight up
 * over it, so it clears out sooner, and the leaves let go sooner to leave while it's there.
 */
const FADE = [0.22, 0.72]
const PHONE_FADE = [0.04, 0.36]
const PHONE_HURRY = 0.6

/** How long a leaf is in the air, and when the first one lands */
const FLIGHT = 0.56
const LANDED = 0.66
/** Share of a flight spent easing away from the stem, which is itself swaying */
const PART = 0.2

/** The first leaf rests on its cover this long, then drifts off and fades, both in ms */
const REST = 3000
const LEAVE = 2800
/** How long it takes to go when it's knocked off instead */
const PUSHED = 1900

/** What a leaf turns into as it comes forward from the bamboo to the covers */
const NEAR_COLOR = [134, 174, 162]
const NEAR_SIZE = 1.3

/** How far scrolling can sway the lantern on top of the gust, in degrees */
const MAX_SWAY = 12

/** How covers arrive, by column then row: tilt in degrees, sideways offset in px */
const ARRIVALS = [
  [[-2.5, -26], [-2, -24]],
  [[2, 34], [2, 30]],
]

/** Must match the phone layout's media query in index.css */
const PHONE = '(max-width: 559px), (max-width: 899px) and (max-aspect-ratio: 9/10)'

const points = (node: Element) =>
  node
    .getAttribute('points')!
    .trim()
    .split(/\s+/)
    .map((pair) => pair.split(',').map(Number))

/**
 * Plays the landing-to-projects breeze from the page's scroll position. Everything comes
 * from one number, p, which goes from 0 to 1 over the first screen of scroll, so scrolling
 * back up plays it in reverse and the leaves return to their stems.
 */
export function useBreezeScroll(root: RefObject<HTMLElement | null>) {
  const jump = useRef(() => {})

  useLayoutEffect(() => {
    const el = root.current!
    const one = <T extends Element = HTMLElement>(name: string) => el.querySelector<T>(`[data-l="${name}"]`)!
    const scene = one('scene')
    const opening = one('opening')
    const projects = one('projects')
    const hang = one('hang')
    const air = one<SVGSVGElement>('air')
    const landed = one<SVGSVGElement>('landed')
    const lantern = hang.querySelector<HTMLElement>('.landing-lantern')!
    const roofs = one('roofs').querySelector('svg')!

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    const phone = window.matchMedia(PHONE)

    // Every leaf on the bamboo, with the point where its cluster meets the twig
    const clusters = [...roofs.querySelectorAll('.leaf')].map((group) => {
      const [x, y] = group.parentElement!.getAttribute('transform')!.match(/-?[\d.]+/g)!.map(Number)
      return [...group.querySelectorAll('polygon')].map((node) => ({ node, x, y }))
    })
    const leaves = clusters.flat()

    const flyers = FLYERS.map(([cluster, index, go], n) => {
      const leaf = clusters[cluster][index]
      // The same shape as it appears on screen, measured from its stem
      const shape = points(leaf.node).map(([x, y]) => [leaf.x - x, y - leaf.y])
      const tip = shape.reduce((far, point) => (Math.hypot(...point) > Math.hypot(...far) ? point : far))
      const color = leaf.node.getAttribute('fill')!
      const twin = document.createElementNS('http://www.w3.org/2000/svg', 'polygon')
      twin.setAttribute('points', shape.map((point) => point.map((v) => +v.toFixed(2)).join()).join(' '))
      twin.style.visibility = 'hidden'
      return {
        ...leaf,
        n,
        go,
        twin,
        color: [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16)),
        /** The turn that lays it flat along a cover's top edge */
        flat: 361.5 - Math.atan2(tip[1], tip[0]) * DEG,
      }
    })
    // The first to go is drawn at the back, as it was on the bamboo
    air.append(...flyers.map((leaf) => leaf.twin))
    const rider = flyers[0].twin.cloneNode() as SVGPolygonElement
    rider.setAttribute('fill', `rgb(${NEAR_COLOR.join()})`)
    // An unseen outline around it, so it's easier to catch with the mouse
    rider.setAttribute('stroke', 'transparent')
    rider.setAttribute('stroke-width', '16')
    rider.style.pointerEvents = 'none'
    landed.append(rider)

    const size = { w: 0, h: 1, zoom: 1, art: 1, unit: 1, left: 0, top: 0, x: 0, y: 0, past: 0, below: 0 }
    let cards: { node: HTMLElement; tilt: number; dx: number; start: number }[] = []
    let y = 0 // the scroll position being drawn, which eases towards the real one
    let angle = 0
    let speed = 0
    let frame = 0
    let last = 0
    // Whether the page has been scrolled from where the first leaf is still on its stem. If
    // not (a jump to the projects, say), it stays on the bamboo: a leaf already lying on the
    // cover makes no sense to someone who didn't see it fall.
    let witnessed = false
    let resting = 0 // the timer for the first leaf's rest on its cover
    let mouse: { x: number; y: number } | null = null // where it last was
    let leaving = 0 // the frame of its drift off, which runs on time rather than scroll

    function measure() {
      const nodes = [...el.querySelectorAll('[data-column]')].map((column) => [...column.children] as HTMLElement[])
      // Where the covers rest, not where the breeze has them
      for (const node of nodes.flat()) node.style.transform = ''
      const stage = el.getBoundingClientRect()
      const art = roofs.getBoundingClientRect()
      size.w = document.documentElement.clientWidth
      size.h = opening.getBoundingClientRect().height
      // The projects sit in #root's zoom, so their lengths aren't real pixels
      size.zoom = projects.getBoundingClientRect().width / projects.offsetWidth || 1
      // One pixel of roofs.svg, and one of the 1280x832 reference
      size.art = art.width / 560
      size.unit = art.width / 528.27
      size.left = art.left
      size.top = art.top
      // Where the first leaf lands, measured from the top of the stage
      // (the card's own corner, since the cover inside it may still be rising in)
      const cover = nodes[0][0].getBoundingClientRect()
      size.x = cover.left + cover.width * 0.316
      size.y = cover.top - stage.top - 1

      cards = nodes.flatMap((column, c) =>
        column.map((node, row) => {
          const [tilt, dx] = ARRIVALS[c % 2][Math.min(row, 1)]
          const enters = (node.getBoundingClientRect().top - stage.top) / size.h - 1
          // Lower ones start just before they come into view, and any that are on screen
          // when the projects arrive have settled by then
          const start = row ? (enters < 1 ? Math.min(0.55, enters - 0.25) : enters - 0.25) : 0.1 + c * 0.1
          return { node, tilt, dx, start }
        }),
      )

      // Past the lantern's painted right side, with room for its swing, and its tassel's tip
      size.past = lantern.offsetLeft + lantern.offsetWidth * 0.897 + 40 * size.unit
      size.below = lantern.offsetTop + lantern.offsetHeight * 0.985
      hang.style.transformOrigin = `${lantern.offsetLeft + lantern.offsetWidth / 2}px ${-200 * (lantern.offsetWidth / 566)}px`
      if (!leaving) placeRider(0)
    }

    /**
     * Draws the landed leaf, from lying on its cover at 0 to carried off and faded at 1.
     * push is 0 when the breeze takes it. Otherwise it was knocked off, to the left if it's
     * below 0 and the right if it's above, and up to 1 either way for how hard.
     */
    function placeRider(d: number, push = 0) {
      const way = push < 0 ? -1 : 1
      const s = d * d * (3 - 2 * d)
      // Knocked, it shoots off and slows down in the air. The breeze is slow to lift it.
      const x = size.x + (push ? out(d) * (0.08 * way + 0.14 * push) : s * 0.3) * size.w
      // A small lift, then down across the cover, which keeps it clear of the nav
      const lift = push ? 14 + 16 * Math.abs(push) : 14
      const y = size.y - Math.sin(Math.min(1, d * 2) * Math.PI) * lift * size.unit + s * 110 * size.unit
      const turn = flyers[0].flat + way * ((push ? out(d) * 150 : s * 50) + Math.sin(d * 9) * 14 * d)
      const k = NEAR_SIZE * size.art
      const flip = 1 - 0.5 * Math.min(1, d * 4) * Math.abs(Math.sin(d * 7))
      rider.setAttribute('transform', `translate(${x} ${y}) rotate(${turn}) scale(${k} ${k * flip})`)
      rider.style.opacity = String(1 - seg(d, 0.45, 1))
    }

    /** The leaf goes, and the next one to land starts from the bamboo again. */
    function leave(push = 0) {
      clearTimeout(resting)
      resting = 0
      witnessed = false
      rider.style.pointerEvents = 'none'
      const began = performance.now()
      const step = (now: number) => {
        const d = Math.min(1, Math.max(0, (now - began) / (push ? PUSHED : LEAVE)))
        if (d < 1) {
          placeRider(d, push)
          leaving = requestAnimationFrame(step)
          return
        }
        leaving = 0
        placeRider(0)
        draw()
      }
      leaving = requestAnimationFrame(step)
      draw()
    }

    /** Brushing past the leaf with the mouse knocks it off the way the mouse was going */
    function brush(e: PointerEvent) {
      if (e.pointerType !== 'mouse') return
      const dx = mouse ? e.clientX - mouse.x : 0
      const dy = mouse ? e.clientY - mouse.y : 0
      mouse = { x: e.clientX, y: e.clientY }
      // Only a real move counts, since the page can also scroll the leaf under the mouse
      if (!resting || !(dx || dy)) return
      // Looks along the whole move, since a fast one can jump from one side to the other
      const box = rider.getBoundingClientRect()
      const near = 6
      const stops = Math.ceil(Math.hypot(dx, dy) / near)
      const touched = Array.from({ length: stops }, (_, i) => i / stops).some((back) => {
        const x = e.clientX - dx * back
        const y = e.clientY - dy * back
        return x > box.left - near && x < box.right + near && y > box.top - near && y < box.bottom + near
      })
      if (!touched) return
      leave((Math.sign(dx) || awayFrom(e)) * Math.min(1, 0.3 + Math.abs(dx) / 40))
    }

    /** Touch screens have no mouse to brush with, so there it's a tap */
    function tap(e: MouseEvent) {
      if (resting) leave(awayFrom(e) * 0.5)
    }

    function awayFrom(e: MouseEvent) {
      const box = rider.getBoundingClientRect()
      return e.clientX > box.left + box.width / 2 ? -1 : 1
    }

    /** When a leaf lets go of its stem */
    function goOf(leaf: { go: number }) {
      return phone.matches ? leaf.go * PHONE_HURRY : leaf.go
    }

    function show(node: HTMLElement | SVGElement, visible: boolean) {
      node.style.visibility = visible ? '' : 'hidden'
    }

    function draw() {
      const still = calm.matches
      const q = still ? 0 : y / size.h // runs on past 1 for the covers further down
      const p = Math.min(1, q)
      const { w, h, art, unit } = size

      const [from, to] = phone.matches ? PHONE_FADE : FADE
      const gone = seg(p, from, to)
      scene.style.opacity = String(1 - gone)
      show(scene, gone < 1)

      const gust = Math.sin(Math.PI * seg(p, 0, 0.75))
      // The sway from scrolling fades out towards the top, so the lantern comes back to it
      // almost straight however fast the page was scrolled up
      const sway = angle * 0.8 * mix(0.12, 1, io(seg(p, 0, 0.45)))
      const swing = -gust * 4 + Math.sin(p * 13) * 1.6 * gust + sway
      hang.style.transform = p || angle ? `translateY(${p * h * -0.04}px) rotate(${swing}deg)` : ''

      for (const { node, tilt, dx, start } of cards) {
        const u = still || phone.matches ? 0 : 1 - out(seg(q, start, start + 0.55))
        const flap = Math.sin(u * 8) * u
        node.style.transform = u
          ? `translate(${(dx * u) / size.zoom}px, ${(40 * u) / size.zoom}px) rotate(${tilt * u + flap}deg)`
          : ''
        node.style.willChange = u && u < 1 ? 'transform' : ''
      }

      // All the leaves rustle on their stems. Turns are reversed inside the mirrored art.
      if (gone < 1) {
        const strength = 9 * seg(p, 0, 0.05) * (1 - seg(p, 0.5, 0.75))
        leaves.forEach(({ node, x, y }, i) => {
          if (strength) node.setAttribute('transform', `rotate(${-Math.sin(p * 90 + i * 1.7) * strength} ${x} ${y})`)
          else node.removeAttribute('transform')
        })
      }

      // From the first bit of scroll the flyers are drawn in their own layer, still on their
      // stems. It's above the words and covers but below the lantern, so they pass behind it.
      if (p < goOf(flyers[0])) witnessed = true
      const flying = flyers.map((leaf) => {
        const active = p > 0 && (leaf.n > 0 || witnessed) && (!phone.matches || PHONE_FLYERS.includes(leaf.n))
        const go = goOf(leaf)
        const t = seg(p, go, leaf.n ? go + FLIGHT : LANDED)
        return { leaf, active, t, stem: active && t < PART ? stemOf(leaf) : null }
      })

      for (const { leaf, active, t, stem } of flying) {
        const { node, twin, n } = leaf
        show(node, !active)
        show(twin, active && t < 1)
        if (n === 0) {
          const down = active && t === 1
          show(rider, down || leaving > 0)
          if (down && !leaving) {
            resting ||= window.setTimeout(leave, REST)
            rider.style.pointerEvents = 'visible'
          } else if (resting) {
            clearTimeout(resting)
            resting = 0
            rider.style.pointerEvents = 'none'
          }
        }
        if (!active || t === 1) continue

        // Where it's drawn on the bamboo, plus wherever the wind has the stem right now
        const hold = 1 - io(Math.min(1, t / PART))
        const x0 = size.left + (MIRROR - leaf.x) * art + (stem ? stem.dx * hold : 0)
        const y0 = size.top + leaf.y * art + (stem ? stem.dy * hold : 0)
        const r0 = stem ? stem.turn * hold : 0

        // near is 0 for a leaf back with the bamboo, and 1 for one up front with the covers
        let x, z, r, near, flip
        if (n === 0) {
          // This one comes down on the first cover, then rides along with the page
          const s = io(t)
          x = mix(x0, size.x, s) + Math.sin(t * Math.PI * 3) * 70 * unit * (1 - t)
          z = mix(y0, size.y - window.scrollY, s) - Math.sin(t * Math.PI) * 40 * unit
          r = mix(r0, leaf.flat, s) + Math.sin(t * 14) * 26 * (1 - t) * Math.min(1, t * 6)
          near = seg(t, 0.4, 0.85)
          flip = 1 - Math.sin(t * Math.PI) * 0.3
        } else {
          // The rest are carried off the right side
          const lift = 34 * unit * Math.min(1, t * 3)
          x = mix(x0, w + 140 * unit, Math.pow(t, 1.35))
          z = y0 + (150 + ((n * 97) % 330)) * (h / 832) * t + (Math.sin(t * 8 + n) - Math.sin(n)) * lift
          r = r0 - t * (260 + (n % 9) * 40)
          // They only come forward once they're clear of the lantern
          near = seg(x, size.past, size.past + 160 * unit)
          // On phones it nearly fills the width, so being below it counts too
          if (phone.matches) near = Math.max(near, seg(z - (size.below - window.scrollY), 40 * unit, 200 * unit))
          flip = 1 - 0.5 * Math.min(1, t * 4) * Math.abs(Math.sin(t * 9 + n))
        }
        // On its stem a leaf fades with the town, then firms up as it leaves
        twin.style.opacity = String(mix(1, 1 - gone, hold))
        const k = mix(1, NEAR_SIZE, near) * art
        twin.setAttribute('transform', `translate(${x} ${z}) rotate(${r}) scale(${k} ${k * flip})`)
        twin.setAttribute('fill', `rgb(${leaf.color.map((v, i) => Math.round(mix(v, NEAR_COLOR[i], near))).join()})`)
      }
    }

    /** How far a leaf on the bamboo has swayed from where it's drawn, in screen pixels. */
    function stemOf({ node, x, y }: { node: SVGPolygonElement; x: number; y: number }) {
      // Taken relative to the artwork, so page zoom cancels out
      const at = roofs.getScreenCTM()!.inverse().multiply(node.getScreenCTM()!)
      return {
        dx: (at.a * x + at.c * y + at.e - (MIRROR - x)) * size.art,
        dy: (at.b * x + at.d * y + at.f - y) * size.art,
        turn: Math.atan2(-at.b, -at.a) * DEG,
      }
    }

    function tick(now: number) {
      frame = 0
      if (calm.matches) return settle()
      const target = Math.max(0, window.scrollY)
      // Eased per 60th of a second, so it feels the same on faster screens
      const step = Math.min(now - last, 50) / (1000 / 60)
      last = now
      const from = y
      y += (target - y) * (1 - Math.pow(0.85, step))
      const push = Math.min(20 * step, Math.max(-20 * step, y - from)) // a long jump shouldn't fling it
      speed = (speed + push * 0.016 - angle * 0.012 * step) * Math.pow(0.95, step)
      angle = Math.min(MAX_SWAY, Math.max(-MAX_SWAY, angle + speed * step))
      const rest = Math.abs(target - y) < 0.3 && Math.abs(angle) < 0.03 && Math.abs(speed) < 0.01
      if (rest) {
        y = target
        angle = speed = 0
      }
      draw()
      // The bamboo never stops swaying, so leaves held on a stem have to keep up with it
      const p = y / size.h
      const onStem = p > 0 && p < Math.max(...flyers.map(goOf)) + FLIGHT * PART
      if (!rest || onStem) frame = requestAnimationFrame(tick)
    }

    function wake() {
      if (frame) return
      last = performance.now() - 1000 / 60
      frame = requestAnimationFrame(tick)
    }

    /** Puts everything where it belongs for the current scroll position, without easing. */
    function settle() {
      measure()
      y = Math.max(0, window.scrollY)
      angle = speed = 0
      draw()
      if (!calm.matches) wake()
    }

    function resize() {
      measure()
      draw()
      wake()
    }

    jump.current = () => {
      // Unless it has already landed, the jump skips past its flight
      if (y / size.h < LANDED) witnessed = false
      window.scrollTo({ top: projects.getBoundingClientRect().top + window.scrollY, behavior: 'instant' })
      settle()
    }

    settle()

    const observer = new ResizeObserver(resize)
    observer.observe(opening)
    observer.observe(roofs)
    observer.observe(projects)
    window.addEventListener('pointermove', brush, { passive: true })
    rider.addEventListener('click', tap)
    window.addEventListener('scroll', wake, { passive: true })
    calm.addEventListener('change', settle)
    phone.addEventListener('change', settle)
    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(leaving)
      clearTimeout(resting)
      // Put the leaves back, which is how they're found again on a remount
      for (const { node } of leaves) {
        node.removeAttribute('transform')
        node.style.visibility = ''
      }
      air.replaceChildren()
      landed.replaceChildren()
      observer.disconnect()
      window.removeEventListener('pointermove', brush)
      window.removeEventListener('scroll', wake)
      calm.removeEventListener('change', settle)
      phone.removeEventListener('change', settle)
    }
  }, [root])

  // The nav's "work" link goes straight to the projects, from this page or any other. The
  // key changes on every click, so it works again after scrolling away.
  const { hash, key } = useLocation()
  useLayoutEffect(() => {
    if (hash === '#work') jump.current()
  }, [hash, key])
}
