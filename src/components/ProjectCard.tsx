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
  const cardClass = `flex flex-col ${className}`

  if (to) {
    return (
      <Link to={to} className={cardClass}>
        {content}
      </Link>
    )
  }

  return <div className={cardClass}>{content}</div>
}
