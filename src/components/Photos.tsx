import { useRef, type CSSProperties, type PointerEvent } from 'react'

/** `crop` places the photo in its frame as it is in Figma, in percentages of the frame.
    `tilt` is in degrees: picked to look random, but the same on every visit.
    `caption` shows up below it on hover, if there is one. */
export type Photo = { src: string; caption?: string; tilt: number; alt: string; crop: CSSProperties }

/** A photo in a glass frame. `crop` is explained above. */
export function Framed({
  src,
  alt,
  crop,
  tilt = 0,
}: {
  src: string
  alt: string
  crop: CSSProperties
  tilt?: number
}) {
  return (
    <div className="about-frame" style={{ '--tilt': `${tilt}deg` } as CSSProperties}>
      <div className="about-photo">
        <img src={src} alt={alt} style={crop} draggable={false} />
      </div>
    </div>
  )
}

/** A row of tilted photos, which scrolls as usual, or by dragging with a mouse, when they don't all
    fit. Styled by .about-photos in index.css. */
export default function Photos({ photos, label }: { photos: Photo[]; label: string }) {
  const drag = useRef<{ x: number; left: number } | null>(null)

  const start = (event: PointerEvent<HTMLUListElement>) => {
    // Touch already drags it
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  const move = (event: PointerEvent<HTMLUListElement>) => {
    if (drag.current) event.currentTarget.scrollLeft = drag.current.left + drag.current.x - event.clientX
  }
  const end = () => {
    drag.current = null
  }

  return (
    <ul
      className="about-photos"
      aria-label={label}
      // So the arrow keys can scroll it
      tabIndex={0}
      data-draggable
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
    >
      {photos.map(({ src, caption, tilt, alt, crop }) => (
        <li key={src}>
          <Framed src={src} alt={alt} crop={crop} tilt={tilt} />
          {caption && <p className="about-caption">{caption}</p>}
        </li>
      ))}
    </ul>
  )
}
