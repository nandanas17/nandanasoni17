function ProjectPage({ onBack }) {
  return (
    <article className="project-page" aria-labelledby="case-study-title">
      <button className="back-button" type="button" onClick={onBack}>
        Back to home
      </button>

      <header className="case-study-header">
        <p className="eyebrow">Case study template</p>
        <h1 id="case-study-title">Signal Studio</h1>
        <p>
          A refined template for expanding a project into a full narrative with
          imagery, decision-making, and measurable outcomes.
        </p>
      </header>

      <section className="gallery-grid" aria-label="Project image gallery">
        <div className="gallery-panel large-panel" role="img" aria-label="Large project image placeholder">
          01
        </div>
        <div className="gallery-panel" role="img" aria-label="Secondary project image placeholder">
          02
        </div>
        <div className="gallery-panel" role="img" aria-label="Tertiary project image placeholder">
          03
        </div>
      </section>

      <section className="case-study-grid" aria-label="Project details">
        <div>
          <p className="eyebrow">Overview</p>
          <p>
            A polished identity and product surface designed for a premium
            digital studio entering a more mature market.
          </p>
        </div>

        <div>
          <p className="eyebrow">Role</p>
          <p>Creative direction, visual design, interaction design, prototyping.</p>
        </div>

        <div>
          <p className="eyebrow">Problem</p>
          <p>
            The original experience lacked hierarchy and made the offer feel
            generic, even though the underlying work was distinctive.
          </p>
        </div>

        <div>
          <p className="eyebrow">Solution</p>
          <p>
            A quieter, more editorial system with stronger rhythm, deliberate
            contrast, and reusable page structures for future case studies.
          </p>
        </div>
      </section>
    </article>
  )
}

export default ProjectPage
