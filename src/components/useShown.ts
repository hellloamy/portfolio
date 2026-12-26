import { useEffect, useRef, useState } from 'react'

/** Whether an element has been scrolled to yet. Put `shown` on it as data-shown for the CSS. */
export function useShown<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setShown(true)
        observer.disconnect()
      },
      // Reaches far above the window, so ones that a fast scroll or a link jumped past count too
      { rootMargin: '1000000px 0px -18% 0px' },
    )
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])
  return { ref, shown }
}
