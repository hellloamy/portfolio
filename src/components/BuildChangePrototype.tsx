import checked from '../assets/images/case-study/build-change/checked-small.svg'
import chevron from '../assets/images/case-study/build-change/chevron.svg'
import close from '../assets/images/case-study/build-change/close-large.svg'
import download from '../assets/images/case-study/build-change/download.svg'
import maskBricks from '../assets/images/case-study/build-change/mask-bricks.webp'
import maskMortar from '../assets/images/case-study/build-change/mask-mortar.webp'
import maskPath from '../assets/images/case-study/build-change/mask-path.webp'
import maskPlants from '../assets/images/case-study/build-change/mask-plants.webp'
import maskWall from '../assets/images/case-study/build-change/mask-wall.webp'
import month from '../assets/images/case-study/build-change/month.svg'
import nextLarge from '../assets/images/case-study/build-change/next-large.svg'
import {
  makePhotos,
  MINUTE,
  NOW,
  queues as sharedQueues,
  type Material,
  type Photo,
  type Queue,
} from '../lib/buildChangePhotos'
import BuildChangeAvatar from './BuildChangeAvatar'
import BuildChangeQueue from './BuildChangeQueue'
import BuildChangeScreen, { type Step } from './BuildChangeScreen'

/** Ten photos in each queue, as in Figma. Done has six rows of the grid, so there's more to scroll to.
    The dates put the photos that get opened at the times they have in Figma. */
const photos = [
  makePhotos('queue', 0, new Date(2026, 9, 4, 12, 45), 500, 10),
  makePhotos('processing', 5, new Date(2026, 9, 3, 22, 17), 175, 10),
  makePhotos('done', 13, new Date(2026, 9, 3, 23, 29), 105, 30),
]
const queues = sharedQueues.map((queue, i) => ({ ...queue, photos: photos[i] }))
/** Where the second rebar photo is in Processing, which is opened once the rest are filtered out */
const secondRebar = photos[1].flatMap(({ material }, i) => (material === 'Rebar' ? [i] : []))[1]

/** Traced from photo-brick-path.webp, the only finished photo that gets opened */
const masks = [maskWall, maskBricks, maskMortar, maskPath, maskPlants]

/** First and last day of the month, or neither */
type Range = [number?, number?]

function ago(date: Date) {
  const count = (n: number, unit: string) => `${n} ${unit}${n === 1 ? '' : 's'} ago`
  const days = NOW.getDate() - date.getDate()
  if (days) return count(days, 'day')
  const minutes = Math.round((NOW.getTime() - date.getTime()) / MINUTE)
  return minutes < 60 ? count(minutes, 'minute') : count(Math.floor(minutes / 60), 'hour')
}

function when(date: Date) {
  const day = date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  const time = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  return `${day} at ${time} (${ago(date)})`
}

/** What the dashboard is showing. Each filter plays out in its own queue. */
type Scene = {
  scrolled: boolean
  menu: 'date' | 'material' | null
  range: Range
  /** Whether `range` has been saved, which filters the photos */
  saved: boolean
  material: Material | null
  selecting: boolean
  selected: number[]
  expanded: boolean
  /** Whether the expanded grid is scrolled to its end */
  down: boolean
  /** The queue that has a photo open, and which photo */
  open: [queue: number, photo: number] | null
}

const START: Scene = {
  scrolled: false,
  menu: null,
  range: [],
  saved: false,
  material: null,
  selecting: false,
  selected: [],
  expanded: false,
  down: false,
  open: null,
}

const steps: Step<Scene>[] = [
  { to: 'scroll-0', set: { scrolled: true }, hold: 1300 },
  { to: 'date-0', set: { menu: 'date' }, hold: 500 },
  { to: 'day-2', set: { range: [2] }, hold: 100 },
  { to: 'day-4', set: { range: [2, 4] }, hold: 500 },
  { to: 'save', set: { menu: null, saved: true, scrolled: false }, hold: 1000 },
  { to: 'photo-0-0', set: { open: [0, 0] }, hold: 2000 },
  { to: 'close', set: { open: null }, hold: 300 },
  { to: 'material-1', set: { menu: 'material' }, hold: 400 },
  { to: 'rebar', set: { material: 'Rebar' }, hold: 700 },
  { to: 'material-1', set: { menu: null }, hold: 500 },
  { to: 'photo-1-1', set: { open: [1, secondRebar] }, hold: 2000 },
  { to: 'close', set: { open: null }, hold: 300 },
  { to: 'multiselect-2', set: { selecting: true }, hold: 400 },
  { to: 'photo-2-0', set: { selected: [0] }, hold: 100 },
  { to: 'photo-2-2', set: { selected: [0, 2] }, hold: 100 },
  { to: 'photo-2-3', set: { selected: [0, 2, 3] }, hold: 1100 },
  { to: 'expand-2', set: { expanded: true, selecting: false, selected: [] }, hold: 900 },
  { to: 'photo-2-12', set: { down: true }, hold: 1300, scrolls: true },
  { to: 'photo-2-19', set: { open: [2, 19] }, hold: 2600 },
  { to: 'close', set: { open: null }, hold: 400 },
  { to: 'back', set: START, hold: 1500 },
]

function rangeLabel([from, to]: Range) {
  if (!from) return 'Date'
  return to ? `Oct ${from} - ${to}, 2026` : `Oct ${from}, 2026`
}

const blankDays = new Date(2026, 9, 1).getDay()

function Calendar({ range: [from, to] }: { range: Range }) {
  return (
    <div className="bcp-calendar">
      <div className="bcp-calendar-head">
        <img src={month} alt="" className="bcp-flip" />
        <p>October 2026</p>
        <img src={month} alt="" />
        <span data-at="save">Save</span>
        <span>Reset</span>
      </div>
      <div className="bcp-days">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <b key={day}>{day}</b>
        ))}
        {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
          <span
            key={day}
            data-at={`day-${day}`}
            data-future={day > NOW.getDate() || undefined}
            data-picked={day === from || day === to || undefined}
            data-range={from && to ? (day === from ? 'from' : day === to ? 'to' : day > from && day < to ? 'in' : undefined) : undefined}
            style={day === 1 ? { gridColumnStart: blankDays + 1 } : undefined}
          >
            <span>{day}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function OpenPhoto({ queue, photo }: { queue: Queue; photo: Photo }) {
  const done = queue.name === 'Done'

  return (
    <div className="bcp-overlay">
      <span className="bcp-step">
        <img src={nextLarge} alt="" className="bcp-flip" />
      </span>
      <div className="bcp-open">
        <div className="bcp-open-head">
          <span className="bc-tag" style={{ color: queue.color }}>
            <span>{queue.name}</span>
          </span>
          <img src={close} alt="" data-at="close" />
        </div>
        <div className="bcp-open-photo">
          <img src={photo.src} alt="" />
          {done && (
            <>
              <span>{photo.result}</span>
              <i>
                <img src={download} alt="" />
              </i>
            </>
          )}
        </div>
        {done && (
          <div className="bcp-masks">
            <img src={photo.src} alt="" />
            {masks.map((mask) => (
              <img key={mask} src={mask} alt="" />
            ))}
          </div>
        )}
        <div className="bcp-open-foot">
          <BuildChangeAvatar person={photo.person} />
          <p>
            Uploaded by {photo.person.name} &nbsp;·&nbsp; {queue.event} on {when(photo.date)}
          </p>
          <span>
            {queue.format} <img src={chevron} alt="" />
          </span>
          <span className="bc-button bc-download is-pressed">{done ? 'Download All' : 'Download'}</span>
        </div>
      </div>
      <span className="bcp-step">
        <img src={nextLarge} alt="" />
      </span>
    </div>
  )
}

/** What a queue shows. The date filter plays in the first, material in the second, multiselect and the
    grid in the third. */
function queueProps(index: number, scene: Scene) {
  const { photos } = queues[index]
  const [from, to] = scene.range
  if (index === 0) {
    const isOpen = scene.menu === 'date'
    return {
      photos: scene.saved ? photos.filter(({ date }) => date.getDate() >= from! && date.getDate() <= to!) : photos,
      date: isOpen || from ? { label: rangeLabel(scene.range), menu: isOpen && <Calendar range={scene.range} /> } : undefined,
      scrolled: scene.scrolled,
    }
  }
  if (index === 1) {
    const isOpen = scene.menu === 'material'
    const menu = (
      <div className="bcp-materials">
        {(['Brick Wall', 'Rebar'] as const).map((name) => (
          <span key={name} data-at={name === 'Rebar' ? 'rebar' : undefined}>
            {name === scene.material ? <img src={checked} alt="" /> : <i />}
            {name}
          </span>
        ))}
      </div>
    )
    return {
      photos: scene.material ? photos.filter(({ material }) => material === scene.material) : photos,
      material: isOpen || scene.material ? { menu: isOpen && menu } : undefined,
    }
  }
  return { selecting: scene.selecting, selected: scene.selected, expanded: scene.expanded, down: scene.down }
}

/** The final dashboard, playing by itself: a cursor scrolls a queue, filters by date and material,
    selects photos, expands a queue, scrolls it and opens photos. From the screens in Figma. */
export default function BuildChangePrototype() {
  return (
    <BuildChangeScreen
      title="Dashboard"
      height={847}
      active={0}
      start={START}
      steps={steps}
      isCentered={({ open }, to) => !!open && !to}
      label="Animation of the BCtap dashboard. Photos sit in rows by status: in queue, processing and done. A cursor scrolls a row, filters by date and material, selects several photos, expands a row into a grid, and opens photos to see their details."
    >
      {(scene) => (
        <>
          <div className="bcp-queues">
            {queues.map((queue, i) => (
              <BuildChangeQueue
                key={queue.name}
                queue={queue}
                index={i}
                hidden={scene.expanded && i !== 2}
                {...queueProps(i, scene)}
              />
            ))}
          </div>
          {scene.open && (
            <OpenPhoto queue={queues[scene.open[0]]} photo={queues[scene.open[0]].photos[scene.open[1]]} />
          )}
        </>
      )}
    </BuildChangeScreen>
  )
}
