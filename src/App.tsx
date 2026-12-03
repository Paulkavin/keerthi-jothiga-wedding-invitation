import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import EnvelopeOpening from './components/EnvelopeOpening'
import Hero from './components/Hero'
import { Invitation, Story, Breakfast, Closing } from './components/Invitation'
import Events from './components/EventCard'
import Countdown from './components/Countdown'
import Venues from './components/Venue'
import Footer from './components/Footer'

export default function App() {
  const [intro, setIntro] = useState(true)
  useEffect(() => {
    document.body.classList.toggle('lock', intro)
    if (!intro) window.scrollTo(0, 0)
  }, [intro])
  return (
    <>
      <AnimatePresence>{intro && <EnvelopeOpening key="env" onFinish={() => setIntro(false)} />}</AnimatePresence>
      <main>
        <Hero /><Invitation /><Story /><Events /><Breakfast /><Countdown /><Venues /><Closing />
      </main>
      <Footer />
    </>
  )
}
