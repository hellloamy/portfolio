import { useEffect, useState, type MouseEvent } from 'react'
import Roll from './Roll'
import cloudLeft from '../assets/images/footer/cloud-left.svg'
import cloudRight from '../assets/images/footer/cloud-right.svg'

/** The day the site was built, which is the day it was pushed. Set in vite.config.ts. */
declare const __LAST_PUSH__: string

/** The place Amy is in right now is black and the other is gray: move `here` to switch */
const places = [
  { name: 'champaign, il', timeZone: 'America/Chicago', here: false },
  { name: 'new york, ny', timeZone: 'America/New_York', here: true },
].map((place) => ({
  ...place,
  format: new Intl.DateTimeFormat('en-US', {
    timeZone: place.timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
    timeZoneName: 'short',
  }),
}))

/** Its own component, so only the clocks redraw each second */
function Clocks() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="footer-places">
      {places.map(({ name, format, here }) => {
        // "14:43:33 CST", or CDT in summer
        const [time, zone] = format.format(now).split(' ')
        return (
          <p key={name} className={here ? 'is-here' : undefined}>
            <span>{name}</span>
            <span>{time}</span>
            <span>{zone}</span>
          </p>
        )
      })}
    </div>
  )
}

const email = 'agwang2@illinois.edu'

/** Copies the address and says so for a moment. Only opens the mail app if copying fails. */
function EmailLink() {
  // Counts copies, so clicking again restarts the timer. 0 is back to normal.
  const [copies, setCopies] = useState(0)

  useEffect(() => {
    if (!copies) return
    const id = window.setTimeout(() => setCopies(0), 2000)
    return () => window.clearTimeout(id)
  }, [copies])

  const copy = async (event: MouseEvent) => {
    event.preventDefault()
    try {
      await navigator.clipboard.writeText(email)
      setCopies((n) => n + 1)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <>
      <a href={`mailto:${email}`} className={copies ? 'footer-email is-copied' : 'footer-email'} onClick={copy}>
        <Roll>email</Roll>
        {copies > 0 && (
          <span className="footer-copied" aria-hidden="true">
            {/* Dropped on phones, where there's only room for "copied" */}
            <span className="max-md:hidden">email&nbsp;</span>copied
          </span>
        )}
      </a>
      <span role="status" className="sr-only">{copies > 0 ? 'email copied' : ''}</span>
    </>
  )
}

/** The footer on every page. Styled by .site-footer in index.css. */
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-info">
        <div className="footer-credit">
          <p>© built by amy wang</p>
          <p>last push: {__LAST_PUSH__}</p>
        </div>
        <Clocks />
      </div>
      <div className="footer-clouds" aria-hidden="true">
        <img src={cloudLeft} alt="" />
        <img src={cloudRight} alt="" />
      </div>
      <div className="footer-links">
        <EmailLink />
        <a href="https://www.linkedin.com/in/amywang6" target="_blank" rel="noreferrer">
          <Roll>linkedin</Roll>
        </a>
        <a href="/amy-wang-resume.pdf" target="_blank" rel="noreferrer">
          <Roll>resume</Roll>
        </a>
      </div>
    </footer>
  )
}
