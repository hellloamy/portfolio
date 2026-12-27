import { useEffect, useRef } from 'react'

/** Each one's line, then its head */
const arrows = {
  left: {
    line: 'M172 22 C150 8 120 14 104 32 C90 50 96 68 110 66 C124 63 122 44 106 42 C80 40 62 72 60 140',
    head: 'M49 128 C53 133 57 138 60 142 C63 137 67 132 72 127',
  },
  right: {
    line: 'M8 22 C52 10 96 20 108 52 C118 82 108 108 114 140',
    head: 'M102 129 C107 133 111 138 114 142 C117 136 121 131 126 126',
  },
}

/** How far down the window the line's end stays as you scroll */
const PEN = 0.65

/** A small arrow that looks drawn by hand, and follows the scroll: it draws on the way down and undraws
    on the way up. It goes down to the `towards` side. Styled by .drawn-arrow in index.css. */
export default function DrawnArrow({ towards }: { towards: keyof typeof arrows }) {
  const ref = useRef<SVGSVGElement>(null)
  const { line, head } = arrows[towards]

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const draw = () => {
      const { top, height } = ref.current!.getBoundingClientRect()
      const drawn = (innerHeight * PEN - top) / height
      ref.current!.style.setProperty('--drawn', `${Math.min(Math.max(drawn, 0), 1)}`)
    }
    draw()
    addEventListener('scroll', draw, { passive: true })
    addEventListener('resize', draw)
    return () => {
      removeEventListener('scroll', draw)
      removeEventListener('resize', draw)
    }
  }, [])

  return (
    <svg
      ref={ref}
      className="drawn-arrow"
      viewBox="0 0 180 150"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={line} pathLength="1" />
      <path d={head} pathLength="1" />
    </svg>
  )
}
