import Header from './components/Header'
import Hero from './components/Hero'

export default function App() {
  return (
    <>
      <a href="#hero-heading" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main>
        <Hero />
      </main>
    </>
  )
}
