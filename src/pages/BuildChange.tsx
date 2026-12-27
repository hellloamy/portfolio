import type { ReactNode } from 'react'
import CaseStudy, { type CaseSection } from '../components/CaseStudy'
import BuildChangeAuth from '../components/BuildChangeAuth'
import BuildChangeIssues from '../components/BuildChangeIssues'
import BuildChangePrototype from '../components/BuildChangePrototype'
import BuildChangeRuns from '../components/BuildChangeRuns'
import BuildChangeScripts from '../components/BuildChangeScripts'
import BuildChangeSort from '../components/BuildChangeSort'
import BuildChangeSystem from '../components/BuildChangeSystem'
import Photos, { type Photo } from '../components/Photos'
import cover from '../assets/images/case-study/build-change-hero.svg'
import teamPhoto from '../assets/images/case-study/build-change/team.webp'
import conesPhoto from '../assets/images/case-study/build-change/cones.webp'
import phoneCover from '../assets/images/build-change-card-motion.svg'

const details = [
  { label: 'timeline', value: 'Sep 2026 - Dec 2026' },
  { label: 'role', value: 'Product Designer' },
  { label: 'team', value: '2 leads, 2 designers, 5\u00a0developers' },
  { label: 'tools', value: 'Figma' },
]

/** Holds the place of something that isn't made yet. Replace every one before this goes live. */
function ToAdd({ children }: { children: string }) {
  return <p className="case-to-add">to add: {children}</p>
}

/** One part of the solution: its pictures in a frame, with what it does underneath */
function Feature({
  label,
  toAdd = [],
  demo,
  title,
  children,
}: {
  label: string
  toAdd?: string[]
  demo?: ReactNode
  title?: string
  children?: ReactNode
}) {
  return (
    <section className="case-feature">
      <p className="case-label">{label}</p>
      {toAdd.map((picture) => (
        <ToAdd key={picture}>{picture}</ToAdd>
      ))}
      {demo}
      {title && (
        <div>
          <h3>{title}</h3>
          <p>{children}</p>
        </div>
      )}
    </section>
  )
}

/** Under the reflection, like the ones on About */
const teamPhotos: Photo[] = [
  {
    src: teamPhoto,
    caption: 'the wonderful team!!',
    tilt: -1.8,
    alt: 'Eight people posing together indoors, one in a Santa hat',
    crop: { width: '100%', height: '100%', left: 0, top: 0, objectFit: 'cover' },
  },
  {
    src: conesPhoto,
    caption: 'our team halloween costume (get it because traffic cones are part of construction safety)',
    tilt: 1.5,
    alt: 'Six people dressed as orange traffic cones',
    crop: { width: '107.59%', height: '104.75%', left: '-7.6%', top: '-4.75%' },
  },
]

const sections: CaseSection[] = [
  {
    id: 'overview',
    label: 'overview',
    heading: 'Millions of homes, too many to check by hand',
    body: (
      <>
        <p>
          Build Change is an international nonprofit working to prevent homes and schools from collapsing in
          earthquakes, extreme weather and fires. It advises homeowners and builders on safer construction, but it
          can&apos;t check millions of homes by hand before the next disaster.
        </p>
        <p>
          Its mobile app already collects photos of walls, facades and other parts of a home, and sends them to a
          platform called BCtap. A few years ago, Build Change also tested a model that sorted photos of materials like
          walls and rebar into go or no-go. This project brings the two together, in a dashboard where admins can follow
          each photo through the model.
        </p>
        <p>
          I led the design of the dashboard, validation runs, postprocessing scripts, image sort and request access
          flow. Our team built the product and handed it off to Build Change&apos;s VP of Technology and AI/ML
          engineer.
        </p>
      </>
    ),
  },
  {
    id: 'problem',
    label: 'problem',
    heading: 'The photos had no path to a model',
    body: (
      <ul>
        <li>
          <h3>No pipeline</h3>
          <p>BCtap collects the photos, but has no way to send them through a model.</p>
        </li>
        <li>
          <h3>Sensitive models</h3>
          <p>Earlier models were easily thrown off by a photo&apos;s angle, perspective or noise.</p>
        </li>
        <li>
          <h3>A black box</h3>
          <p>
            It can be hard to tell how a model reached its answer, which is dangerous when that answer is about whether
            a home is safe.
          </p>
        </li>
      </ul>
    ),
  },
  {
    id: 'goals',
    label: 'goals',
    // The heading goes in the box, so only the label sits above it
    body: (
      <div className="case-goals">
        <h2>How might we make the model easy to follow and adjust?</h2>
        <ul>
          <li>
            <h3>Make it understandable</h3>
            <p>
              So admins can see how a photo got its go or <span>no-go</span> result.
            </p>
          </li>
          <li>
            <h3>Make it adjustable</h3>
            <p>So admins can test the model on their own photos and change how it sorts them.</p>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: 'design',
    label: 'solution',
    heading: 'Main features',
    body: (
      <>
        <Feature
          label="01 dashboard"
          demo={<BuildChangePrototype />}
          title="Follow each photo from the queue to its result"
        >
          Finished photos show the model&apos;s go or no-go result and masks of the photo.
        </Feature>
        <Feature label="02 validation runs" demo={<BuildChangeRuns />} title="Try the model on your own photos">
          Upload one or many, and label each one before running it.
        </Feature>
        <Feature
          label="03 postprocessing scripts"
          demo={<BuildChangeScripts />}
          title="Change how masks are categorized"
        >
          Each type of photo can have its own script.
        </Feature>
        <Feature label="04 image sort" demo={<BuildChangeSort />} title="Sort photos before they join the queue">
          Pick a material, then select its photos by hand.
        </Feature>
        <Feature label="05 authentication" demo={<BuildChangeAuth />} title="Log in with Google, or request access">
          Only admins can get in, and each message says what to do next.
        </Feature>
        <h2>Design system</h2>
        <BuildChangeSystem />
      </>
    ),
  },
  {
    id: 'process',
    label: 'process',
    heading: 'What to design first',
    body: (
      <>
        <p>We split the features into three priorities.</p>
        <ul className="case-rows">
          <li>
            <h3>
              <span>first</span>
              Real-time dashboard
            </h3>
            <p>
              Follow each photo from the queue to its result, with the model&apos;s go or no-go result and masks of the
              photo. Sort, filter, and download the data for the photos you pick.
            </p>
          </li>
          <li>
            <h3>
              <span>second</span>
              Validation runs and scripts
            </h3>
            <p>
              Upload your own photos, one or many, and label each one before running it. Add scripts that change how
              masks are categorized for each type of photo.
            </p>
          </li>
          <li>
            <h3>
              <span>third</span>
              Image sort
            </h3>
            <p>
              Sort incoming photos by type before they join the queue. See how long each one has waited, then pick a
              category, select the photos that match, and send them together.
            </p>
          </li>
        </ul>
        <div className="case-screens">
          <BuildChangeIssues titles={<h2>What didn&apos;t work at first</h2>} />
        </div>
      </>
    ),
  },
  {
    id: 'reflection',
    label: 'reflection',
    heading: 'What I learned',
    body: (
      <>
        <ul className="case-bullets">
          <li>
            <strong>Start with the brand.</strong> Matching the client&apos;s colors changed a lot of our early
            dashboard. Next time, I&apos;d ask about them before the first screen.
          </li>
          <li>
            <strong>Check the build early.</strong> This was my first time working with developers. Next time,
            I&apos;d check how the designs translate to the actual product sooner, which would save time on resizing.
          </li>
          <li>
            <strong>Add words.</strong> An icon that made sense to us didn&apos;t always say what it did. Adding
            a word next to it made the buttons clearer.
          </li>
        </ul>
        <Photos photos={teamPhotos} label="Photos of the team" />
      </>
    ),
  },
]

export default function BuildChange() {
  return (
    <>
      {/* The product's typeface, for its design system and prototype */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700&display=swap"
      />
      <CaseStudy
        title="Build Change"
        summary="A dashboard that shows how an AI model checks construction photos, to help homes stand up to disasters."
        details={details}
        cover={cover}
        phoneCover={phoneCover}
        coverAlt="Laptop showing the BCtap dashboard, with construction photos in rows by status, above green rice terraces"
        sections={sections}
      />
    </>
  )
}
