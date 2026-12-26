import CaseStudy, { type CaseSection } from '../components/CaseStudy'
import BuildChangeIssues from '../components/BuildChangeIssues'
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

/** Under the reflection, like the ones on About */
const teamPhotos: Photo[] = [
  {
    src: teamPhoto,
    caption: 'the team!!',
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
    heading: 'Make every step of the model visible',
    body: (
      <ul>
        <li>
          <h3>Structure the data</h3>
          <p>Photos move from the mobile app, through BCtap, to a model that sorts them into go or no-go.</p>
        </li>
        <li>
          <h3>Make the model steadier</h3>
          <p>The angle of a photo, or noise in it, should matter less to the result.</p>
        </li>
        <li>
          <h3>Make it understandable</h3>
          <p>Admins can see the steps in between, like which parts of a photo the model focused on.</p>
        </li>
      </ul>
    ),
  },
  {
    id: 'features',
    label: 'features',
    heading: 'What to design first',
    body: (
      <>
        <p>
          We split the features into three priorities. A training dashboard and a page for monitoring incoming requests
          were on the list too, but were cut from the plan.
        </p>
        <ul>
          <li>
            <h3>First: real-time dashboard</h3>
            <p>
              Follow each photo from the queue to its result, with the model&apos;s confidence and a mask of the photo.
              Sort, filter, and download the data for the photos you pick.
            </p>
          </li>
          <li>
            <h3>Second: validation runs and scripts</h3>
            <p>
              Upload your own photos, one or many, and label each one before running it. Add scripts that change how
              masks are categorized for each type of photo.
            </p>
          </li>
          <li>
            <h3>Third: image categorization</h3>
            <p>
              Sort incoming photos by type before they join the queue, by hand or with a model. Or skip sorting and send
              them through every pipeline.
            </p>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'process',
    label: 'process',
    heading: 'Early versions',
    body: (titles) => (
      <div className="case-screens">
        <BuildChangeIssues titles={titles} />
      </div>
    ),
  },
  {
    id: 'design',
    label: 'final design',
    heading: 'Design system',
    body: (
      <>
        <BuildChangeSystem />
        <h2>Authentication</h2>
        <ToAdd>authentication</ToAdd>
        <h2>Dashboard</h2>
        <ToAdd>the real-time dashboard</ToAdd>
        <ToAdd>a finished photo, with its result, confidence and mask</ToAdd>
        <h2>Validation runs</h2>
        <ToAdd>validation runs</ToAdd>
        <h2>Postprocessing scripts</h2>
        <ToAdd>postprocessing scripts</ToAdd>
        <h2>Image sort</h2>
        <ToAdd>image sort</ToAdd>
      </>
    ),
  },
  {
    id: 'reflection',
    label: 'reflection',
    heading: 'Reflection',
    body: (
      <>
        <ul>
          <li>
            <h3>Start with the brand</h3>
            <p>
              Matching the client&apos;s colors changed a lot of our early dashboard. Next time, I&apos;d ask about them
              before the first screen.
            </p>
          </li>
          <li>
            <h3>Bring in developers early</h3>
            <p>
              Our first frame size didn&apos;t translate well to development. I&apos;d agree on one together before
              designing anything.
            </p>
          </li>
          <li>
            <h3>Say it in words</h3>
            <p>
              An icon that made sense to us didn&apos;t always say what it did. Adding a word next to it made the
              buttons clearer.
            </p>
          </li>
        </ul>
        <Photos photos={teamPhotos} label="Photos of the team" />
      </>
    ),
  },
]

export default function BuildChange() {
  return (
    <CaseStudy
      title="Build Change"
      summary="A dashboard that shows how an AI model checks construction photos, to help homes stand up to disasters."
      details={details}
      cover={cover}
      phoneCover={phoneCover}
      coverAlt="Laptop showing the BCtap dashboard, with construction photos in rows by status, above green rice terraces"
      sections={sections}
    />
  )
}
