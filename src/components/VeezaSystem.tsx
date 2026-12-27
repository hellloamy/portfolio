import argentina from '../assets/images/case-study/veeza/system/argentina.svg'
import armenia from '../assets/images/case-study/veeza/system/armenia.svg'
import australia from '../assets/images/case-study/veeza/system/australia.svg'
import checklist from '../assets/images/case-study/veeza/system/checklist.svg'
import chevron from '../assets/images/case-study/veeza/system/chevron.svg'
import eligible from '../assets/images/case-study/veeza/system/eligible.svg'
import evisa from '../assets/images/case-study/veeza/system/evisa.svg'
import explore from '../assets/images/case-study/veeza/system/explore.svg'
import notAllowed from '../assets/images/case-study/veeza/system/not-allowed.svg'
import profile from '../assets/images/case-study/veeza/system/profile.svg'
import uncertain from '../assets/images/case-study/veeza/system/uncertain.svg'
import visaNeeded from '../assets/images/case-study/veeza/system/visa-needed.svg'

const colors = [
  {
    group: 'Brand',
    swatches: [
      ['Primary', '#224CB5'],
      ['Secondary', '#83C7F1'],
      ['Link', '#005F8D'],
      ['Highlight', '#EDF9FF'],
    ],
  },
  {
    group: 'Neutral',
    swatches: [
      ['Background', '#FFFFFF'],
      ['Border', '#D4D8DD'],
      ['Text 2', '#686F79'],
      ['Text', '#282C30'],
    ],
  },
  {
    group: 'Status',
    swatches: [
      ['Eligible', '#12853E'],
      ['E-visa', '#00817C'],
      ['Visa needed', '#A15C00'],
      ['Not allowed', '#BE3838'],
      ['Uncertain', '#755EAE'],
    ],
  },
]

const type = [
  { name: 'Display', style: 'Bold 32', size: 32, weight: 700 },
  { name: 'Heading', style: 'Bold 24', size: 24, weight: 700 },
  { name: 'Title', style: 'SemiBold 18', size: 18, weight: 600 },
  { name: 'Body', style: 'Regular 16', size: 16, weight: 400 },
  { name: 'Caption', style: 'Medium 14', size: 14, weight: 500 },
]

const badges = [
  { name: 'Eligible', color: '#12853e', icon: eligible },
  { name: 'E-visa', color: '#00817c', icon: evisa },
  { name: 'Visa needed', color: '#a15c00', icon: visaNeeded },
  { name: 'Not allowed', color: '#be3838', icon: notAllowed },
  { name: 'Uncertain', color: '#755eae', icon: uncertain },
]

const tabs = [
  { name: 'Checklist', icon: checklist },
  { name: 'Explore', icon: explore },
  { name: 'Profile', icon: profile },
]

const countries = [
  { name: 'Argentina', flag: argentina },
  { name: 'Armenia', flag: armenia },
  { name: 'Australia', flag: australia },
]

/** Veeza's design system, from its Figma file. The components are pictures of each state, so they
    don't do anything. On Build Change's board, .bc- in index.css, with its own parts in .vs-. Needs
    Montserrat, which Veeza.tsx loads. */
export default function VeezaSystem() {
  return (
    <div className="bc-board vs-board">
      <div className="bc-type">
        <h3>Type</h3>
        <p className="bc-aa">
          Aa <span>Montserrat</span>
        </p>
        {type.map(({ name, style, size, weight }) => (
          <p key={name}>
            <span style={{ fontSize: size, fontWeight: weight }}>{name}</span>
            {style}
          </p>
        ))}
      </div>

      <div className="bc-colors">
        {colors.map(({ group, swatches }) => (
          <div key={group}>
            <h3>{group}</h3>
            <ol>
              {swatches.map(([name, hex]) => (
                <li key={hex}>
                  <i style={{ background: hex }} />
                  {name}
                  <span>{hex}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      <div className="vs-tall">
        <h3>Buttons</h3>
        <div className="vs-buttons">
          {['', 'is-hover', 'is-pressed'].map((state) =>
            ['Primary', 'Secondary', 'Outline'].map((name) => (
              <span key={name + state} className={`vs-button is-${name.toLowerCase()} ${state}`}>
                {name}
              </span>
            )),
          )}
        </div>
      </div>

      <div className="vs-badges">
        <h3>Status badges</h3>
        <div className="vs-row">
          {badges.map(({ name, color, icon }) => (
            <span key={name} className="vs-badge" style={{ color }}>
              <i>
                <img src={icon} alt="" />
              </i>
              {name}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h3>Navigation</h3>
        <div className="vs-nav">
          {tabs.map(({ name, icon }) => (
            <span key={name}>
              <i>
                <img src={icon} alt="" />
              </i>
              {name}
            </span>
          ))}
        </div>
      </div>

      <div className="vs-countries">
        <h3>Country list</h3>
        {countries.map(({ name, flag }) => (
          <p key={name}>
            <i>
              <img src={flag} alt="" />
            </i>
            {name}
            <img src={chevron} alt="" />
          </p>
        ))}
      </div>
    </div>
  )
}
