import dashboard from '../assets/images/case-study/build-change/process-dashboard.webp'
import sort from '../assets/images/case-study/build-change/process-sort.webp'

/** The early dashboard, on a loop: a cursor clicks Date, the calendar slides in, and Save turns
    dark green and closes it.
    Made from two flat screens whose photos line up. Styled by .bc-screen in index.css. */
export default function BuildChangeDashboard() {
  return (
    <div
      className="bc-screen"
      role="img"
      aria-label="Early dashboard with rows of photos for in queue, processing and done. Clicking a row's Date button opens a calendar in a panel on the right."
    >
      <img src={dashboard} alt="" width={1720} height={1384} loading="lazy" />
      <img src={sort} alt="" className="bc-screen-rows" loading="lazy" />
      <div className="bc-screen-calendar">
        <img src={sort} alt="" loading="lazy" />
        {/* Save, pressed: drawn over the one in the screen, at its size in Figma */}
        <svg viewBox="0 0 1440 1159" aria-hidden="true">
          <rect x="1185" y="373" width="64" height="35.5" rx="10" fill="#022b25" />
          <text x="1217" y="396.3" fill="#fff" fontSize="16" textAnchor="middle">
            Save
          </text>
        </svg>
      </div>
      <div className="bc-screen-cursor">
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M3 2l5 15 2.6-6.4L17 8z" fill="#022b25" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}
