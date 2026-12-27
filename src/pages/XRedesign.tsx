import type { ReactNode } from 'react'
import CaseStudy, { type CaseSection } from '../components/CaseStudy'
import DrawnArrow from '../components/DrawnArrow'
import Expandable from '../components/Expandable'
import Photos, { type Photo } from '../components/Photos'
import XFlow from '../components/XFlow'
import XPhone from '../components/XPhone'
import { searchBefore, searchAfter, menuBefore, menuAfter } from '../data/architectureFlows'
import { searchFlow, trendingFlow, type XPhoneFlow } from '../data/xPrototype'
import cover from '../assets/images/case-study/x-hero-motion.svg'
import phoneCover from '../assets/images/x-card-motion.svg'
import discord from '../assets/images/case-study/competitors/discord.webp'
import reddit from '../assets/images/case-study/competitors/reddit.webp'
import threads from '../assets/images/case-study/competitors/threads.webp'
import bluesky from '../assets/images/case-study/competitors/bluesky.webp'
import mastodon from '../assets/images/case-study/competitors/mastodon.webp'
import competitorOrganized from '../assets/images/case-study/competitor-screenshot-1.webp'
import competitorCrowded from '../assets/images/case-study/competitor-screenshot-2.webp'
import affinityMap from '../assets/images/case-study/affinity-mapping.webp'
import issac from '../assets/images/case-study/x-redesign/persona-issac.webp'
import nora from '../assets/images/case-study/x-redesign/persona-nora.webp'
import sketchSideNav from '../assets/images/case-study/sketch-1.webp'
import sketchSearch from '../assets/images/case-study/sketch-2.webp'
import lowfiSideNav from '../assets/images/case-study/lowfi-sidenav.png'
import lowfiForYou from '../assets/images/case-study/lowfi-foryou.png'
import midfiSideNav from '../assets/images/case-study/midfi-sidenav.png'
import midfiTrending from '../assets/images/case-study/midfi-trending.png'
import versionArrows from '../assets/images/case-study/version-1.webp'
import versionScroll from '../assets/images/case-study/version-2.webp'
import teamPhoto from '../assets/images/case-study/x-redesign/team.webp'

/** `place` is each logo's spot on the panel, measured from its nearest side. Phones line them up in a row instead. */
const competitors = [
  { name: 'Discord', icon: discord, place: { left: 56, top: 56 } },
  { name: 'Reddit', icon: reddit, place: { right: 72, top: 44 } },
  { name: 'Threads', icon: threads, place: { right: 40, top: 172 } },
  { name: 'Bluesky', icon: bluesky, place: { left: 88, top: 212 } },
  { name: 'Mastodon', icon: mastodon, place: { right: 96, top: 284 } },
]

const details = [
  { label: 'timeline', value: 'Jan 2026 - May 2026' },
  { label: 'role', value: 'Product Designer' },
  { label: 'team', value: '1 lead, 4 designers' },
  { label: 'tools', value: 'Figma' },
]

/** One part of the solution: a phone playing its flow, with what changed underneath */
function Feature({
  label,
  flow,
  title,
  children,
}: {
  label: string
  flow: XPhoneFlow
  title: string
  children: ReactNode
}) {
  return (
    <section className="case-feature">
      <p className="case-label">{label}</p>
      <XPhone flow={flow} />
      <div>
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </section>
  )
}

/** `mood` is from 0, the worst, to 4 */
const personas: {
  name: string
  photo: string
  about: string
  needs: string
  journey: { step: string; pain: string; mood: number }[]
}[] = [
  {
    name: 'Informed Issac',
    photo: issac,
    about: '42, software engineer in New York, uses X occasionally',
    needs: 'Verified-only filtering, clear parody and satire labels, and a cleaner homepage',
    journey: [
      { step: 'Opens the app for tech news', pain: 'Three separate nav bars to parse', mood: 2 },
      { step: 'Finds the news tab', pain: 'Buried inside search', mood: 4 },
      { step: 'Sees only 5 topics, none of them tech', pain: 'Too few niches covered', mood: 1 },
      { step: 'Searches, then filters to verified', pain: 'Too many taps to get there', mood: 2 },
      { step: 'Half the results are paid checkmarks', pain: 'Credible and paid look identical', mood: 2 },
    ],
  },
  {
    name: 'Normal Nora',
    photo: nora,
    about: '30, market analyst in Stockholm, uses X to be social',
    needs: 'A feed she can customize, search filters for time and popularity, and a friends tab',
    journey: [
      { step: 'Looks for the app’s settings', pain: 'Too many places to check for a simple task', mood: 0 },
      { step: 'Tries to open her profile', pain: 'Not in the bottom bar, so it takes two taps', mood: 2 },
      { step: 'Writes a post', pain: 'Easy, but the plus button is small and unclear', mood: 4 },
      { step: 'Searches for a post from 2023', pain: 'Can’t filter by account or date', mood: 1 },
      { step: 'Tries to customize her feed', pain: 'Lists are hard to find, so she gives up', mood: 1 },
    ],
  },
]

const moods = [
  { name: 'Frustrated', mouth: 'M 6 14 Q 10 9 14 14' },
  { name: 'Annoyed', mouth: 'M 6 13.5 Q 10 11 14 13.5' },
  { name: 'Neutral', mouth: 'M 6 12.5 L 14 12.5' },
  { name: 'Pleased', mouth: 'M 6 12 Q 10 15 14 12' },
  { name: 'Happy', mouth: 'M 6 11.5 Q 10 17 14 11.5' },
]

function MoodFace({ mood }: { mood: number }) {
  const { name, mouth } = moods[mood]
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.1" role="img" aria-label={name}>
      <circle cx="10" cy="10" r="8.5" />
      <circle cx="7" cy="8" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="13" cy="8" r="0.9" fill="currentColor" stroke="none" />
      <path d={mouth} strokeLinecap="round" />
    </svg>
  )
}

/** A round of drawings: what they are on the left, two of them on the right */
const rounds = [
  {
    stage: 'first',
    title: 'Paper sketches',
    note: 'Different ways to group the side nav, and to split search into For You and Trending tabs.',
    pictures: [
      { src: sketchSideNav, alt: 'Four pen sketches of the side nav, one of them crossed out' },
      { src: sketchSearch, alt: 'Three pen sketches of the tabs under search, For You and Trending' },
    ],
  },
  {
    stage: 'second',
    title: 'Low-fi wireframes',
    note: 'A shorter side nav with Trending in it, and tabs under the search bar.',
    pictures: [
      { src: lowfiSideNav, alt: 'Wireframe of the side nav: Bookmarks, Communities, Trending, Video and Grok' },
      { src: lowfiForYou, alt: 'Wireframe of the For You tab, with suggested posts under the search bar' },
    ],
  },
  {
    stage: 'third',
    title: 'Mid-fi wireframes',
    note: 'Trending gets a page of its own, with topics, then tags, then posts.',
    pictures: [
      { src: midfiSideNav, alt: 'Wireframe of the side nav, with Trending second and Download Grok at the bottom' },
      { src: midfiTrending, alt: 'Wireframe of the Trending page, with topic cards, trending tags and posts' },
    ],
  },
]

const versions = [
  {
    src: versionArrows,
    alt: 'Trending page with an arrow beside each heading, circled in red',
    title: 'View more arrows',
    pro: 'Keeps people in control and prevents mindless scrolling.',
    con: 'Adds a click, and interrupts the flow of reading.',
  },
  {
    src: versionScroll,
    alt: 'The same Trending page without the arrows',
    title: 'Endless scroll',
    pro: 'Keeps people in the feed, with nothing to interrupt browsing.',
    con: 'Makes posts harder to find again, and can overload a device’s memory.',
  },
]

/** Under the reflection, like Build Change's */
const teamPhotos: Photo[] = [
  {
    src: teamPhoto,
    caption: 'our first checkpoint presentation!',
    tilt: -1.8,
    alt: 'Five people standing around a screen that says X Team, Checkpoint 1',
    crop: { width: '100%', height: '100%', left: 0, top: 0, objectFit: 'cover' },
  },
]

const sections: CaseSection[] = [
  {
    id: 'overview',
    label: 'overview',
    heading: 'Making X easier to find your way around',
    body: (
      <>
        <p>
          X packs a lot into one app: several nav bars, tabs inside of search, and a row of small buttons under every
          post. Our team of five redesigned it to be simpler and more intuitive.
        </p>
        <p>My work focused on Trending, the side navigation and search.</p>
      </>
    ),
  },
  {
    id: 'problem',
    label: 'problem',
    heading: 'Too many buttons, and too many places to look',
    body: (
      <ul className="x-pairs">
        <li>
          <h3>Features that overlap</h3>
          <p>Lists and Communities do similar things under different names.</p>
        </li>
        <li>
          <h3>Small, crowded buttons</h3>
          <p>Buttons throughout the app sit too close together and read too small.</p>
        </li>
        <li>
          <h3>Unclear navigation</h3>
          <p>The side nav and bottom nav bar needed a clearer structure.</p>
        </li>
        <li>
          <h3>Confusing search</h3>
          <p>Searching meant getting through many different nav bars and tabs.</p>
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
        <h2>How might we make X simpler without losing what people use?</h2>
        <ul>
          <li>
            <h3>Cut the clutter</h3>
            <p>So there are fewer buttons to read past, and the ones left are easier to tap.</p>
          </li>
          <li>
            <h3>Clear up the navigation</h3>
            <p>So Trending, search and the side nav each have one clear place.</p>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: 'design',
    label: 'solution',
    heading: 'Main changes',
    body: (
      <>
        <Feature label="01 trending" flow={trendingFlow} title="Trending gets its own place">
          It moved from under the search bar to the side nav, which went from 13 buttons to 8. Only the top 3 tags and 2
          posts show at first, with the rest behind a view more arrow. Each post has 4 core buttons instead of 6.
        </Feature>
        <Feature label="02 search" flow={searchFlow} title="Search is just search">
          It opens to recent history, with no tabs.
        </Feature>
      </>
    ),
  },
  {
    id: 'research',
    label: 'research',
    heading: 'Competitor analysis',
    body: (
      <>
        <p>We compared X with five competitors: Discord, Reddit, Threads, Bluesky and Mastodon.</p>
        <div className="x-competitors">
          <div className="x-competitor-logos">
            {competitors.map(({ name, icon, place }) => (
              <span key={name} style={place}>
                <img src={icon} alt={name} />
              </span>
            ))}
          </div>
          <div className="x-competitor-phones">
            <img src={competitorOrganized} alt="Reddit's Communities page, with topics to explore and communities to join" />
            <img src={competitorCrowded} alt="A Mastodon profile, with rows of icons at the top and bottom" />
          </div>
        </div>
        <div className="x-competitor-notes">
          <div>
            <h3>Strengths</h3>
            <p>Strong community features, customizable feeds and better content controls.</p>
          </div>
          <div>
            <h3>Weaknesses</h3>
            <p>Crowded UI, confusing icons, large ads and feeds that take time to learn.</p>
          </div>
        </div>

        <h2>Affinity mapping</h2>
        <p>
          We asked 10 peers, with and without X experience, to test three user flows. Then we grouped their frustrations
          and critiques into an affinity map.
        </p>
        <Expandable
          src={affinityMap}
          name="Affinity map"
          alt="Affinity map of interview notes, grouped into home feed, navigation, notifications, visual UI design, lists and Grok"
        />
        <p>That gave us four things to do.</p>
        <ul className="x-pairs">
          <li>
            <h3>Combine Lists and Communities</h3>
            <p>And change the naming, so it&apos;s clear what they&apos;re for.</p>
          </li>
          <li>
            <h3>Combine Quote and Repost</h3>
            <p>One option, where adding a comment is up to you.</p>
          </li>
          <li>
            <h3>Remove unnecessary icons</h3>
            <p>Such as views, so there are fewer buttons in less space.</p>
          </li>
          <li>
            <h3>Restructure the nav bars</h3>
            <p>Both the side and bottom ones, with notifications moved to the corner.</p>
          </li>
        </ul>

        <h2>User personas</h2>
        {personas.map(({ name, photo, about, needs, journey }) => (
          <div key={name} className="case-feature x-persona">
            <div className="x-persona-head">
              <img src={photo} alt={`Illustrated portrait of ${name}`} />
              <div>
                <h3>{name}</h3>
                <p>{about}</p>
              </div>
              <div>
                <h3>Needs</h3>
                <p>{needs}</p>
              </div>
            </div>
            <ol>
              {journey.map(({ step, pain, mood }) => (
                <li key={step}>
                  <MoodFace mood={mood} />
                  <h3>{step}</h3>
                  <p>{pain}</p>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </>
    ),
  },
  {
    id: 'process',
    label: 'process',
    heading: 'Information architecture',
    body: (
      <>
        <p>We mapped every path through the parts I worked on, then cut and regrouped them.</p>
        <div className="x-flows">
          <XFlow
            label="search and trending"
            before={searchBefore}
            after={searchAfter}
            title="Five tabs became two"
          >
            News and Sports moved under Trending, instead of sitting beside it.
          </XFlow>
          <XFlow label="side navigation" before={menuBefore} after={menuAfter} title="Less to scan in the menu">
            Lists, Spaces and Creator Studio came out, and Trending went in.
          </XFlow>
        </div>

        <h2>From paper to wireframes</h2>
        <ul className="case-rows x-rounds">
          {rounds.map(({ stage, title, note, pictures }, i) => (
            <li key={title}>
              <div>
                <h3>
                  <span>{stage}</span>
                  {title}
                </h3>
                <p>{note}</p>
              </div>
              <div>
                {pictures.map(({ src, alt }) => (
                  <img key={src} src={src} alt={alt} />
                ))}
              </div>
              {i < rounds.length - 1 && <DrawnArrow towards={i % 2 ? 'right' : 'left'} />}
            </li>
          ))}
        </ul>

        <h2>A/B testing</h2>
        <p>
          We tested two ways to show a long list of posts. After more user interviews, we went with the view more arrows.
        </p>
        <div className="x-versions">
          {versions.map(({ src, alt, title, pro, con }, i) => (
            <section key={title} className="case-feature">
              <img src={src} alt={alt} />
              <div>
                <div>
                  <div className="x-version-label">
                    <p className="case-label">version {i + 1}</p>
                    {i === 0 && <span>Our pick</span>}
                  </div>
                  <h3>{title}</h3>
                </div>
                <div>
                  <h4>Pros</h4>
                  <p>{pro}</p>
                </div>
                <div>
                  <h4>Cons</h4>
                  <p>{con}</p>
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
    heading: 'What I learned',
    body: (
      <>
        <ul className="case-bullets">
          <li>
            <strong>Cutting is designing.</strong> Taking things out, like going from five search tabs to two, did more to
            make X clear than adding anything new.
          </li>
          <li>
            <strong>Test when unsure.</strong> This was my first time A/B testing. View more arrows and endless scroll both
            had good arguments, so we tested them against each other with users.
          </li>
          <li>
            <strong>Ask people who don&apos;t use it.</strong> Interviewing peers with and without X experience showed
            which parts only made sense out of habit.
          </li>
        </ul>
        <Photos photos={teamPhotos} label="Photo of the team" />
      </>
    ),
  },
]

export default function XRedesign() {
  return (
    <>
      {/* The typeface of the prototype's screens */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
      />
      <CaseStudy
        title="X Redesign"
        summary="A simpler, more intuitive X, with my work focused on Trending, side navigation and search."
        details={details}
        cover={cover}
        phoneCover={phoneCover}
        coverAlt="X logo beside a tilted phone, its new Trending screen scrolling"
        sections={sections}
      />
    </>
  )
}
