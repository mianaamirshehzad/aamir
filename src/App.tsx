import { useTheme } from './hooks/useTheme'
import { Navbar } from './components/Navbar'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Services } from './sections/Services'
import { PrototypeToProduction } from './sections/PrototypeToProduction'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'
import { Articles } from './sections/Articles'
import { Contact } from './sections/Contact'
import { Footer } from './components/Footer'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen bg-page-bg text-page-text selection:bg-page-text selection:text-page-bg transition-colors duration-200">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="w-full">
        <Hero />
        <About />
        <Services />
        <PrototypeToProduction />
        <Projects />
        <Skills />
        <Articles />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
