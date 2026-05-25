function ProjectCard({ project, onViewProject }) {
  return (
    <article className="project-card">
      <div
        className="project-image"
        aria-label={`${project.title} visual placeholder`}
        role="img"
      >
        <span>{project.index}</span>
      </div>

      <div className="project-card-body">
        <p className="project-tags">{project.tags}</p>
        <h3>{project.title}</h3>
        <button
          className="text-link"
          type="button"
          onClick={onViewProject}
          aria-label={`View project case study for ${project.title}`}
        >
          View Project
        </button>
      </div>
    </article>
  )
}

export default ProjectCard
