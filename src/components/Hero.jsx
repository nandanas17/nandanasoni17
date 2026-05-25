function Hero({ onViewWork }) {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Portfolio / Design Systems / Product Craft</p>
        <h1 id="hero-title">Making the impossible feel possible</h1>
        <p className="hero-lede">
          I shape thoughtful digital experiences with clear strategy, polished
          interaction, and an eye for the tiny details that make work feel
          effortless.
        </p>
      </div>

      <button className="cta-button" type="button" onClick={onViewWork}>
        View selected work
      </button>
    </section>
  )
}

export default Hero
