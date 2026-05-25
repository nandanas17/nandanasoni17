import ProjectCard from './ProjectCard.jsx'

const projects = [
  {
    index: '01',
    title: 'Signal Studio',
    tags: 'Brand System / Interface Design',
  },
  {
    index: '02',
    title: 'Aperture Ledger',
    tags: 'Product Strategy / Dashboard UX',
  },
  {
    index: '03',
    title: 'Quiet Commerce',
    tags: 'E-commerce / Art Direction',
  },
]

function ProjectList({ onViewProject }) {
  return (
    <>
      <section className="section about-section" id="about" aria-labelledby="about-title">
        <p className="eyebrow">About</p>
        <h2 id="about-title">Minimal interfaces with a strong point of view.</h2>
        <p>
          My work balances clarity and atmosphere: fast paths for users, precise
          systems for teams, and visual language that feels premium without
          becoming loud.
        </p>
      </section>

      <section className="section projects-section" id="projects" aria-labelledby="projects-title">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2 id="projects-title">Three premium design explorations</h2>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              onViewProject={onViewProject}
            />
          ))}
        </div>
      </section>
    </>
  )
}

export default ProjectList
