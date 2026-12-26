import logo from '../assets/images/landing/country-financial.webp'

/** The landing's second line. Hovering "country financial" pops its logo up above it. */
export default function Interning() {
  return (
    <p className="landing-line">
      incoming spring ui/ux&nbsp;intern{' '}
      <span className="landing-chip landing-work">
        @&nbsp;country&nbsp;financial
        <img src={logo} alt="" width={578} height={159} className="landing-logo" />
      </span>
    </p>
  )
}
