import type { Person } from '../lib/buildChangePhotos'

/** The smiley face of whoever posted a photo, drawn like the ones in the page's cover */
export default function BuildChangeAvatar({ person }: { person: Person }) {
  return (
    <svg className="bcp-avatar" viewBox="-70 -70 140 140" aria-hidden="true">
      <circle r="70" fill={person.color} />
      <g fill={person.ink}>
        <ellipse cx="-20" cy="-17" rx="7.5" ry="9.4" />
        <ellipse cx="18.5" cy="-17" rx="7.5" ry="9.4" />
      </g>
      <path d="M-36.6 3C-30 37 28 39 35 2" fill="none" stroke={person.ink} strokeWidth="9.6" strokeLinecap="round" />
    </svg>
  )
}
