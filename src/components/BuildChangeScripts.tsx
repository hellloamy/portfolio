import { Fragment, useState } from 'react'
import add from '../assets/images/case-study/build-change/add.svg'
import close from '../assets/images/case-study/build-change/close-bold.svg'
import collapse from '../assets/images/case-study/build-change/collapse.svg'
import folder from '../assets/images/case-study/build-change/folder.svg'
import folderDialog from '../assets/images/case-study/build-change/folder-dialog.svg'
import folderFailed from '../assets/images/case-study/build-change/folder-failed.svg'
import folderLarge from '../assets/images/case-study/build-change/folder-large.svg'
import brickIcon from '../assets/images/case-study/build-change/heading-brick.svg'
import rebarIcon from '../assets/images/case-study/build-change/heading-rebar.svg'
import more from '../assets/images/case-study/build-change/more.svg'
import retry from '../assets/images/case-study/build-change/retry-bold.svg'
import active from '../assets/images/case-study/build-change/status-active.svg'
import inactive from '../assets/images/case-study/build-change/status-inactive.svg'
import trash from '../assets/images/case-study/build-change/trash-small.svg'
import uploadIcon from '../assets/images/case-study/build-change/upload-large.svg'
import uploading from '../assets/images/case-study/build-change/uploading.svg'
import BuildChangeScreen, { type Step } from './BuildChangeScreen'

/** Each script is its owner, and when it was last edited */
const categories = [
  {
    name: 'Brick Wall',
    icon: brickIcon,
    script: 'separating_bricks',
    scripts: [
      ['Krish C.', 'Nov 30, 2026'],
      ['Riya A.', 'Nov 24, 2026'],
      ['Joe N.', 'Dec 2, 2026'],
      ['Zoya L.', 'Nov 18, 2026'],
      ['Aayaan S.', 'Dec 4, 2026'],
      ['Patrick O.', 'Nov 27, 2026'],
      ['Nehal V.', 'Oct 29, 2026'],
      ['David S.', 'Nov 9, 2026'],
    ],
  },
  {
    name: 'Rebar',
    icon: rebarIcon,
    script: 'separating_rebar',
    scripts: [
      ['Nehal V.', 'Nov 30, 2026'],
      ['Riya A.', 'Nov 21, 2026'],
      ['Krish C.', 'Dec 2, 2026'],
      ['David S.', 'Dec 3, 2026'],
      ['Aayaan S.', 'Dec 1, 2026'],
      ['Zoya L.', 'Dec 7, 2026'],
    ],
  },
]

const statuses = {
  done: { text: 'Successfully uploaded', color: '#0a5e2e', icon: folderLarge },
  uploading: { text: 'Uploading...', color: '#3d80cd', icon: uploading },
  failed: { text: 'Failed to upload', color: '#7a1c1a', icon: folderFailed },
}
type Status = keyof typeof statuses

/** The Rebar script that gets uploaded */
const UPLOADED = 5

/** What's in the panel's script box. At most 40 characters wide and 18 lines, so it fits. */
const code = `import cv2
from pathlib import Path

# Sort rebar masks by direction
for path in Path("masks").glob("*.png"):
    mask = cv2.imread(str(path), 0)
    x, y, w, h = cv2.boundingRect(mask)

    if h > w:
        kind = "vertical"
    else:
        kind = "horizontal"

    folder = Path(kind)
    folder.mkdir(exist_ok=True)
    path.rename(folder / path.name)`

/** What's asked before something happens to a script, and which Rebar script it's about */
const dialogs = {
  activate: {
    question: 'Set this folder as active?',
    note: 'It will replace the active folder for Rebar.',
    confirm: 'Set as active',
    script: 0,
  },
  delete: {
    question: 'Delete this folder?',
    note: 'You won’t be able to get it back.',
    confirm: 'Yes, delete',
    script: 4,
  },
}

type Scene = {
  /** Which of Rebar's scripts are in its table. Brick Wall always has all of its own. */
  rebar: number[]
  rebarActive: boolean
  /** Whether Brick Wall shows its last two scripts */
  expanded: boolean
  /** Whether the page is scrolled to its end */
  down: boolean
  panel: boolean
  /** The folder in the panel. Each script has one, so only one can be attached at a time. */
  file: Status | null
  typed: boolean
  /** The Rebar script being edited */
  editing: number | null
  dialog: keyof typeof dialogs | null
}

const START: Scene = {
  rebar: [0, 1, 2, 3, 4],
  rebarActive: false,
  expanded: false,
  down: false,
  panel: false,
  file: null,
  typed: false,
  editing: null,
  dialog: null,
}
const FULL: Scene = { ...START, rebar: [0, 1, 2, 3, 4, UPLOADED] }

/** Rebar's one free row gets a script, then Brick Wall is expanded, and in Rebar a script is edited,
    another deleted, and another set as active */
const steps: Step<Scene>[] = [
  { to: 'add-1', set: { panel: true }, hold: 700 },
  { to: 'upload', set: { file: 'uploading' }, hold: 900 },
  { set: { file: 'failed' }, hold: 1100 },
  { to: 'retry', set: { file: 'uploading' }, hold: 900 },
  { set: { file: 'done' }, hold: 600 },
  { to: 'script', set: { typed: true }, hold: 2800 },
  { to: 'save', set: { panel: false, file: null, typed: false, rebar: FULL.rebar }, hold: 1700 },
  { to: 'expand-0', set: { expanded: true }, hold: 900 },
  { to: 'rest', set: { down: true }, hold: 1300, scrolls: true },
  { set: { down: false }, hold: 900 },
  { to: 'expand-0', set: { expanded: false }, hold: 700 },
  { to: 'name-1-2', set: { panel: true, editing: 2, file: 'done', typed: true }, hold: 2000 },
  { to: 'cancel', set: { panel: false, editing: null, file: null, typed: false }, hold: 700 },
  { to: 'more-1-4', set: { dialog: 'delete' }, hold: 1100 },
  { to: 'confirm', set: { dialog: null, rebar: [0, 1, 2, 3, UPLOADED] }, hold: 900 },
  { to: 'status-1-0', set: { dialog: 'activate' }, hold: 1100 },
  { to: 'confirm', set: { dialog: null, rebarActive: true }, hold: 2000 },
  { to: 'rest', set: START, hold: 1000, scrolls: true },
]

function Category({ index, scene }: { index: number; scene: Scene }) {
  const { name, icon, script, scripts } = categories[index]
  const isActive = index === 0 || scene.rebarActive
  const expanded = index === 0 && scene.expanded
  const shown = index === 0 ? scripts.map((_, i) => i) : scene.rebar

  return (
    <div>
      <div className="bcs-head">
        <img src={icon} alt="" />
        <p>{name}</p>
        <span className="bc-tag" style={{ color: isActive ? '#0a5e2e' : '#d9870c' }}>
          <span>{isActive ? 'Active' : 'Inactive'}</span>
        </span>
        <img src={add} alt="" data-at={`add-${index}`} />
        <img src={collapse} alt="" className="bcs-expand" data-open={expanded || undefined} data-at={`expand-${index}`} />
      </div>
      <div className="bcs-table" data-expanded={expanded || undefined}>
        <div className="bcs-row">
          <span>Status</span>
          <span>Name</span>
          <span>Owner</span>
          <span>Last edited</span>
        </div>
        {/* Brick Wall's last two are out of sight until it's expanded */}
        {scripts.map((_, row) => {
          const i = shown[row]
          return (
            <div key={row} className="bcs-row" data-editing={(index === 1 && scene.editing === i) || undefined}>
              {i !== undefined && (
                <Fragment key={i}>
                  <img src={isActive && i === 0 ? active : inactive} alt="" data-at={`status-${index}-${i}`} />
                  <span>
                    <img src={folder} alt="" />
                    <span data-at={`name-${index}-${i}`}>{`${script}_${i + 1}`}</span>
                  </span>
                  <span>{scripts[i][0]}</span>
                  <span>{scripts[i][1]}</span>
                  <img src={more} alt="" data-at={`more-${index}-${i}`} />
                </Fragment>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

/** Where a script's one folder is uploaded, with its code */
function Panel({ scene }: { scene: Scene }) {
  const file = scene.file && statuses[scene.file]

  return (
    <div className="bcs-panel" data-open={scene.panel || undefined}>
      <div className="bcs-drop" data-full={!!file || undefined} data-at="upload">
        <img src={uploadIcon} alt="" />
        <p>Upload Folder</p>
        <span>Max size 20 MB</span>
      </div>
      {file && (
        <div className="bc-file">
          <img src={file.icon} alt="" data-spins={scene.file === 'uploading' || undefined} />
          <p>
            separating_rebar_{(scene.editing ?? UPLOADED) + 1}
            <span style={{ color: file.color }}>{file.text}</span>
          </p>
          {scene.file === 'failed' && <img src={retry} alt="" data-at="retry" />}
          <img src={close} alt="" />
        </div>
      )}
      <div className="bcs-script" data-at="script">
        {scene.typed ? (
          <span data-typing={scene.editing === null || undefined}>{code}</span>
        ) : (
          'Enter script here...'
        )}
      </div>
      <div className="bcs-buttons">
        <span className="bc-button" data-at="cancel">
          Cancel
        </span>
        <span className="bc-button is-pressed" data-at="save">
          Upload
        </span>
      </div>
    </div>
  )
}

function Dialog({ kind }: { kind: keyof typeof dialogs }) {
  const { question, note, confirm, script } = dialogs[kind]
  const [owner, edited] = categories[1].scripts[script]

  return (
    <div className="bcp-overlay bcs-overlay">
      <div className="bcs-dialog">
        <p>{question}</p>
        <span>{note}</span>
        <div className="bcs-folder">
          <img src={folderDialog} alt="" />
          <div>
            <p>
              {categories[1].script}_{script + 1}
            </p>
            <span>
              {owner} · Edited {edited}
            </span>
          </div>
        </div>
        <div>
          <span className="bc-button">Cancel</span>
          <span className="bc-button is-pressed" data-kind={kind} data-at="confirm">
            {kind === 'delete' && <img src={trash} alt="" />}
            {confirm}
          </span>
        </div>
      </div>
    </div>
  )
}

/** Build Change's postprocessing scripts, playing by themselves. From the screens in Figma, at their
    sizes, but with 24px between the categories and under them. Styled by .bcs- in index.css. */
export default function BuildChangeScripts() {
  // Reduced motion stays on the start, so it gets the screen with scripts in it
  const [reduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

  return (
    <BuildChangeScreen
      title="Postprocessing Scripts"
      height={848}
      active={2}
      label="Animation of the BCtap postprocessing scripts page. Brick wall and rebar photos each have a table of scripts. A cursor uploads one folder into rebar's last free row, retries it when it fails, and adds its Python script. It then expands a table, opens a script to edit, deletes one, and sets another as active."
      start={reduced ? FULL : START}
      steps={steps}
      isCentered={({ dialog }) => !!dialog}
    >
      {(scene) => (
        <>
          <div className="bcs">
            <div className="bcs-categories" data-narrow={scene.panel || undefined} data-down={scene.down || undefined}>
              {categories.map(({ name }, i) => (
                <Category key={name} index={i} scene={scene} />
              ))}
            </div>
            <Panel scene={scene} />
            <i data-at="rest" />
          </div>
          {scene.dialog && <Dialog kind={scene.dialog} />}
        </>
      )}
    </BuildChangeScreen>
  )
}
