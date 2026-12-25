import { useEffect, useRef, useState } from 'react'

/**
 * Counts up to `full` while open and back down to 0 once it isn't, a letter every `perLetter`
 * ms, picking up from wherever it is if that changes midway. All at once with reduced motion.
 */
export function useTyping(open: boolean, full: number, perLetter: number) {
  const [count, setCount] = useState(0)
  const shown = useRef(0)

  useEffect(() => {
    const target = open ? full : 0
    const from = shown.current
    if (from === target) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const began = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const letters = calm ? Infinity : Math.max(0, Math.floor((now - began) / perLetter))
      shown.current = open ? Math.min(target, from + letters) : Math.max(target, from - letters)
      setCount(shown.current)
      if (shown.current !== target) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [open, full, perLetter])

  return count
}
