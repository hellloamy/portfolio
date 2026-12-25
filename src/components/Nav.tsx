import { useLayoutEffect, useState } from 'react'
import { Link, useLocation, useNavigationType } from 'react-router-dom'
import Roll from './Roll'

/** Whether Home is scrolled to its projects, which are what "work" links to */
function useAtWork(pathname: string) {
  const [atWork, setAtWork] = useState(false)

  useLayoutEffect(() => {
    if (pathname !== '/') return
    const update = () => {
      const projects = document.querySelector('.landing-projects')
      setAtWork(!!projects && projects.getBoundingClientRect().top < window.innerHeight / 2)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [pathname])

  return pathname === '/' ? atWork : pathname.startsWith('/projects/')
}

/** The glass nav bar, in the same place on every page. Styled by .site-nav in index.css. */
export default function Nav() {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()
  const atWork = useAtWork(pathname)

  // A page opened from a link starts at its top, since the bar can be used from anywhere.
  // It's here because the nav comes before the landing, which reads the scroll as it mounts.
  // Guestbook is hidden for now; see the note in src/App.tsx.
  useLayoutEffect(() => {
    if (navigationType !== 'POP' && hash !== '#work') window.scrollTo({ top: 0, behavior: 'instant' })
    // Only when the page itself changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  return (
    <nav aria-label="Main" className="site-nav">
      {/* The current one is bold. data-label holds room for that, so the others don't shift. */}
      <Link
        to="/"
        data-label="home"
        aria-current={pathname === '/' && !atWork ? 'page' : undefined}
        onClick={() => pathname === '/' && window.scrollTo(0, 0)}
      >
        <Roll>home</Roll>
      </Link>
      <Link to="/#work" data-label="work" aria-current={atWork ? 'true' : undefined}>
        <Roll>work</Roll>
      </Link>
      <Link to="/about" data-label="about" aria-current={pathname === '/about' ? 'page' : undefined}>
        <Roll>about</Roll>
      </Link>
      <a href="/amy-wang-resume.pdf" target="_blank" rel="noreferrer" data-label="resume">
        <Roll>resume</Roll>
      </a>
    </nav>
  )
}
