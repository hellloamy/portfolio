import backIcon from '../assets/images/case-study/build-change/back-round.svg'
import logo from '../assets/images/case-study/build-change/bctap-logo-padded.webp'
import google from '../assets/images/case-study/build-change/google.webp'
import notice from '../assets/images/case-study/build-change/notice.svg'
import spinner from '../assets/images/case-study/build-change/session-spinner.svg'
import terraces from '../assets/images/case-study/build-change/terraces.webp'
import warning from '../assets/images/case-study/build-change/warning.svg'
import BuildChangeScreen, { type Step } from './BuildChangeScreen'

const fields = [
  { name: 'First Name', value: 'Krish' },
  { name: 'Last Name', value: 'Chattergee' },
  { name: 'Email Address', value: 'krish.chattergee@example.org' },
]

type Scene = {
  card: 'login' | 'request' | 'submitted' | 'checking'
  /** Whether Google sign-in didn't open */
  failed: boolean
  /** How many of the fields are filled in */
  filled: number
}

const START: Scene = { card: 'login', failed: false, filled: 0 }

/** Someone without access requests it, and finds their request is still waiting when they go to ask
    again. Then an admin logs in, on the second try. */
const steps: Step<Scene>[] = [
  { to: 'here', set: { card: 'request' }, hold: 700 },
  { to: 'field-0', set: { filled: 1 }, hold: 600 },
  { to: 'field-1', set: { filled: 2 }, hold: 600 },
  { to: 'field-2', set: { filled: 3 }, hold: 1300 },
  { to: 'submit', set: { card: 'login', filled: 0 }, hold: 900 },
  { to: 'here', set: { card: 'submitted' }, hold: 2200 },
  { to: 'back', set: { card: 'login' }, hold: 700 },
  { to: 'google', set: { failed: true }, hold: 2600 },
  { to: 'google', set: { card: 'checking', failed: false }, hold: 2600 },
  { set: START, hold: 1200 },
]

function Login({ failed }: { failed: boolean }) {
  return (
    <div className="bca-card bca-login">
      <img src={logo} alt="" />
      <p className="bca-lead">Log in to access the Build Change dashboard</p>
      <div className="bca-notice">
        <img src={notice} alt="" />
        <p>
          <b>Build Change admins only.</b>
          Access is restricted to authorized Build Change administrators. Unauthorized access attempts are not
          permitted.
        </p>
      </div>
      <div className="bca-failed" data-open={failed || undefined}>
        <div>
          <div className="bca-notice">
            <img src={warning} alt="" />
            <p>
              <b>Google sign-in isn’t responding.</b>
              We couldn’t open Google sign-in. Check your internet connection and try again. If this keeps happening,
              contact your Build Change administrator.
            </p>
          </div>
        </div>
      </div>
      <div className="bca-google" data-at="google">
        <img src={google} alt="" />
        <span>Log in with Google</span>
      </div>
      <p className="bca-small">
        Use your Build Change Google account. Accounts are shared with BCtap, our parent organization. You&apos;ll stay
        logged in on this device for 7 days.
      </p>
      <p className="bca-small">
        Don’t have access? Request access <span data-at="here">here</span>
      </p>
    </div>
  )
}

function Request({ filled }: { filled: number }) {
  return (
    <div className="bca-card bca-request">
      <p className="bca-title">Request Access</p>
      <p className="bca-small">
        If you believe you should have access to Build Change but are unable to log in, submit a request below for
        review by your service provider.
      </p>
      <div className="bca-fields">
        {fields.map(({ name, value }, i) => (
          <div key={name}>
            {name} <b>*</b>
            <div className="bca-field" data-at={`field-${i}`}>
              {i < filled && <span style={{ animationTimingFunction: `steps(${value.length})` }}>{value}</span>}
            </div>
          </div>
        ))}
      </div>
      <span className="bca-submit" data-at="submit">
        Submit Request
      </span>
    </div>
  )
}

/** Build Change's log in, playing by itself: a cursor requests access, sees the request is waiting, then
    logs in with Google, which fails once. From the screens in Figma. Styled by .bca- in index.css. */
export default function BuildChangeAuth() {
  return (
    <BuildChangeScreen
      height={832}
      start={START}
      steps={steps}
      // Every card is in the middle. Only the back button is off to the side.
      isCentered={(_, to) => to !== 'back'}
      label="Animation of logging in to the BCtap dashboard, on a card over green rice terraces. A cursor opens the request access form, fills in a name and email, and submits it. Asking again says a request was already submitted. Then logging in with Google shows an error that sign-in isn't responding, and trying again checks the session."
    >
      {({ card, failed, filled }) => (
        <div className="bca">
          <img src={terraces} alt="" loading="lazy" className="bca-terraces" />
          {card === 'login' && <Login failed={failed} />}
          {card === 'request' && <Request filled={filled} />}
          {card === 'submitted' && (
            <div className="bca-card bca-submitted">
              <p className="bca-title">You’ve already submitted a request</p>
              <p className="bca-small">
                Please wait for your service provider to review it before submitting another request.
              </p>
            </div>
          )}
          {card === 'checking' && (
            <div className="bca-card bca-checking">
              <p className="bca-title">Checking your session...</p>
              <p className="bca-lead">This only takes a minute</p>
              <img src={spinner} alt="" />
            </div>
          )}
          {(card === 'request' || card === 'submitted') && (
            <span className="bca-back" data-at="back">
              <img src={backIcon} alt="" />
            </span>
          )}
        </div>
      )}
    </BuildChangeScreen>
  )
}
