import header from '../assets/images/case-study/veeza/phone/header.webp'
import nav from '../assets/images/case-study/veeza/phone/nav.webp'
import switchOn from '../assets/images/case-study/veeza/phone/switch-on.webp'
import todo from '../assets/images/case-study/veeza/phone/todo.webp'
import { screens, type VeezaScene, type VeezaScreen } from '../data/veezaPrototype'
import PhoneDemo, { type PhoneFlow } from './PhoneDemo'

const names = Object.keys(screens) as VeezaScreen[]

/** The Checklists prototype, playing by itself. Needs Montserrat, which Veeza.tsx loads. Styled by .vp in index.css. */
export default function VeezaPhone({ flow }: { flow: PhoneFlow<VeezaScene> }) {
  const used = new Set([flow.start, flow.still, ...flow.steps.map(({ set }) => set)].flatMap(({ open = [] }) => open))

  return (
    <PhoneDemo flow={flow}>
      {({ open, y = 0, booked, flyTo, calendar }) => (
        <div className="vp">
          {names
            .filter((name) => used.has(name))
            .map((name) => {
              const { src, spots } = screens[name]
              const state = open.at(-1) === name ? 'on' : open.includes(name) ? 'under' : 'closed'
              return (
                <div key={name} className="vp-screen" data-name={name} data-state={state}>
                  <div className="vp-scroll" style={name === 'plan' ? { translate: `0 ${-y}px` } : undefined}>
                    <img src={src} alt="" />
                    {name === 'plan' && <img className="vp-todo" src={todo} alt="" data-hidden={booked || undefined} />}
                    {name === 'plan' && flyTo && <span className="vp-fly">Fly to {flyTo}</span>}
                    {name === 'step' && (
                      <img className="vp-switch" src={switchOn} alt="" data-hidden={!calendar || undefined} />
                    )}
                  </div>
                  {name === 'plan' && (
                    <>
                      <img className="vp-header" src={header} alt="" />
                      <img className="vp-nav" src={nav} alt="" />
                    </>
                  )}
                  {Object.entries(spots).map(([at, [left, top]]) => (
                    <i key={at} data-at={at} style={{ left, top }} />
                  ))}
                </div>
              )
            })}
        </div>
      )}
    </PhoneDemo>
  )
}
