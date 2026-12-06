import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import XRedesign from './pages/XRedesign'
import VoiceMemos from './pages/VoiceMemos'
// Guestbook is hidden for now (its Supabase project is paused). The code is kept in
// src/pages/Guestbook.tsx and src/lib/guestbook.ts. To bring it back, restore this
// import, the /guestbook route below and the Guestbook item in src/components/Nav.tsx.
// import Guestbook from './pages/Guestbook'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {/* <Route path="/guestbook" element={<Guestbook />} /> */}
        <Route path="/projects/x-redesign" element={<XRedesign />} />
        <Route path="/projects/voice-memos" element={<VoiceMemos />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
