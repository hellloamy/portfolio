import doorPickup from '../assets/images/case-study/findback/phone/door-pickup.webp'
import filterPanel from '../assets/images/case-study/findback/phone/filter.webp'
import homeHeader from '../assets/images/case-study/findback/phone/home-header.webp'
import homeList from '../assets/images/case-study/findback/phone/home-list.webp'
import intro from '../assets/images/case-study/findback/phone/intro.webp'
import listing from '../assets/images/case-study/findback/phone/listing.webp'
import listingHeader from '../assets/images/case-study/findback/phone/listing-header.webp'
import matches from '../assets/images/case-study/findback/phone/matches.webp'
import matchesHeader from '../assets/images/case-study/findback/phone/matches-header.webp'
import nav from '../assets/images/case-study/findback/phone/nav.webp'
import publicMeetup from '../assets/images/case-study/findback/phone/public-meetup.webp'
import report from '../assets/images/case-study/findback/phone/report.webp'
import reportHeader from '../assets/images/case-study/findback/phone/report-header.webp'
import type { FindbackScene, FindbackScreen } from '../data/findbackPrototype'
import PhoneDemo, { type PhoneFlow } from './PhoneDemo'
import { useTyping } from './useTyping'

const screens: Record<FindbackScreen, { header: string; body: string }> = {
  home: { header: homeHeader, body: homeList },
  listing: { header: listingHeader, body: listing },
  report: { header: reportHeader, body: report },
  matches: { header: matchesHeader, body: matches },
}

const names = Object.keys(screens) as FindbackScreen[]

/** What goes into the report, over each field's placeholder. `top` is from the top of the form. It's typed,
    except the category, which is picked from a list. */
const fields = [
  { at: 'name', top: 239, text: 'Owala Water Bottle' },
  { at: 'category', top: 492, text: 'water bottles', picked: true },
  {
    at: 'description',
    top: 588,
    text: 'Beige Owala bottle with a black-and-red lid. Found at a Yummy Future café table.',
  },
  { at: 'address', top: 1027, text: '609 E Green St, Champaign, IL' },
]

/** The filter's categories, without "all" */
const categories = [
  'misc',
  'government ids',
  'student ids',
  'wallets',
  'water bottles',
  'electronics',
  'chargers',
  'umbrellas',
]

/** The pickup options that get chosen, in yellow over the pink ones in the picture */
const pickups = [
  { at: 'door', left: 24, src: doorPickup },
  { at: 'meetup', left: 142.5, src: publicMeetup },
]

/** Types the text once it's `on`. The letters still to come keep their space, so lines don't jump. */
function Typed({ text, on }: { text: string; on: boolean }) {
  const count = useTyping(on, text.length, 32)
  return (
    <>
      {text.slice(0, count)}
      {on && count < text.length && <span className="fb-caret" />}
      <span className="fb-untyped">{text.slice(count)}</span>
    </>
  )
}

/** Apple's status bar, the same as on the X prototype. The time is SF Pro as an outline, since only Apple devices
    have the font. */
function StatusBar() {
  return (
    <div className="fb-status">
      <svg viewBox="0 0 393 54" width="393" height="54" fill="currentColor">
        <path d="M60.13 24.65Q61.09 24.65 61.96 25Q62.82 25.36 63.49 26.1Q64.15 26.84 64.54 28Q64.92 29.16 64.92 30.79L64.92 30.8Q64.92 32.82 64.34 34.26Q63.75 35.69 62.67 36.46Q61.59 37.23 60.09 37.23Q58.99 37.23 58.1 36.82Q57.22 36.42 56.64 35.71Q56.06 35 55.86 34.09L55.84 34L57.95 34L57.98 34.08Q58.14 34.5 58.43 34.81Q58.72 35.13 59.14 35.3Q59.56 35.47 60.09 35.47Q61.04 35.47 61.64 34.91Q62.24 34.35 62.54 33.41Q62.84 32.46 62.88 31.32Q62.89 31.2 62.89 31.08Q62.89 30.96 62.89 30.84L62.52 28.84Q62.52 28.15 62.2 27.6Q61.89 27.04 61.35 26.72Q60.82 26.39 60.15 26.39Q59.49 26.39 58.95 26.71Q58.41 27.03 58.09 27.57Q57.77 28.12 57.77 28.79L57.77 28.81Q57.77 29.5 58.08 30.03Q58.39 30.57 58.92 30.88Q59.45 31.18 60.13 31.18Q60.81 31.18 61.35 30.88Q61.89 30.58 62.2 30.06Q62.52 29.53 62.52 28.85L62.52 28.84L63.02 28.84L63.02 31.04L62.73 31.04Q62.51 31.52 62.09 31.92Q61.67 32.33 61.05 32.58Q60.42 32.83 59.6 32.83Q58.45 32.83 57.57 32.32Q56.69 31.8 56.19 30.91Q55.69 30.01 55.69 28.87L55.69 28.86Q55.69 27.64 56.26 26.69Q56.83 25.74 57.83 25.2Q58.84 24.65 60.13 24.65ZM68.25 35.32Q67.68 35.32 67.31 34.94Q66.93 34.56 66.93 34.02Q66.93 33.46 67.31 33.08Q67.68 32.7 68.25 32.7Q68.82 32.7 69.2 33.08Q69.57 33.46 69.57 34.02Q69.57 34.56 69.2 34.94Q68.82 35.32 68.25 35.32ZM68.25 29.16Q67.68 29.16 67.31 28.78Q66.93 28.41 66.93 27.86Q66.93 27.3 67.31 26.92Q67.68 26.55 68.25 26.55Q68.82 26.55 69.2 26.92Q69.57 27.3 69.57 27.86Q69.57 28.41 69.2 28.78Q68.82 29.16 68.25 29.16ZM77.39 36.93L77.39 34.63L71.54 34.63L71.54 32.88Q72.01 32.07 72.49 31.26Q72.97 30.44 73.46 29.64Q73.95 28.83 74.44 28.04Q74.94 27.24 75.43 26.47Q75.93 25.69 76.42 24.95L79.44 24.95L79.44 32.86L81.06 32.86L81.06 34.63L79.44 34.63L79.44 36.93ZM73.52 32.91L77.43 32.91L77.43 26.66L77.31 26.66Q76.94 27.23 76.55 27.83Q76.17 28.42 75.78 29.05Q75.39 29.67 75 30.3Q74.62 30.92 74.25 31.55Q73.87 32.18 73.52 32.79ZM85.59 36.93L85.59 27.06L85.44 27.06L82.46 29.16L82.46 27.15L85.59 24.95L87.72 24.95L87.72 36.93Z" />
        <path transform="translate(282.17 24.39)" fillRule="evenodd" d="M19.2 1.14623C19.2 0.513183 18.7224 0 18.1333 0H17.0667C16.4776 0 16 0.513183 16 1.14623V11.0802C16 11.7132 16.4776 12.2264 17.0667 12.2264H18.1333C18.7224 12.2264 19.2 11.7132 19.2 11.0802V1.14623ZM11.7659 2.44528H12.8326C13.4217 2.44528 13.8992 2.97078 13.8992 3.61902V11.0527C13.8992 11.7009 13.4217 12.2264 12.8326 12.2264H11.7659C11.1768 12.2264 10.6992 11.7009 10.6992 11.0527V3.61902C10.6992 2.97078 11.1768 2.44528 11.7659 2.44528ZM7.43411 5.09433H6.36745C5.77834 5.09433 5.30078 5.62652 5.30078 6.28301V11.0377C5.30078 11.6942 5.77834 12.2264 6.36745 12.2264H7.43411C8.02322 12.2264 8.50078 11.6942 8.50078 11.0377V6.28301C8.50078 5.62652 8.02322 5.09433 7.43411 5.09433ZM2.13333 7.53962H1.06667C0.477563 7.53962 0 8.06421 0 8.71132V11.0547C0 11.7018 0.477563 12.2264 1.06667 12.2264H2.13333C2.72244 12.2264 3.2 11.7018 3.2 11.0547V8.71132C3.2 8.06421 2.72244 7.53962 2.13333 7.53962Z" />
        <path transform="translate(308.37 24.34)" fillRule="evenodd" d="M8.5713 2.46628C11.0584 2.46639 13.4504 3.38847 15.2529 5.04195C15.3887 5.1696 15.6056 5.16799 15.7393 5.03834L17.0368 3.77487C17.1045 3.70911 17.1422 3.62004 17.1417 3.52735C17.1411 3.43467 17.1023 3.34603 17.0338 3.28104C12.3028 -1.09368 4.83907 -1.09368 0.108056 3.28104C0.039524 3.34598 0.000639766 3.4346 7.82398e-06 3.52728C-0.000624118 3.61996 0.0370483 3.70906 0.104689 3.77487L1.40255 5.03834C1.53615 5.16819 1.75327 5.1698 1.88893 5.04195C3.69167 3.38836 6.08395 2.46628 8.5713 2.46628ZM8.56795 6.68656C9.92527 6.68647 11.2341 7.19821 12.2403 8.12234C12.3763 8.2535 12.5907 8.25065 12.7234 8.11593L14.0106 6.79663C14.0784 6.72742 14.1161 6.63355 14.1151 6.53599C14.1141 6.43844 14.0746 6.34536 14.0054 6.27757C10.9416 3.38672 6.19688 3.38672 3.13305 6.27757C3.06384 6.34536 3.02435 6.43849 3.02345 6.53607C3.02254 6.63365 3.06028 6.72752 3.12822 6.79663L4.41513 8.11593C4.54778 8.25065 4.76215 8.2535 4.89823 8.12234C5.90368 7.19882 7.21152 6.68713 8.56795 6.68656ZM11.0924 9.48011C11.0943 9.58546 11.0572 9.68703 10.9899 9.76084L8.81327 12.2156C8.74946 12.2877 8.66247 12.3283 8.5717 12.3283C8.48093 12.3283 8.39394 12.2877 8.33013 12.2156L6.1531 9.76084C6.08585 9.68697 6.04886 9.58537 6.05085 9.48002C6.05284 9.37467 6.09365 9.27491 6.16364 9.20429C7.55374 7.8904 9.58966 7.8904 10.9798 9.20429C11.0497 9.27497 11.0904 9.37476 11.0924 9.48011Z" />
        <g transform="translate(332.51 24)">
          <rect x=".5" y=".5" width="24" height="12" rx="3.8" fill="none" stroke="currentColor" opacity=".35" />
          <path d="M26 4.78113V8.8566C26.8047 8.51143 27.328 7.70847 27.328 6.81886C27.328 5.92926 26.8047 5.1263 26 4.78113" opacity=".4" />
          <path d="M2 6C2 4.59987 2 3.8998 2.27248 3.36502C2.51217 2.89462 2.89462 2.51217 3.36502 2.27248C3.8998 2 4.59987 2 6 2H19C20.4001 2 21.1002 2 21.635 2.27248C22.1054 2.51217 22.4878 2.89462 22.7275 3.36502C23 3.8998 23 4.59987 23 6V7C23 8.40013 23 9.1002 22.7275 9.63498C22.4878 10.1054 22.1054 10.4878 21.635 10.7275C21.1002 11 20.4001 11 19 11H6C4.59987 11 3.8998 11 3.36502 10.7275C2.89462 10.4878 2.51217 10.1054 2.27248 9.63498C2 9.1002 2 8.40013 2 7V6Z" />
        </g>
      </svg>
    </div>
  )
}

/** The findback prototype, playing by itself. Its screens are pictures of the frames in Figma, corrected after
    the challenge. Needs Geist and Young Serif, which Findback.tsx loads. Styled by .fb in index.css. */
export default function FindbackPhone({ flow }: { flow: PhoneFlow<FindbackScene> }) {
  const used = new Set([flow.start, flow.still, ...flow.steps.map(({ set }) => set)].flatMap(({ open = [] }) => open))

  return (
    <PhoneDemo flow={flow}>
      {({ intro: starting, open, y = 0, filter, filled = 0, choosing, picked = 0, verify, detail, sent }) => (
        <div className="fb">
          {names
            .filter((name) => used.has(name))
            .map((name) => (
              <div key={name} className="fb-screen" data-name={name} data-open={open.includes(name) || undefined}>
                <div className="fb-body" style={name === 'home' ? undefined : { translate: `0 ${-y}px` }}>
                  <img src={screens[name].body} alt="" />
                  {name === 'home' && <i data-at="bottle" style={{ left: 104, top: 133 }} />}
                  {name === 'report' && (
                    <>
                      {fields.map(({ at, top, text, picked: chosen }, i) => (
                        <div key={at} className="fb-field" style={{ top }} data-shown={i < filled || undefined}>
                          {chosen ? text : <Typed text={text} on={i < filled} />}
                          <i data-at={at} style={{ left: 90, top: 9 }} />
                        </div>
                      ))}
                      <svg className="fb-chevron" data-open={choosing || undefined} viewBox="0 0 16 16" fill="none">
                        <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <div className="fb-categories" data-shown={choosing || undefined}>
                        {categories.map((name) => {
                          const chosen = name === 'water bottles'
                          return (
                            <span key={name} data-chosen={(chosen && filled > 1) || undefined}>
                              {name}
                              {chosen && <i data-at="waterBottles" style={{ left: '50%', top: '50%' }} />}
                            </span>
                          )
                        })}
                      </div>
                      {pickups.map(({ at, left, src }, i) => (
                        <div key={at} className="fb-pickup" style={{ left }}>
                          <img src={src} alt="" data-shown={i < picked || undefined} />
                          <i data-at={at} style={{ left: 54, top: 48 }} />
                        </div>
                      ))}
                      <i data-at="post" style={{ left: 196, top: 1253 }} />
                    </>
                  )}
                  {name === 'matches' && (
                    <>
                      <i data-at="accept" style={{ left: 278, top: 519 }} />
                      <div className="fb-waiting" data-shown={sent || undefined}>
                        under review
                      </div>
                    </>
                  )}
                </div>
                {name === 'home' && (
                  <>
                    <div className="fb-shade" data-shown={filter || undefined} />
                    <img className="fb-filter" src={filterPanel} alt="" data-shown={filter || undefined} />
                  </>
                )}
                <img className="fb-header" src={screens[name].header} alt="" data-hidden={(name === 'home' && filter) || undefined} />
                {name === 'home' && <i data-at="filter" style={{ left: 342, top: 145 }} />}
                {name === 'listing' && <i data-at="back" style={{ left: 40, top: 80 }} />}
                <StatusBar />
              </div>
            ))}
          <div className="fb-nav">
            <img src={nav} alt="" />
            <i data-at="plus" style={{ left: 195, top: 35 }} />
          </div>
          {flow.start.intro && (
            <div className="fb-intro" data-shown={starting || undefined}>
              <img src={intro} alt="" />
              <i data-at="start" style={{ left: 197, top: 764 }} />
              <StatusBar />
            </div>
          )}
          <div className="fb-island" />
          {used.has('matches') && (
            <div className="fb-verify" data-shown={verify || undefined}>
              <div>
                <h3>verify ownership</h3>
                <div>
                  to protect privacy, describe something specific about this item that only its owner would know. the other
                  party won&apos;t see your contact details until they confirm.
                </div>
                <div className="fb-examples">
                  <b>examples of good details</b>
                  <span>· a scratch, sticker, or marking</span>
                  <span>· what&apos;s inside (cards, receipts, contents)</span>
                  <span>· a serial number or engraving</span>
                  <span>· the exact model or color combination</span>
                </div>
                <div className="fb-detail">
                  {!detail && <span className="fb-placeholder">enter details...</span>}
                  <Typed text="there’s a Hack4Impact sticker on it" on={!!detail} />
                  <i data-at="detail" style={{ left: 120, top: 38 }} />
                </div>
                <div className="fb-submit">
                  submit
                  <i data-at="submit" style={{ left: '50%', top: '50%' }} />
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </PhoneDemo>
  )
}
