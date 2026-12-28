const colors = [
  {
    group: 'Brand',
    swatches: [
      ['Blue', '#001A9D'],
      ['Yellow', '#FDDD3A'],
      ['Pink', '#FFE6E4'],
    ],
  },
  {
    group: 'Neutral',
    swatches: [
      ['Background', '#FFFFFF'],
      ['Quiet text', '#B9C1E8'],
    ],
  },
]

const type = [
  { name: 'Logo', style: 'Young Serif 48', size: 40, serif: true },
  { name: 'Title', style: 'Young Serif 24', size: 24, serif: true },
  { name: 'Label', style: 'Geist Medium 16', size: 16, weight: 500 },
  { name: 'Body', style: 'Geist Regular 14', size: 14, weight: 400 },
]

/** findback's styles, from its Figma file. The buttons are only pictures. On Build Change's board, .bc- in
    index.css, with its own parts in .fs-. Needs Geist and Young Serif, which Findback.tsx loads. */
export default function FindbackSystem() {
  return (
    <div className="bc-board fs-board">
      <div className="bc-type">
        <h3>Type</h3>
        <p className="bc-aa">
          Aa <span>Young Serif, Geist</span>
        </p>
        {type.map(({ name, style, size, weight, serif }) => (
          <p key={name}>
            <span className={serif ? 'fs-serif' : undefined} style={{ fontSize: size, fontWeight: weight }}>
              {name}
            </span>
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

      <div>
        <h3>Buttons and tags</h3>
        <div className="fs-row">
          <span className="fs-button">get started</span>
          <span className="fs-button is-yellow">accept</span>
          <span className="fs-tag">water bottles</span>
        </div>
      </div>
    </div>
  )
}
