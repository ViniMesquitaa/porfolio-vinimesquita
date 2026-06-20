import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { setLenisInstance } from './lib/lenis-instance'

gsap.registerPlugin(ScrollTrigger)
import { ThemeProvider } from './context/ThemeContext'
import NoiseBg from './components/NoiseBg'
import IntroOverlay from './components/IntroOverlay'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Technology from './components/Technology'
import Process from './components/Process'
import Contact from './components/Contact'

function AppInner({ playing }: { playing: boolean }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    setLenisInstance(lenis)
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(raf); lenis.destroy() }
  }, [])

  return (
    <div style={{ minHeight: '100svh', position: 'relative' }}>
      <div className="relative z-10">
        <Navigation />
        <Hero playing={playing} />
        <Projects />
        <Technology />
        <Process />
        <Contact />
      </div>
    </div>
  )
}

export default function App() {
  const [introComplete, setIntroComplete] = useState(false)

  return (
    <ThemeProvider>
      <NoiseBg />
      {!introComplete && <IntroOverlay onComplete={() => setIntroComplete(true)} />}
      <AppInner playing={introComplete} />
    </ThemeProvider>
  )
}
