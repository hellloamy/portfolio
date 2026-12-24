import { useRef, type ReactNode } from 'react'
import Lantern from './Lantern'
import { useBreezeScroll } from './useBreezeScroll'
// Inlined rather than an <img>, so the breeze can reach the leaves
import roofs from '../assets/images/landing/roofs.svg?raw'
import stamp from '../assets/images/landing/stamp-mimi.svg'
import clouds from '../assets/images/landing/clouds.svg'

/** One lasting object: a new one each render would make React replace the leaves mid-breeze */
const ROOFS = { __html: roofs }

/**
 * Home's opening screen, and the breeze that carries it into the projects (the children).
 * The page scrolls normally: the words, lantern and projects move with it, while the town
 * stays put and fades. Sizes and positions live with the .landing rules in index.css.
 */
export default function Landing({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  useBreezeScroll(root)

  return (
    <div ref={root} className="landing-stage">
      {/* Drawn above the projects, but first here so it comes first with the Tab key */}
      <div className="landing landing-front">
        <div data-l="hang" className="landing-hang">
          <Lantern />
        </div>
      </div>

      <div className="landing" aria-hidden="true">
        <div data-l="scene" className="landing-scene">
          <img src={clouds} alt="" className="landing-clouds" />
          <div data-l="roofs" className="landing-roofs" dangerouslySetInnerHTML={ROOFS} />
          <div className="landing-sheet" />
        </div>
      </div>

      <header data-l="opening" className="landing landing-opening">
        <div className="landing-intro">
          <p>
            <b>product designer</b> passionate about using <b>empathy</b> to create <b>intuitive user interfaces</b>
          </p>
          <p>
            currently studying <b>cs&nbsp;+&nbsp;advertising</b> @&nbsp;<b>uiuc</b>
          </p>
        </div>
        <h1 className="landing-name">amy wang</h1>
        <img src={stamp} alt="咪咪" className="landing-stamp" />
      </header>

      <div data-l="projects" className="landing-projects">
        {children}
      </div>

      {/* Leaves on the wind, and the one that has landed, which scrolls with its cover */}
      <div className="landing" aria-hidden="true">
        <svg data-l="air" className="landing-air" />
        <svg data-l="landed" className="landing-landed" />
      </div>
    </div>
  )
}
