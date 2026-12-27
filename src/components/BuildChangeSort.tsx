import type { CSSProperties } from 'react'
import checked from '../assets/images/case-study/build-change/checked.svg'
import radio from '../assets/images/case-study/build-change/radio.svg'
import radioSelected from '../assets/images/case-study/build-change/radio-selected.svg'
import unsorted from '../assets/images/case-study/build-change/unsorted.svg'
import { brick, brickPath, materialIcons, rebar, rebarConcrete } from '../lib/buildChangePhotos'
import BuildChangeScreen, { type Step } from './BuildChangeScreen'

const categories = ['Brick Wall', 'Rebar', 'Roof · Corrugated Metal', 'Roof · Brick']
const REBAR = 1

/** How long photos have waited, redder the longer it's been */
const long = { text: '3d 1h', color: '#7a1c1a' }
const medium = { text: '3h 12m', color: '#d9870c' }
const short = { text: '21m', color: '#0a5e2e' }

const photos = [
  { ...rebarConcrete, wait: long },
  { ...brick, wait: long },
  { ...rebar, wait: long },
  { ...brickPath, wait: long },
  { ...brick, wait: long },
  { ...brickPath, wait: medium },
  { ...rebarConcrete, wait: medium },
  { ...rebar, wait: medium },
  { ...brickPath, wait: medium },
  { ...rebar, wait: medium },
  { ...brick, wait: medium },
  { ...rebarConcrete, wait: medium },
  { ...rebar, wait: short },
  { ...brick, wait: medium },
  { ...rebarConcrete, wait: short },
  { ...brickPath, wait: short },
]

/** Where the rebar photos are. They're checked in this order. */
const picks = photos.flatMap(({ material }, i) => (material === 'Rebar' ? [i] : []))

type Scene = {
  /** Whether Rebar is on, so photos can be checked */
  selecting: boolean
  /** How many of the picks are in Rebar */
  count: number
  /** Whether the picks have left the grid */
  sorted: boolean
}

const START: Scene = { selecting: false, count: 0, sorted: false }

const steps: Step<Scene>[] = [
  { to: 'rebar', set: { selecting: true }, hold: 700 },
  ...picks.map((photo, i) => ({ to: `photo-${photo}`, set: { count: i + 1 }, hold: 120, quick: i > 0 })),
  { set: {}, hold: 500 },
  { to: 'rebar', set: { selecting: false, sorted: true }, hold: 1800 },
  { to: 'send', set: { count: 0 }, hold: 1500 },
  { set: START, hold: 1200 },
]

/** Build Change's image sort, playing by itself: a cursor picks Rebar, checks the rebar photos, which
    leave the grid, and sends them. From the screens in Figma, with
    the dashboard's cards. Styled by .bci- and .bcp-card in index.css. */
export default function BuildChangeSort() {
  return (
    <BuildChangeScreen
      title="Image Sort"
      height={832}
      active={3}
      start={START}
      steps={steps}
      label="Animation of the BCtap image sort page. Categories are on the left, and photos waiting to be sorted are on the right with how long they've waited. A cursor picks the rebar category, checks eight rebar photos, which change from unsorted to rebar and leave the grid, and sends them."
    >
      {({ selecting, count, sorted }) => (
        <div className="bci">
          <div className="bci-panel">
            <p className="bci-heading">Categories</p>
            {categories.map((name, i) => {
              const isOn = selecting && i === REBAR
              return (
                <div
                  key={name}
                  className="bci-category"
                  data-on={isOn || undefined}
                  data-at={i === REBAR ? 'rebar' : undefined}
                >
                  <img src={isOn ? radioSelected : radio} alt="" />
                  {name}
                  <span>{i === REBAR ? count : 0}</span>
                </div>
              )
            })}
            <div className="bci-send" data-at="send">
              Send {count} {count === 1 ? 'Image' : 'Images'}
            </div>
          </div>
          <p className="bci-heading">Images</p>
          <div className="bci-photos">
            {photos.map(({ src, material, wait }, i) => {
              const isPick = material === 'Rebar'
              // Stays labeled as it leaves the grid
              const isLabeled = isPick && picks.indexOf(i) < count
              const isChecked = selecting && isLabeled
              // The photos that stay close the gaps
              const place = sorted && !isPick ? i - picks.filter((pick) => pick < i).length : i
              return (
                <div
                  key={i}
                  className="bcp-card"
                  style={{ translate: `${(place % 4) * 211}px ${Math.floor(place / 4) * 173}px` }}
                  data-at={`photo-${i}`}
                  data-selected={isChecked || undefined}
                  data-gone={(sorted && isPick) || undefined}
                >
                  <img src={src} alt="" loading="lazy" />
                  <span data-unsorted={!isLabeled || undefined}>
                    <img src={isLabeled ? materialIcons[material] : unsorted} alt="" />
                    {isLabeled ? material : 'Unsorted'}
                    <span className="bci-wait" style={{ '--wait': wait.color } as CSSProperties}>
                      {wait.text}
                    </span>
                  </span>
                  {selecting && <i>{isChecked && <img src={checked} alt="" />}</i>}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </BuildChangeScreen>
  )
}
