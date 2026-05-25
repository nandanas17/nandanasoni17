function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <p>&copy; {year} Nandana Soni</p>

      <nav aria-label="Social links">
        <a href="mailto:hello@example.com">Email</a>
        <a href="https://www.linkedin.com/in/nandana-soni/" target="_blank" rel="noreferrer">
          LinkedIn
        
      
        </a>
      </nav>
    </footer>
  )
}

export default Footer
