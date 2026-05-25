function Header({ onNavigateHome }) {
  const scrollToSection = (sectionId) => {
    onNavigateHome()

    window.requestAnimationFrame(() => {
      const section = document.getElementById(sectionId)
      section?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  return (
    <header className="site-header">
      <a
        className="skip-link"
        href="#main-content"
        aria-label="Skip directly to main content"
      >
        Skip to content
      </a>

      <nav className="nav" aria-label="Primary navigation">
        <button
          className="brand"
          type="button"
          onClick={onNavigateHome}
          aria-label="Go to home view"
        >
          Nandana Soni
        </button>

        <div className="nav-links">
          <button type="button" onClick={() => scrollToSection('projects')}>
            Projects
          </button>
          <button type="button" onClick={() => scrollToSection('about')}>
            About
          </button>
          <a href="mailto:hello@example.com">Contact</a>
        </div>
      </nav>
    </header>
  )
}

export default Header
