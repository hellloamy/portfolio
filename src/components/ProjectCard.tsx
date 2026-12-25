import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

export type ProjectCardProps = {
  title: string
  meta: string
  /** Left out for a placeholder, which gets a plain cover */
  image?: string
  to?: string
  /** Aspect-ratio class for the artwork, which is cropped to fit */
  shape: string
  className?: string
}

export default function ProjectCard({ title, meta, image, to, shape, className = '' }: ProjectCardProps) {
  // The cover and words rise in the first time they're scrolled to; see .project-card in index.css
  const card = useRef<HTMLElement | null>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setShown(true)
        observer.disconnect()
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(card.current!)
    return () => observer.disconnect()
  }, [])

  const content = (
    <>
      <div className={`relative isolate w-full grow overflow-hidden rounded-md bg-[#e6ecf0] ${shape}`}>
        {image && (
          <img src={image} alt={title} className="absolute inset-0 size-full object-cover" />
        )}
      </div>
      <div className="mt-3 leading-[1.25]">
        <p className="text-[22px] text-black">{title}</p>
        <p className="text-[20px] text-gray-2">{meta}</p>
      </div>
    </>
  )

  // Projects without a destination aren't written up yet, so they stay unclickable
  const cardProps = {
    ref: (node: HTMLElement | null) => {
      card.current = node
    },
    'data-shown': shown || undefined,
    className: `project-card flex flex-col ${className}`,
  }

  if (to) {
    return (
      <Link to={to} {...cardProps}>
        {content}
      </Link>
    )
  }

  return <div {...cardProps}>{content}</div>
}
