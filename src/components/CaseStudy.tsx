import { useRef, type ReactNode } from 'react'
import Layout from './Layout'
import SectionRail from './SectionRail'

export type CaseSection = {
  id: string
  /** In the rail, and above the heading */
  label: string
  heading?: string
  body: ReactNode
}

/** A case study: the title, a framed cover and the details, then the sections with their rail. Keep `sections` outside the page's component. Styled by .case in index.css. */
export default function CaseStudy({
  title,
  summary,
  details,
  cover,
  phoneCover,
  coverAlt,
  sections,
}: {
  title: string
  summary: string
  details: { label: string; value: string }[]
  /** 7:3 */
  cover: string
  /** 8:7, like the covers on Home */
  phoneCover: string
  coverAlt: string
  sections: CaseSection[]
}) {
  const coverRef = useRef<HTMLElement>(null)

  return (
    // Passed as a hero for its white page
    <Layout hero={(content) => content} contentClassName="max-w-none! px-0!">
      <article className="case">
        <header className="case-head">
          <h1>{title}</h1>
          <p>{summary}</p>
          <picture ref={coverRef} className="case-cover">
            <source media="(max-width: 767px)" srcSet={phoneCover} />
            <img src={cover} alt={coverAlt} />
          </picture>
          <dl>
            {details.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <SectionRail sections={sections} cover={coverRef} />

        {sections.map(({ id, label, heading, body }) => (
          <section key={id} id={id} className="case-section" aria-label={label}>
            <p className="case-label">{label}</p>
            {heading && <h2>{heading}</h2>}
            {body}
          </section>
        ))}
      </article>
    </Layout>
  )
}
