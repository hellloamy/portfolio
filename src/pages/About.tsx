import { useEffect, useRef, useState, type ReactNode } from 'react'
import Layout from '../components/Layout'
import Photos, { Framed, type Photo } from '../components/Photos'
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
    dates: 'Starting Jan 2027',
  },
  { role: 'Product Designer', company: 'Hack4Impact', logo: hack4impact, dates: 'Sep 2026 - Present' },
  { role: 'Product Designer', company: 'Design Innovation', logo: designInnovation, dates: 'Sep 2025 - Dec 2026' },
  { role: 'Marketing Chair', company: 'Women in Computer Science', logo: wcs, dates: 'May 2026 - Present' },
  { role: 'High School Intern', company: 'Code Ninjas', logo: codeNinjas, dates: 'May 2025 - July 2025' },
]

const photos: Photo[] = [
  { src: outside1, caption: 'intramural volleyball team!!', tilt: -2.2, alt: 'Eleven friends posing together in a living room', crop: { width: '117.71%', height: '104.63%', left: '-8.83%', top: '-4.63%' } },
  { src: outside2, caption: 'FINAL FOUR!! with the best', tilt: 1.4, alt: 'Friends in Illini colors posing outside at night', crop: { width: '100%', height: '100.01%', left: 0, top: 0 } },
  { src: outside3, caption: 'wcs board :D', tilt: -1.1, alt: 'Ten friends in spring dresses on a patio', crop: { width: '112.49%', height: '100%', left: '-6.43%', top: 0 } },
  { src: outside4, caption: 'my frat familyy', tilt: 2.6, alt: 'Five friends in blazers in a brick atrium', crop: { width: '125.13%', height: '111.23%', left: '-8.23%', top: '-11.23%' } },
  { src: outside5, caption: 'bid day fall 2026!!', tilt: -1.7, alt: 'A big group of friends under happy bid day balloons', crop: { width: '100%', height: '100%', left: 0, top: 0, objectFit: 'cover' } },
]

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
          <div className="about-portrait">
            <Framed
              src={portrait}
              alt="Amy sitting on the Brooklyn Bridge with the Manhattan skyline behind"
              crop={{ width: '144.14%', height: '144.14%', left: '-3.79%', top: '-29.12%' }}
            />
            <p className="about-caption">nyc larp never ends</p>
          </div>
          <div className="about-words">
            <h1>hi! i’m amy</h1>
            <p>
              I&apos;m a Product Designer from New Jersey studying Computer Science and Advertising at the University
              of Illinois Urbana-Champaign. I fell in love with art and design painting with acrylics in elementary
              school. I loved that I could freely play with color, shape, and form, and that there was never a right
              or wrong answer. In high school, I started combining my art with new interests like psychology and
              technology. Product design gave me a way to stay close to my creative roots while understanding how
              people think and interact with technology. As a result, I take a client-centered approach to design,
              using my attention to detail to create optimal user experiences.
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
          <Photos photos={photos} label="Photos from outside of design" />
        </Rise>
      </div>
    </Layout>
  )
}
