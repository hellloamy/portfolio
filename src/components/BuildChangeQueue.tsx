import type { CSSProperties, ReactNode } from 'react'
import back from '../assets/images/case-study/build-change/back.svg'
import checked from '../assets/images/case-study/build-change/checked.svg'
import dateIcon from '../assets/images/case-study/build-change/date.svg'
import dateIconPressed from '../assets/images/case-study/build-change/date-pressed.svg'
import expand from '../assets/images/case-study/build-change/expand.svg'
import materialIcon from '../assets/images/case-study/build-change/material.svg'
import materialIconPressed from '../assets/images/case-study/build-change/material-pressed.svg'
import multiselect from '../assets/images/case-study/build-change/multiselect.svg'
import multiselectPressed from '../assets/images/case-study/build-change/multiselect-pressed.svg'
import next from '../assets/images/case-study/build-change/next.svg'
import { materialIcons, type Photo, type Queue } from '../lib/buildChangePhotos'
import BuildChangeAvatar from './BuildChangeAvatar'

/** A filter that's on: what its button says, if not its name, and what's open under it */
type Filter = { label?: string; menu?: ReactNode }

/** One status: a row that scrolls sideways, or a grid that fills the screen when expanded. The data-at
    names are where BuildChangeScreen's cursor can go. */
export default function BuildChangeQueue({
  queue,
  index,
  photos = queue.photos,
  date,
  material,
  selecting = false,
  selected = [],
  scrolled = false,
  expanded = false,
  down = false,
  hidden = false,
}: {
  queue: Queue
  index: number
  photos?: Photo[]
  date?: Filter
  material?: Filter
  selecting?: boolean
  /** Which photos are checked */
  selected?: number[]
  /** Whether the row is scrolled to its end */
  scrolled?: boolean
  expanded?: boolean
  /** Whether the expanded grid is scrolled to its end */
  down?: boolean
  hidden?: boolean
}) {
  // Rows of five, 149px tall and 24px apart, with 16px around them, in a panel 668px tall
  const gridHeight = Math.ceil(photos.length / 5) * 173 + 8
  // Photos are 195px wide and 16px apart, in a row 1128px wide
  const rowEnd = Math.min(0, 1128 - (photos.length * 211 - 16))

  return (
    <div className="bcp-queue" hidden={hidden} data-expanded={expanded || undefined}>
      <div className="bcp-queue-head">
        {expanded && <img src={back} alt="" className="bcp-flip" data-at="back" />}
        <span className="bc-tag" style={{ color: queue.color }}>
          <span>{queue.name}</span>
          {photos.length}
        </span>
        <div className="bcp-controls">
          <div className="bcp-menu">
            <span className={`bc-button ${date ? 'is-pressed' : ''}`} data-at={`date-${index}`}>
              {date?.label ?? 'Date'} <img src={date ? dateIconPressed : dateIcon} alt="" />
            </span>
            {date?.menu}
          </div>
          <div className="bcp-menu">
            <span className={`bc-button bcp-material ${material ? 'is-pressed' : ''}`} data-at={`material-${index}`}>
              {material?.label ?? 'Material'} <img src={material ? materialIconPressed : materialIcon} alt="" />
            </span>
            {material?.menu}
          </div>
          <span className={`bc-button ${selecting ? 'is-pressed' : ''}`} data-at={`multiselect-${index}`}>
            Multiselect <img src={selecting ? multiselectPressed : multiselect} alt="" />
          </span>
          <img src={expand} alt="" className="bcp-expand" data-at={`expand-${index}`} />
        </div>
      </div>

      <div
        className="bcp-panel"
        data-down={(expanded && down) || undefined}
        style={{ '--grid': gridHeight, '--row-end': `${rowEnd}px` } as CSSProperties}
      >
        <div className="bcp-photos" data-scrolled={scrolled || undefined}>
          {photos.map((photo, i) => {
            const isSelected = selecting && selected.includes(i)
            return (
              <div
                key={photo.id}
                className="bcp-card"
                data-at={`photo-${index}-${i}`}
                data-selected={isSelected || undefined}
              >
                <img src={photo.src} alt="" loading="lazy" />
                <span>
                  <img src={materialIcons[photo.material]} alt="" />
                  {photo.material}
                  <BuildChangeAvatar person={photo.person} />
                </span>
                {selecting && <i>{isSelected && <img src={checked} alt="" />}</i>}
              </div>
            )
          })}
        </div>
        {expanded && <span className="bcp-thumb" />}
        {scrolled && (
          <span className="bcp-scroll is-left">
            <img src={next} alt="" className="bcp-flip" />
          </span>
        )}
        {!expanded && !scrolled && rowEnd < 0 && (
          <span className="bcp-scroll" data-at={`scroll-${index}`}>
            <img src={next} alt="" />
          </span>
        )}
      </div>
    </div>
  )
}
