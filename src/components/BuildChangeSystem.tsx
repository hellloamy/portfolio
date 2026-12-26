import close from '../assets/images/case-study/build-change/close.svg'
import expand from '../assets/images/case-study/build-change/expand.svg'
import expandPressed from '../assets/images/case-study/build-change/expand-pressed.svg'
import file from '../assets/images/case-study/build-change/file.svg'
import fileFailed from '../assets/images/case-study/build-change/file-failed.svg'
import multiselect from '../assets/images/case-study/build-change/multiselect.svg'
import multiselectPressed from '../assets/images/case-study/build-change/multiselect-pressed.svg'
import retry from '../assets/images/case-study/build-change/retry.svg'
import uploading from '../assets/images/case-study/build-change/uploading.svg'

const colors = [
  {
    group: 'Brand',
    swatches: [
      ['Dark Green', '#022B25'],
      ['Dark Green 2', '#2D5851'],
      ['Muted Green', '#7BA190'],
      ['Outline', '#D3DFDE'],
    ],
  },
  {
    group: 'Neutral',
    swatches: [
      ['White', '#FFFFFF'],
      ['Background', '#F3F5F9'],
      ['Background 2', '#FAFCFF'],
      ['Gray', '#9F9F9F'],
    ],
  },
  {
    group: 'Status',
    swatches: [
      ['In Queue', '#D9870C'],
      ['Processing', '#3D80CD'],
      ['Done', '#0A5E2E'],
      ['Failed', '#7A1C1A'],
    ],
  },
]

// Named for how the final screens use them, which isn't always the style's name in Figma
const type = [
  { name: 'Heading 1', style: 'Medium 24', size: 24, weight: 500 },
  { name: 'Heading 2', style: 'Medium 20', size: 20, weight: 500 },
  { name: 'Subheading', style: 'Medium 16', size: 16, weight: 500 },
  { name: 'Button', style: 'Medium 12', size: 12, weight: 500 },
]

const tags = [
  { name: 'In queue', color: '#d9870c' },
  { name: 'Processing', color: '#3d80cd' },
  { name: 'Done', color: '#0a5e2e' },
]

const files = [
  { status: 'Successfully uploaded', color: '#0a5e2e', icon: file },
  { status: 'Uploading...', color: '#3d80cd', icon: uploading },
  { status: 'Failed to upload', color: '#7a1c1a', icon: fileFailed, canRetry: true },
]

/** Build Change's design system, from its Figma file. The buttons are pictures of each state, so
    they don't do anything. Styled by .bc- in index.css. */
export default function BuildChangeSystem() {
  return (
    <>
      {/* The product's typeface, which only this needs */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500&display=swap"
      />

      <div className="bc-board">
        <div className="bc-type">
          <h3>Type</h3>
          <p className="bc-aa">
            Aa <span>Noto Sans</span>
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

        <div>
          <h3>Status tags</h3>
          <div className="bc-row">
            {tags.map(({ name, color }) => (
              <span key={name} className="bc-tag" style={{ color }}>
                <span>{name}</span>
                10
              </span>
            ))}
          </div>
        </div>

        <div className="bc-files">
          <h3>File upload</h3>
          {files.map(({ status, color, icon, canRetry }) => (
            <div key={status} className="bc-file">
              <img src={icon} alt="" />
              <p>
                file_name.png
                <span style={{ color }}>{status}</span>
              </p>
              {canRetry && <img src={retry} alt="Retry" />}
              <img src={close} alt="Remove" />
            </div>
          ))}
        </div>

        <div>
          <h3>Buttons</h3>
          <div className="bc-row">
            <span className="bc-button">
              Multiselect <img src={multiselect} alt="" />
            </span>
            <span className="bc-button is-hover">
              Multiselect <img src={multiselect} alt="" />
            </span>
            <span className="bc-button is-pressed">
              Multiselect <img src={multiselectPressed} alt="" />
            </span>
          </div>
          <div className="bc-row">
            <span className="bc-button bc-download is-pressed">Download</span>
            <span className="bc-button bc-download is-hover">Download</span>
            <span className="bc-button bc-download is-muted">Download</span>
            <img src={expand} alt="Expand" />
            <img src={expandPressed} alt="Expand, pressed" />
          </div>
        </div>
      </div>
    </>
  )
}
