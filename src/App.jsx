import Navbar from './components/Navbar.jsx'
import AboutMe from './components/AboutMe.jsx'
import Software from './components/Software.jsx'
import Skills from './components/Skills.jsx'
import ProjectShowcase from './components/ProjectShowcase.jsx'
import Mechanics from './components/Mechanics.jsx'
import SystemFlow from './components/SystemFlow.jsx'
import TechnicalBreakdown from './components/TechnicalBreakdown.jsx'
import Challenges from './components/Challenges.jsx'
import LevelShowcase from './components/LevelShowcase.jsx'
import TestingDebugging from './components/TestingDebugging.jsx'
import Learnings from './components/Learnings.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <AboutMe />
        <Software />
        <Skills />
        <ProjectShowcase />
        <Mechanics />
        <SystemFlow />
        <TechnicalBreakdown />
        <Challenges />
        <LevelShowcase />
        <TestingDebugging />
        <Learnings />
      </main>
      <Footer />
    </>
  )
}

export default App
