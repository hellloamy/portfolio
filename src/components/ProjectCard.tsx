import { Link } from 'react-router-dom'

export type ProjectCardProps = {
  title: string
  meta: string
  /** Shown as a tag, after "coming soon" until there's a `to` */
  device: 'mobile' | 'desktop'
  /** What sort of project it was, as a tag before the device */
  kind?: '0 → 1' | 'redesign' | 'design challenge'
  /** Left out for a placeholder, which gets a plain cover */
  image?: string
  to?: string
  /** Aspect-ratio class for the artwork, which is cropped to fit */
  shape: string
  className?: string
}

export default function ProjectCard({ title, meta, device, kind, image, to, shape, className = '' }: ProjectCardProps) {
  const tags = [to ? undefined : 'coming soon', kind, device].filter((tag) => tag !== undefined)

  const content = (
    <>
      <div className={`relative isolate w-full grow overflow-hidden rounded-md bg-[#e6ecf0] ${shape}`}>
        {image && (
          <img src={image} alt={title} className="absolute inset-0 size-full object-cover" />
        )}
      </div>
      {/* 15px, 14px and 14px tags on screen, since #root is zoomed to two thirds */}
      <div className="mt-3 flex items-start justify-between gap-4 leading-[1.25]">
        <div>
          <p className="text-[22.5px] text-black">{title}</p>
          <p className="text-[21px] text-[#707070]">{meta}</p>
        </div>
        <ul className="flex shrink-0 gap-1.5 text-[21px] text-[#707070]">
          {tags.map((tag) => (
            <li key={tag} className="rounded-md bg-black/5 px-3 py-[3px]">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </>
  )

  // Projects without a destination aren't written up yet, so they stay unclickable
  const cardProps = { className: `project-card flex flex-col ${className}` }

  if (to) {
    return (
      <Link to={to} {...cardProps}>
        {content}
      </Link>
    )
  }

  return <div {...cardProps}>{content}</div>
}
