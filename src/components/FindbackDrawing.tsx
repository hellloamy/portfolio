import { useEffect, useRef } from 'react'
import drawing from '../assets/images/case-study/findback/box-drawing.mp4'
import poster from '../assets/images/case-study/findback/box-drawing-poster.webp'

/** findback's illustration being drawn, in a loop while it's on screen. With reduced motion it stays on the
    finished drawing. Styled by .fs-drawing in index.css. */
export default function FindbackDrawing() {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Playing can be refused, such as in low power mode, which leaves the finished drawing
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.4 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      className="fs-drawing"
      src={drawing}
      poster={poster}
      width={880}
      height={500}
      muted
      loop
      playsInline
      preload="none"
      aria-label="The illustration being drawn: a box, the hands passing it, then a teddy bear and other lost things inside, colored yellow"
    />
  )
}
