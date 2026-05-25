import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import ProjectList from './components/ProjectList.jsx'
import ProjectPage from './components/ProjectPage.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

function App() {
  const [activeView, setActiveView] = useState<'home' | 'project'>('home')

  const showHome = () => setActiveView('home')
  const showProject = () => setActiveView('project')

  return (
    <div className="site-shell">
      <Header onNavigateHome={showHome} />

      <main id="main-content" tabIndex={-1}>
        {activeView === 'home' ? (
          <>
            <Hero onViewWork={showProject} />
            <ProjectList onViewProject={showProject} />
          </>
        ) : (
          <ProjectPage onBack={showHome} />
        )}
      </main>

      <Footer />
    </div>
  )
}

export default App
