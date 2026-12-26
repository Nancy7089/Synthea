import CtaBand from './components/CtaBand'
import Header from './components/Header'
import Hero from './components/Hero'
import SampleReport from './components/SampleReport'
import StickyStory from './components/StickyStory'

export default function App() {
  return (
    <>
      <a href="#hero-heading" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main>
        <Hero />
        <StickyStory />
        <SampleReport />
        <CtaBand />
      </main>
    </>
  )
}
