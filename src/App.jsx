import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import Facts from './sections/Facts'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Education from './sections/Education'
import { Contact, Footer } from './sections/Contact'
import { usePrefs } from './context/usePrefs'

export default function App() {
  const { t } = usePrefs()
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
        {t.nav.skip}
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Facts />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
