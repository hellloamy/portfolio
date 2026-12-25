import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import Layout from '../components/Layout'
import codeNinjas from '../assets/images/about/code-ninjas.webp'
import countryFinancial from '../assets/images/landing/country-financial.webp'
import hack4impact from '../assets/images/about/hack4impact.webp'
import wcs from '../assets/images/about/wcs.webp'
import designInnovation from '../assets/images/about/design-innovation.webp'
import cloudBig from '../assets/images/landing/cloud-1.svg'
import cloudWisp from '../assets/images/landing/cloud-2.svg'
import cloudLong from '../assets/images/landing/cloud-4.svg'
import cloudSmall from '../assets/images/landing/cloud-7.svg'
import portrait from '../assets/images/about/portrait.webp'
import outside1 from '../assets/images/about/outside-1.webp'
import outside2 from '../assets/images/about/outside-2.webp'
import outside3 from '../assets/images/about/outside-3.webp'
import outside4 from '../assets/images/about/outside-4.webp'
import outside5 from '../assets/images/about/outside-5.webp'

/** Hovering a company pops up its `logo` */
const experience: { role: string; company: string; logo: string; dates: string }[] = [
  {
    role: 'Incoming Spring UI/UX Intern',
    company: 'COUNTRY Financial',
    logo: countryFinancial,
    dates: 'starting jan 2027',
  },
  { role: 'Product Designer', company: 'Hack4Impact', logo: hack4impact, dates: 'sep 2026 - present' },
  { role: 'Product Designer', company: 'Design Innovation', logo: designInnovation, dates: 'sep 2025 - dec 2026' },
  { role: 'Marketing Chair', company: 'Women in Computer Science', logo: wcs, dates: 'may 2026 - present' },
  { role: 'High School Intern', company: 'Code Ninjas', logo: codeNinjas, dates: 'may 2025 - july 2025' },
]

/** `crop` places the photo in its frame as it is in Figma, in percentages of the frame.
    `tilt` is in degrees: picked to look random, but the same on every visit.
    `caption` shows up below it on hover. */
const photos: { src: string; caption: string; tilt: number; alt: string; crop: CSSProperties }[] = [
  { src: outside1, caption: 'intramural volleyball team!!', tilt: -2.2, alt: 'Eleven friends posing together in a living room', crop: { width: '117.71%', height: '104.63%', left: '-8.83%', top: '-4.63%' } },
  { src: outside2, caption: 'FINAL FOUR!! with the best', tilt: 1.4, alt: 'Friends in Illini colors posing outside at night', crop: { width: '100%', height: '100.01%', left: 0, top: 0 } },
  { src: outside3, caption: 'wcs board :D', tilt: -1.1, alt: 'Ten friends in spring dresses on a patio', crop: { width: '112.49%', height: '100%', left: '-6.43%', top: 0 } },
  { src: outside4, caption: 'my frat familyy', tilt: 2.6, alt: 'Five friends in blazers in a brick atrium', crop: { width: '125.13%', height: '111.23%', left: '-8.23%', top: '-11.23%' } },
  { src: outside5, caption: 'bid day fall 2026!!', tilt: -1.7, alt: 'A big group of friends under happy bid day balloons', crop: { width: '100%', height: '100%', left: 0, top: 0, objectFit: 'cover' } },
]

/** A photo in a glass frame. `crop` is explained above. */
function Framed({
  src,
  alt,
  crop,
  tilt = 0,
  className = '',
}: {
  src: string
  alt: string
  crop: CSSProperties
  tilt?: number
  className?: string
}) {
  return (
    <div className={`about-frame ${className}`} style={{ '--tilt': `${tilt}deg` } as CSSProperties}>
      <div className="about-photo">
        <img src={src} alt={alt} style={crop} draggable={false} />
      </div>
    </div>
  )
}

/** The row of photos, which runs off the page. Scrolls as usual, or by dragging with a mouse. */
function Photos() {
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
      aria-label="Photos from outside of design"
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
          <p className="about-caption">{caption}</p>
        </li>
      ))}
    </ul>
  )
}

/** A section that rises in the first time it's scrolled to, like the covers on Home */
function Rise({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null)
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
    observer.observe(section.current!)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={section} className="about-rise" data-shown={shown || undefined}>
      {children}
    </section>
  )
}

/** Styled by .about in index.css */
export default function About() {
  return (
    // Passed as a hero for its white page, and since it makes its own room for the nav
    <Layout hero={(content) => content} contentClassName="max-w-none! px-0!">
      <div className="about">
        <section className="about-intro">
          <div className="about-clouds" aria-hidden="true">
            <img src={cloudBig} alt="" />
            <img src={cloudWisp} alt="" />
            <img src={cloudLong} alt="" />
            <img src={cloudSmall} alt="" />
          </div>
          <Framed
            className="about-portrait"
            src={portrait}
            alt="Amy sitting on the Brooklyn Bridge with the Manhattan skyline behind"
            crop={{ width: '144.14%', height: '144.14%', left: '-3.79%', top: '-29.12%' }}
          />
          <div className="about-words">
            <h1>hi! i’m amy</h1>
            <p>
              I&apos;m a Product Designer born and raised in Northern New Jersey, currently studying Computer Science
              and Advertising at the University of Illinois Urbana-Champaign. I&apos;ve always been drawn to anything
              creative, from sketching and painting to ceramics. In high school, I started exploring how to bring that
              creativity together with two growing interests: psychology and technology. That&apos;s what led me to
              product design. It gave me a way to stay close to my creative roots while understanding how people
              think, interact, and connect with technology.
            </p>
            <p>
              Outside of design, you&apos;ll usually find me playing badminton, doodling on my iPad, watching college
              basketball (go Illini!), or singing along to R&amp;B :)
            </p>
          </div>
        </section>

        <Rise>
          <h2>experience</h2>
          <ul className="about-experience">
            {experience.map(({ role, company, logo, dates }) => (
              <li key={company}>
                <span>
                  {role}{' '}
                  <span className="about-chip">
                    @ {company}
                    <img src={logo} alt="" className="about-logo" />
                  </span>
                </span>
                <span>{dates}</span>
              </li>
            ))}
          </ul>
        </Rise>

        <Rise>
          <Photos />
        </Rise>
      </div>
    </Layout>
  )
}
