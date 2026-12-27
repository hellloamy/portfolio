import close from '../assets/images/case-study/build-change/close.svg'
import fileFailed from '../assets/images/case-study/build-change/file-failed.svg'
import file from '../assets/images/case-study/build-change/file.svg'
import retry from '../assets/images/case-study/build-change/retry.svg'
import upload from '../assets/images/case-study/build-change/upload.svg'
import uploading from '../assets/images/case-study/build-change/uploading.svg'
import { brick, brickPath, makePhotos, NOW, queues, rebar, rebarConcrete, you } from '../lib/buildChangePhotos'
import BuildChangeQueue from './BuildChangeQueue'
import BuildChangeScreen, { type Step } from './BuildChangeScreen'

const statuses = {
  ready: { text: 'Ready to upload', color: '#0a5e2e', icon: file },
  done: { text: 'Successfully uploaded', color: '#0a5e2e', icon: file },
  uploading: { text: 'Uploading...', color: '#3d80cd', icon: uploading },
  failed: { text: 'Failed to upload', color: '#7a1c1a', icon: fileFailed },
}

/** Each queue begins somewhere else in the feed, so their photos don't line up */
const starts = [13, 0, 5]
const runs = queues.map((queue, i) => ({
  ...queue,
  photos: makePhotos(queue.name, starts[i], NOW, 0, 20),
}))

/** The four uploads, once they're at the front of the queue. They're all from whoever is logged in. */
const uploads = makePhotos('upload', 0, NOW, 0, 4).map((photo, i) => ({
  ...photo,
  ...[brick, rebar, rebarConcrete, brickPath][i],
  person: you,
}))

type Scene = {
  files: (keyof typeof statuses)[]
  /** Whether a file was turned down for its size */
  over: boolean
  /** Whether the uploads have joined the queue */
  queued: boolean
  expanded: boolean
  /** Whether the expanded grid is scrolled to its end */
  down: boolean
}

const START: Scene = { files: [], over: false, queued: false, expanded: false, down: false }

/** One photo goes up by itself, then three more together. Each waits until Upload is clicked. */
const steps: Step<Scene>[] = [
  { to: 'upload', set: { files: ['ready'] }, hold: 700 },
  { to: 'run', set: { files: ['uploading'] }, hold: 1000 },
  { set: { files: ['done'] }, hold: 1000 },
  { to: 'upload', set: { files: ['done', 'ready', 'ready', 'ready'] }, hold: 700 },
  { to: 'run', set: { files: ['done', 'uploading', 'uploading', 'uploading'] }, hold: 900 },
  { set: { files: ['done', 'done', 'uploading', 'failed'] }, hold: 1200 },
  { to: 'upload', set: { over: true }, hold: 1900 },
  { to: 'retry', set: { files: ['done', 'done', 'done', 'uploading'], over: false }, hold: 1000 },
  { set: { files: ['done', 'done', 'done', 'done'] }, hold: 1100 },
  { set: { files: [], queued: true }, hold: 1600 },
  { to: 'expand-0', set: { expanded: true }, hold: 1100 },
  { to: 'photo-0-12', set: { down: true }, hold: 1600, scrolls: true },
  { to: 'back', set: START, hold: 1500 },
]

function UploadPanel({ files, over }: Scene) {
  return (
    <div className="bcp-upload">
      <div className="bcp-drop" data-over={over || undefined}>
        <img src={upload} alt="" data-at="upload" />
        <b>Upload File(s)</b>
        PNG, JPG, and JPEG files, max size 20 MB
      </div>
      {over && <p>Over 20 MB: file_name.png</p>}
      <div className="bcp-files">
        {!files.length && 'No files uploaded'}
        {files.map((status, i) => {
          const { text, color, icon } = statuses[status]
          return (
            <div key={i} className="bc-file">
              <img src={icon} alt="" data-spins={status === 'uploading' || undefined} />
              <p>
                file_name.png
                <span style={{ color }}>{text}</span>
              </p>
              {status === 'failed' && <img src={retry} alt="" data-at="retry" />}
              <img src={close} alt="" />
            </div>
          )
        })}
      </div>
      <div className="bcp-upload-buttons">
        <span className="bc-button bc-download">Cancel</span>
        <span className="bc-button bc-download is-pressed" data-at="run">
          Upload
        </span>
      </div>
    </div>
  )
}

/** The validation runs page, playing by itself: a cursor uploads photos, retries one that failed, sends
    them to the queue and expands it. From the screens in Figma. */
export default function BuildChangeRuns() {
  return (
    <BuildChangeScreen
      title="Validation Runs"
      height={832}
      active={1}
      start={START}
      steps={steps}
      label="Animation of the BCtap validation runs page. A cursor picks a photo and uploads it, then three more. One fails, a file over 20 MB is turned down, and the failed one is retried. The uploaded photos join the queue, which expands into a grid."
    >
      {(scene) => {
        const rows = runs.map((queue, i) => (
          <BuildChangeQueue
            key={queue.name}
            queue={queue}
            index={i}
            photos={i === 0 && scene.queued ? [...uploads, ...queue.photos] : queue.photos}
            expanded={i === 0 && scene.expanded}
            down={scene.down}
          />
        ))
        if (scene.expanded) return <div className="bcp-queues">{rows[0]}</div>
        return (
          <>
            <UploadPanel {...scene} />
            <div className="bcp-runs">
              <div>{rows}</div>
            </div>
          </>
        )
      }}
    </BuildChangeScreen>
  )
}
