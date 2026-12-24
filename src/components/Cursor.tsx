import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

const DOT = 8
const DOT_CLICKABLE = 12
const CLICKABLE = 'a, button, label, select, summary, [role="button"], [data-draggable], .cursor-pointer, .cursor-zoom-in'

/** The height of the text line at this point, or 0 if the point isn't over readable text. */
function textHeightAt(el: Element, x: number, y: number) {
  if (el.closest(CLICKABLE)) return 0
  if (![...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim())) return 0
  // The text's own bounds rather than the element's, which can run on past a short line
  const range = document.createRange()
  range.selectNodeContents(el)
  const box = range.getBoundingClientRect()
  if (x < box.left || x > box.right || y < box.top || y > box.bottom) return 0
  return range.getClientRects()[0]?.height ?? 0
}

/**
 * Stands in for the mouse cursor: a small red dot that stretches into a text line
 * over copy. Over anything clickable it turns white and grows a little. Touch screens
 * never see it, and the real cursor stays until the mouse first moves.
 */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = document.documentElement
    let x = 0
    let y = 0

    const update = () => {
      const cursor = ref.current
      if (!cursor || !('cursor' in root.dataset)) return
      // Looked up fresh, since a drag keeps reporting the element it started on
      const el = document.elementFromPoint(x, y)
      const clickable = !!el?.closest(CLICKABLE)
      const dot = clickable ? DOT_CLICKABLE : DOT
      const text = el ? textHeightAt(el, x, y) : 0
      // Taller than body copy, but no taller than a big heading's letters or it hits the next line
      const heading = text > 60
      cursor.style.width = `${text ? (heading ? 3 : 2) : dot}px`
      cursor.style.height = `${text ? Math.round(text * (heading ? 0.83 : 1.25)) : dot}px`
      cursor.classList.toggle('is-clickable', clickable)
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return hide()
      x = e.clientX
      y = e.clientY
      root.dataset.cursor = ''
      if (ref.current) ref.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      update()
    }

    const hide = () => {
      delete root.dataset.cursor
    }

    document.addEventListener('pointermove', onMove)
    root.addEventListener('pointerleave', hide)
    // The page can also move under a mouse that's holding still
    window.addEventListener('scroll', update, { passive: true })
    document.addEventListener('lantern-swing', update)
    return () => {
      hide()
      document.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', hide)
      window.removeEventListener('scroll', update)
      document.removeEventListener('lantern-swing', update)
    }
  }, [])

  // On <body> so #root's zoom doesn't shrink it
  return createPortal(<div ref={ref} aria-hidden="true" className="site-cursor" />, document.body)
}
