import type { ReactNode } from 'react'
import CaseStudy, { type CaseSection } from '../components/CaseStudy'
import FindbackDrawing from '../components/FindbackDrawing'
import FindbackPhone from '../components/FindbackPhone'
import FindbackSystem from '../components/FindbackSystem'
import type { PhoneFlow } from '../components/PhoneDemo'
import Photos, { type Photo } from '../components/Photos'
import { findFlow, matchFlow, postFlow, type FindbackScene } from '../data/findbackPrototype'
import cover from '../assets/images/case-study/findback-hero.svg'
import headerBlue from '../assets/images/case-study/findback/header-blue.webp'
import headerPlain from '../assets/images/case-study/findback/header-plain.webp'
import teamPhoto from '../assets/images/case-study/findback/team.webp'
import phoneCover from '../assets/images/findback-card-motion.svg'

const details = [
  { label: 'timeline', value: 'Sep 8 - Sep 10, 2026' },
  { label: 'role', value: 'Product Designer' },
  { label: 'team', value: 'Solo' },
  { label: 'tools', value: 'Figma' },
]

/** The two listing headers I asked peers about, the one I picked first */
const headers = [
  { src: headerBlue, alt: 'Listing with white text on a blue header', title: 'Blue header', votes: '3 of 4 peers' },
  { src: headerPlain, alt: 'Listing with blue text on a header with no fill', title: 'No fill', votes: '1 of 4 peers' },
]

/** Under the reflection, like Build Change's */
const teamPhotos: Photo[] = [
  {
    src: teamPhoto,
    caption: 'i got in!! so grateful “findback.” led me to this amazing community',
    tilt: -1.8,
    alt: 'A big group of people in coats, posing by a lake with autumn trees behind them',
    // Trimmed on both sides, so the group is centered
    crop: { width: '142.5%', height: '100%', left: '-16.5%', top: 0 },
  },
]

/** One part of the solution: a phone playing it, with what it does underneath */
function Feature({
  label,
  flow,
  title,
  children,
}: {
  label: string
  flow: PhoneFlow<FindbackScene>
  title: string
  children: ReactNode
}) {
  return (
    <section className="case-feature">
      <p className="case-label">{label}</p>
      <FindbackPhone flow={flow} />
      <div>
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </section>
  )
}

const sections: CaseSection[] = [
  {
    id: 'overview',
    label: 'overview',
    heading: 'A campus lost and found, designed in three days',
    body: (
      <>
        <p>
          findback. is a mobile app where students report lost and found items, see possible matches and get their things
          back safely.
        </p>
        <p>
          It was my design challenge submission for Hack4Impact, a student group that builds software for nonprofits. They
          gave me the brief, and I designed the screens and the look.
        </p>
      </>
    ),
  },
  {
    id: 'problem',
    label: 'problem',
    heading: 'Lost things turn up, but not where you’re looking',
    body: (
      <>
        <p>The brief described three problems with losing something on campus.</p>
        <ul>
          <li>
            <h3>Too many places to look</h3>
            <p>Found items are spread across front desks, group chats, social media and different buildings.</p>
          </li>
          <li>
            <h3>No way to know</h3>
            <p>Students can&apos;t tell whether anyone has found their item yet.</p>
          </li>
          <li>
            <h3>Hard to prove it&apos;s yours</h3>
            <p>There isn&apos;t a safe way to check that an item belongs to the person asking for it.</p>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'goals',
    label: 'goals',
    // The heading goes in the box, so only the label sits above it
    body: (
      <div className="case-goals">
        <h2>How might we return things to their owners, and only their owners?</h2>
        <ul>
          <li>
            <h3>Make it quick</h3>
            <p>So reporting an item takes one short form, and matches come to you.</p>
          </li>
          <li>
            <h3>Make it safe</h3>
            <p>So a listing says enough to recognize an item, but not enough to claim someone else&apos;s.</p>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: 'design',
    label: 'solution',
    heading: 'Find it, post it, match it',
    body: (
      <>
        <Feature label="01 find it" flow={findFlow} title="Browse what’s been found">
          Found and lost items each get a tab, with photos first. Filters narrow them by category and date. A listing shows
          where and when an item was found, and how to pick it up.
        </Feature>
        <Feature label="02 post it" flow={postFlow} title="One form for what you found">
          Each field asks for one thing, and photos, categories and a calendar keep typing short. You also choose how to hand
          it over: door pickup, a public meetup or door drop-off.
        </Feature>
        <Feature label="03 match it" flow={matchFlow} title="Prove it’s yours">
          Each match says why it was made, like the same category, address or day. Accepting one asks for a detail only the
          owner would know. Contact details stay hidden until the other person confirms.
        </Feature>
        <h2>Design system</h2>
        <FindbackSystem />
      </>
    ),
  },
  {
    id: 'process',
    label: 'process',
    heading: 'From the brief to the screens',
    body: (
      <>
        <p>The brief asked for three to six screens and three features. These are the choices I made for each part.</p>
        <ul className="x-pairs">
          <li>
            <h3>Narrow results by category, place or date</h3>
            <p>So your location sits at the top, and one filter panel holds categories and a calendar.</p>
          </li>
          <li>
            <h3>Collect enough detail without overwhelming</h3>
            <p>So the form is a single page, with choices to tap wherever they can replace typing.</p>
          </li>
          <li>
            <h3>Surface possible matches</h3>
            <p>So matches get their own tab, sorted into pending, matched and dismissed.</p>
          </li>
          <li>
            <h3>Protect privacy and verify ownership</h3>
            <p>So accepting a match opens a question first, with examples of what makes a good answer.</p>
          </li>
        </ul>

        <h2>Drawing the illustration</h2>
        <p>I drew the opening screen&apos;s illustration by hand: a box of lost things, passed from one person to another.</p>
        <FindbackDrawing />

        <h2>A/B testing</h2>
        <p>
          I asked four peers to compare two headers for the listing. Three chose the blue one, so that&apos;s the one I used.
        </p>
        <div className="x-versions fs-versions">
          {headers.map(({ src, alt, title, votes }, i) => (
            <section key={title} className="case-feature">
              <img src={src} alt={alt} />
              <div>
                <div>
                  <div className="x-version-label">
                    <p className="case-label">version {i + 1}</p>
                    {i === 0 && <span>My pick</span>}
                  </div>
                  <h3>{title}</h3>
                  <p>{votes}</p>
                </div>
              </div>
            </section>
          ))}
        </div>
      </>
    ),
  },
  {
    id: 'reflection',
    label: 'reflection',
    heading: 'With more time',
    body: (
      <>
        <ul className="case-bullets">
          <li>
            <strong>Design the finder&apos;s side.</strong> An owner&apos;s answer waits for the finder to confirm it. I&apos;d
            design how the finder checks that answer, and what happens if it&apos;s wrong.
          </li>
          <li>
            <strong>Design for campus staff.</strong> The brief included the people at front desks who collect found items.
            They&apos;d need a way to post and track many at once.
          </li>
          <li>
            <strong>Design the onboarding.</strong> Right now, &ldquo;get started&rdquo; goes straight to the home screen.
            I&apos;d design the steps in between, like signing up and setting your campus.
          </li>
          <li>
            <strong>Test the full flow with students.</strong> I only asked peers about the header. I&apos;d watch people post
            an item and claim a match, to see where they get stuck.
          </li>
        </ul>
        <Photos photos={teamPhotos} label="Photo of Hack4Impact" />
      </>
    ),
  },
]

export default function Findback() {
  return (
    <>
      {/* The product's typefaces, for its prototype and style */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500&family=Young+Serif&display=swap"
      />
      <CaseStudy
        title="findback."
        summary="A campus lost and found that helps students get their things back, and checks they’re really theirs."
        details={details}
        cover={cover}
        phoneCover={phoneCover}
        coverAlt="findback. logo beside a tilted phone, opening a found water bottle"
        sections={sections}
      />
    </>
  )
}
