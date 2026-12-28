import { useLayoutEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Cursor from './components/Cursor'
import Home from './pages/Home'
import About from './pages/About'
import BuildChange from './pages/BuildChange'
import XRedesign from './pages/XRedesign'
import Veeza from './pages/Veeza'
import Findback from './pages/Findback'
import VoiceMemos from './pages/VoiceMemos'
// Guestbook is hidden for now (its Supabase project is paused). The code is kept in
// src/pages/Guestbook.tsx and src/lib/guestbook.ts. To bring it back, restore this
// import, the /guestbook route below and the Guestbook item in src/components/Nav.tsx.
// Its pencil and eraser cursors will also need exempting from the site cursor in index.css.
// import Guestbook from './pages/Guestbook'

/** Plays the load-in in index.css each time a page is opened, but not for links within one */
function Arrival() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    const root = document.documentElement
    root.classList.add('is-arriving')
    const timer = setTimeout(() => root.classList.remove('is-arriving'), 2000)
    return () => {
      clearTimeout(timer)
      root.classList.remove('is-arriving')
    }
  }, [pathname])
  return null
}

function App() {
  return (
    <BrowserRouter>
      <Cursor />
      <Arrival />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {/* <Route path="/guestbook" element={<Guestbook />} /> */}
        <Route path="/projects/build-change" element={<BuildChange />} />
        <Route path="/projects/x-redesign" element={<XRedesign />} />
        <Route path="/projects/veeza" element={<Veeza />} />
        <Route path="/projects/findback" element={<Findback />} />
        <Route path="/projects/voice-memos" element={<VoiceMemos />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
