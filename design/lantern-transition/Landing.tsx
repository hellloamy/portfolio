import { useRef, type ReactNode } from 'react'
import Lantern from './Lantern'
import { useLanternScroll } from './useLanternScroll'
import roofs from '../assets/images/landing/roofs.svg'
import roofsLit from '../assets/images/landing/roofs-lit.svg'
import stamp from '../assets/images/landing/stamp-mimi.svg'
import clouds from '../assets/images/landing/clouds.svg'

function Words({ copy = false }: { copy?: boolean }) {
  const Name = copy ? 'p' : 'h1'
  return (
    <div data-l="words" className="landing-words">
      <div className="landing-intro">
        <p>
          <b>product designer</b> passionate about using <b>empathy</b> to create <b>intuitive user interfaces</b>
        </p>
        <p>
          currently studying <b>cs&nbsp;+&nbsp;advertising</b> @&nbsp;<b>uiuc</b>
        </p>
      </div>
      <Name className="landing-name">amy wang</Name>
      <img src={stamp} alt={copy ? '' : '咪咪'} className="landing-stamp" />
    </div>
  )
}

/**
 * Home's opening screen, and the night that carries it into the projects (the children).
 * The stage stays pinned while useLanternScroll plays the transition, then scrolls on as
 * an ordinary page. Sizes and positions live with the .landing rules in index.css.
 * Layers run back to front: town, projects, light and dark, whatever stays bright, lantern.
 */
export default function Landing({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  useLanternScroll(root)

  return (
    <div ref={root}>
      <div className="landing-stage">
        {/* On top of everything, but first here so it comes first with the Tab key */}
        <div className="landing">
          <div className="landing-bright landing-front">
            <div data-l="hang" className="landing-hang">
              <Lantern />
            </div>
          </div>
        </div>

        <header className="landing landing-town">
          <div data-l="scene" aria-hidden="true" className="landing-scene">
            <img src={clouds} alt="" className="landing-clouds" />
            <img data-l="roofs" src={roofs} alt="" className="landing-roofs" />
            <div className="landing-sheet" />
          </div>
          <Words />
        </header>

        <div data-l="projects" className="landing-projects">
          {children}
        </div>

        <div className="landing">
          <div data-l="warm" className="landing-warm" />
          <div data-l="dim" className="landing-dim" />
          <div data-l="dim" className="landing-dim" />
          <div data-l="dim" className="landing-dim" />
          <div data-l="lit" aria-hidden="true" className="landing-bright">
            <img data-l="roofs" src={roofsLit} alt="" className="landing-roofs" />
          </div>
          <div data-l="night-words" aria-hidden="true" className="landing-bright text-white">
            <Words copy />
          </div>
        </div>
      </div>
      <div data-l="pin" className="landing-pin" />
    </div>
  )
}
