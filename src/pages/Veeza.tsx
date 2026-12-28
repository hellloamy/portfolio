import type { ReactNode } from 'react'
import CaseStudy, { type CaseSection } from '../components/CaseStudy'
import DrawnArrow from '../components/DrawnArrow'
import MoodFace from '../components/MoodFace'
import type { PhoneFlow } from '../components/PhoneDemo'
import Photos, { type Photo } from '../components/Photos'
import CountUp from '../components/CountUp'
import VeezaPhone from '../components/VeezaPhone'
import VeezaSystem from '../components/VeezaSystem'
import { newTripFlow, planFlow, stepFlow, type VeezaScene } from '../data/veezaPrototype'
import cover from '../assets/images/case-study/veeza-hero.svg'
import phoneCover from '../assets/images/veeza-card-motion.svg'
import sketch from '../assets/images/case-study/veeza/sketch.webp'
import midfi from '../assets/images/case-study/veeza/midfi.webp'
import final from '../assets/images/case-study/veeza/final.webp'
import outlined from '../assets/images/case-study/veeza/test-outline.webp'
import plain from '../assets/images/case-study/veeza/test-nooutline.webp'
import pageName from '../assets/images/case-study/veeza/test-ctx.webp'
import back from '../assets/images/case-study/veeza/test-back.webp'
import presentation from '../assets/images/case-study/veeza/final-presentation.webp'
import teamPhoto from '../assets/images/case-study/veeza/team.webp'
import allie from '../assets/images/case-study/x-redesign/persona-nora.webp'
import atlys from '../assets/images/case-study/veeza/competitors/atlys.webp'
import ivisa from '../assets/images/case-study/veeza/competitors/ivisa.webp'
import passportIndex from '../assets/images/case-study/veeza/competitors/passport-index.webp'
import visaIndex from '../assets/images/case-study/veeza/competitors/visa-index.webp'
import atlysHome from '../assets/images/case-study/veeza/competitors/atlys-home.webp'
import ivisaCheckout from '../assets/images/case-study/veeza/competitors/ivisa-checkout.webp'

/** `place` is each logo's spot on the panel, measured from its nearest side, as on the X page */
const competitors = [
  { name: 'Atlys', icon: atlys, place: { left: 56, top: 64 } },
  { name: 'iVisa', icon: ivisa, place: { right: 72, top: 48 } },
  { name: 'Passport Index', icon: passportIndex, place: { left: 88, top: 228 } },
  { name: 'Visa Index', icon: visaIndex, place: { right: 48, top: 212 } },
]

const details = [
  { label: 'timeline', value: 'Sep 2026 - Dec 2026' },
  { label: 'role', value: 'Product Designer' },
  { label: 'team', value: '1 lead, 4 designers' },
  { label: 'tools', value: 'Figma, Claude' },
]

/** One part of the solution: a phone playing it, with what it does underneath */
function Feature({
  label,
  flow,
  title,
  children,
}: {
  label: string
  flow: PhoneFlow<VeezaScene>
  title: string
  children: ReactNode
}) {
  return (
    <section className="case-feature">
      <p className="case-label">{label}</p>
      <VeezaPhone flow={flow} />
      <div>
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </section>
  )
}

/** Allie's journey, from our research board. `mood` is from 0, the worst, to 4 */
const journey = [
  { step: 'Googles a Canada visa for a Chinese passport', feeling: 'Excited to plan her trip', mood: 4 },
  { step: 'Gets many links, with an AI overview first', feeling: 'Overwhelmed by all the answers', mood: 2 },
  { step: 'Doubts the AI, so opens the government site', feeling: 'Finds an official source', mood: 3 },
  { step: 'Sifts through the site for the exact steps', feeling: 'Too much information', mood: 1 },
  { step: 'Finds the steps', feeling: 'Has to track everything herself', mood: 0 },
]

/** The option people preferred comes second */
const tests = [
  {
    title: 'Buttons without an outline',
    result: '80% preferred no outline. They said those buttons felt more pressable.',
    options: [
      { src: outlined, alt: 'Back button with a light blue outline' },
      { src: plain, alt: 'Back button with no outline' },
    ],
  },
  {
    title: 'The same back button everywhere',
    result: '60% preferred a plain “Back” over the name of the page it goes to.',
    options: [
      { src: pageName, alt: 'Back button labeled November' },
      { src: back, alt: 'Back button labeled Back' },
    ],
  },
]

/** Under the reflection, like Build Change's */
const teamPhotos: Photo[] = [
  {
    src: presentation,
    caption: 'our final presentation!!',
    tilt: -1.8,
    alt: 'Five people standing in front of a slide that says Veeza Team, Know if you can go and exactly what to bring',
    // Trimmed on the left, so the five people are centered
    crop: { width: '104.35%', height: 'auto', left: '-4.35%', top: '-38.7%' },
  },
  {
    src: teamPhoto,
    caption: 'crepe social 😋',
    tilt: 1.5,
    alt: 'Five people around a cafe table with crepes and drinks',
    crop: { width: '100%', height: '100%', left: 0, top: 0, objectFit: 'cover' },
  },
]

const sections: CaseSection[] = [
  {
    id: 'overview',
    label: 'overview',
    heading: 'Everything to do before you fly, in order',
    body: (
      <>
        <p>
          Veeza is a mobile app that tells travelers whether they need a visa, and walks them through getting one.
        </p>
        <p>
          I designed Checklists, the first tab of the app, where a trip turns into a plan with dates. Daria led the team
          and designed the integrations, Emiley designed onboarding, Shreya designed Explore and Evan designed Profile.
        </p>
      </>
    ),
  },
  {
    id: 'problem',
    label: 'problem',
    heading: 'Getting a visa means piecing it together yourself',
    body: (
      <ul>
        <li>
          <h3>Scattered information</h3>
          <p>Travelers go between official sites, search, AI tools and friends to find out what they need.</p>
        </li>
        <li>
          <h3>Sources that disagree</h3>
          <p>Requirements and prices change from one website to the next, so it&apos;s hard to know who to trust.</p>
        </li>
        <li>
          <h3>Help that stops short</h3>
          <p>Other apps say whether you need a visa, or charge to handle it, but don&apos;t guide you through it.</p>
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
        <h2>How might we guide travelers through every step of getting a visa?</h2>
        <ul>
          <li>
            <h3>Make it clear</h3>
            <p>So travelers know what to do next, and when to do it by.</p>
          </li>
          <li>
            <h3>Make it trustworthy</h3>
            <p>So each step shows its source and leads to the official site.</p>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: 'design',
    label: 'solution',
    heading: 'Checklists',
    body: (
      <>
        <Feature
          label="01 your trips"
          flow={planFlow}
          title="See what’s next for every trip"
        >
          Each trip shows how far along it is, its next step and when that&apos;s due. Opening one shows the whole plan,
          with a calendar on top.
        </Feature>
        <Feature
          label="02 new checklist"
          flow={newTripFlow}
          title="Four questions make a plan"
        >
          Where you&apos;re going, what for, on which passport and when you fly. Veeza works backwards from the flight to
          date each step.
        </Feature>
        <Feature
          label="03 each step"
          flow={stepFlow}
          title="Know why it’s due"
        >
          A step explains its date and links to its source, with when it was last verified. Set a reminder, add it to your
          calendar, then mark it as booked.
        </Feature>
        <h2>Design system</h2>
        <VeezaSystem />
      </>
    ),
  },
  {
    id: 'research',
    label: 'research',
    heading: 'What travelers do now',
    body: (
      <>
        <p>
          We surveyed 28 people, 14 of whom had applied for a visa before, and ran 3 think-aloud sessions.
        </p>
        <ul className="v-stats">
          <li>
            <h3>
              <CountUp to={71} />
            </h3>
            <p>used two or more tools to plan a single trip.</p>
          </li>
          <li>
            <h3>
              <CountUp to={33} />
            </h3>
            <p>found getting official information the most confusing step.</p>
          </li>
          <li>
            <h3>
              <CountUp to={23} />
            </h3>
            <p>asked friends or family about entry requirements.</p>
          </li>
        </ul>
        <p>
          In the sessions, people wanted to hear what the government itself says. One pointed out that “every website gives
          you a different price.” Another asked an AI tool first, then checked its answer.
        </p>

        <h2>User persona</h2>
        <p>Each of us wrote a persona and mapped their journey. Mine was Allie, who applies for visas often.</p>
        <div className="case-feature x-persona">
          <div className="x-persona-head">
            <img src={allie} alt="Illustrated portrait of Adventurous Allie" />
            <div>
              <h3>Adventurous Allie</h3>
              <p>53, remote software engineer in New York with a Chinese passport, runs marathons around the world</p>
            </div>
            <div>
              <h3>Needs</h3>
              <p>Reliable, up-to-date information, and one place to track several applications at once</p>
            </div>
          </div>
          <ol>
            {journey.map(({ step, feeling, mood }) => (
              <li key={step}>
                <MoodFace mood={mood} />
                <h3>{step}</h3>
                <p>{feeling}</p>
              </li>
            ))}
          </ol>
        </div>

        <h2>From insights to features</h2>
        <p>We grouped our notes, turned them into “how might we” questions, then listed what Veeza should include.</p>
        <ul className="x-pairs">
          <li>
            <h3>Official sites are hard to get through</h3>
            <p>So a checklist breaks the process into clear steps.</p>
          </li>
          <li>
            <h3>People double-check what AI tells them</h3>
            <p>So each step links to its source and says when it was last verified.</p>
          </li>
          <li>
            <h3>The process is unclear after applying</h3>
            <p>So a timeline covers appointments and waiting, not only the paperwork.</p>
          </li>
          <li>
            <h3>Travelers have to track it all themselves</h3>
            <p>So steps come with reminders and can go in your calendar.</p>
          </li>
        </ul>

        <h2>Competitor analysis</h2>
        <p>We compared four apps that help with visas: Atlys, iVisa, Passport Index and Visa Index.</p>
        <div className="x-competitors v-competitors">
          <div className="x-competitor-logos">
            {competitors.map(({ name, icon, place }) => (
              <span key={name} style={place}>
                <img src={icon} alt={name} />
              </span>
            ))}
          </div>
          <div className="x-competitor-phones">
            <img src={atlysHome} alt="Atlys's home screen, with a photo card and a visa date for each country" />
            <img src={ivisaCheckout} alt="iVisa's checkout for a Brazil visa, with paid extras to add to the order" />
          </div>
        </div>
        <div className="x-competitor-notes">
          <div>
            <h3>Strengths</h3>
            <p>Polished design, useful passport tools and clear information on who needs a visa.</p>
          </div>
          <div>
            <h3>Weaknesses</h3>
            <p>High fees, delivery promises that are hard to verify and little help with how to apply.</p>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'process',
    label: 'process',
    heading: 'From a sketch to the final screens',
    body: (
      <>
        <ul className="case-rows x-rounds v-rounds">
          <li>
            <div>
              <h3>
                <span>first</span>
                Paper sketches
              </h3>
              <p>
                Two ways to show a plan: a timeline of steps on top, and a calendar below. The final plan uses both, with a
                week of the calendar above the steps.
              </p>
            </div>
            <div>
              <img src={sketch} alt="Six pen sketches of phone screens: a timeline of steps on top, a calendar below" />
            </div>
            <DrawnArrow towards="left" />
          </li>
          <li>
            <div>
              <h3>
                <span>second</span>
                Mid-fi to final
              </h3>
              <p>
                Step counts became progress rings, and each trip now shows when its next step is due. The plus button got a
                label, and the muted teal became a brighter blue after feedback at our checkpoint.
              </p>
            </div>
            <div>
              <img src={midfi} alt="Mid-fi Checklists tab, with trips marked 4/8, 3/8, 2/8 and 8/8" />
              <img src={final} alt="Final Checklists tab, with a progress ring, next step and due date on each trip" />
            </div>
          </li>
        </ul>

        <h2>Designing with AI</h2>
        <p>
          We sketched our ideas without AI. Then we used Claude with Figma to start the design system and first screens,
          and reworked almost everything it made by hand.
        </p>

        <h2>A/B testing</h2>
        <p>We tested small details that show up on every screen.</p>
        <div className="v-tests">
          {tests.map(({ title, result, options }) => (
            <section key={title} className="case-feature">
              <div className="v-options">
                {options.map(({ src, alt }, i) => (
                  <div key={src}>
                    <img src={src} alt={alt} />
                    {i === 1 && <span>Our pick</span>}
                  </div>
                ))}
              </div>
              <div>
                <h3>{title}</h3>
                <p>{result}</p>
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
            <strong>Use AI as a resource, but don&apos;t rely on it.</strong> Claude helped us start the design system and
            first screens, but we still had to rework almost everything by hand. It was important
            for us to make the design decisions.
          </li>
          <li>
            <strong>Show the source.</strong> People double-checked what AI told them against official sites. For
            something as serious as a visa, where a step comes from matters as much as the step itself.
          </li>
        </ul>
        <Photos photos={teamPhotos} label="Photos of the team" />
      </>
    ),
  },
]

export default function Veeza() {
  return (
    <>
      {/* The product's typeface, for its design system */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap"
      />
      <CaseStudy
        title="Veeza"
        summary="A travel app that turns getting a visa into a plan, with my work focused on Checklists."
        details={details}
        cover={cover}
        phoneCover={phoneCover}
        coverAlt="Veeza logo beside a tilted phone, its plan for a trip to Japan scrolling"
        sections={sections}
      />
    </>
  )
}
