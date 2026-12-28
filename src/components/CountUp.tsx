import { useEffect, useState } from 'react'
import { useShown } from './useShown'

const DELAY = 200
const DURATION = 1100

/** A percentage that counts up from 0 the first time it's scrolled to, slowing down as it lands */
export default function CountUp({ to }: { to: number }) {
  const { ref, shown } = useShown<HTMLSpanElement>()
  const [reduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [value, setValue] = useState(reduced ? to : 0)

  useEffect(() => {
    if (!shown || reduced) return
    const start = performance.now() + DELAY
    let frame = requestAnimationFrame(function count(now) {
      const progress = Math.min(1, Math.max(0, (now - start) / DURATION))
      setValue(Math.round(to * (1 - (1 - progress) ** 3)))
      if (progress < 1) frame = requestAnimationFrame(count)
    })
    return () => cancelAnimationFrame(frame)
  }, [shown, reduced, to])

  return (
    <span ref={ref}>
      {/* Screen readers get the real number, not the counting */}
      <span className="sr-only">{to}%</span>
      <span aria-hidden="true" className="tabular-nums">
        {value}%
      </span>
    </span>
  )
}
