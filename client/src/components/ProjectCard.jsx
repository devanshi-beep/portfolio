import { Link } from 'react-router-dom';
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from './icons/UiIcons';

/**
 * Reusable ProjectCard component.
 * Supports a horizontal spotlight layout for the primary featured project
 * (`featured={true}`) and a compact editorial grid card for subsequent items.
 */
export default function ProjectCard({ project, index, featured = false }) {
  const formattedIndex = String(index + 1).padStart(2, '0');

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      '--pointer-x',
      `${event.clientX - rect.left}px`
    );
    event.currentTarget.style.setProperty(
      '--pointer-y',
      `${event.clientY - rect.top}px`
    );
  };

  return (
    <article
      className={`project-card ${featured ? 'is-featured' : ''}`}
      onMouseMove={handlePointerMove}
    >
      <Link
        to={`/projects/${project.slug}`}
        className="project-media-link"
        aria-label={`View details for ${project.title}`}
      >
        <div className="project-media">
          <img
            src={project.imageUrl}
            alt={project.imageAlt}
            className="project-image"
            width="800"
            height="480"
          />
          <span className="project-index-badge">{formattedIndex}</span>
        </div>
      </Link>

      <div className="project-body">
        {featured && (
          <span className="project-featured-tag">Featured Case Study</span>
        )}

        <h3 className="project-title">
          <Link to={`/projects/${project.slug}`} className="project-title-link">
            {project.title}
          </Link>
        </h3>

        <p className="project-description">{project.shortDescription}</p>

        <ul className="project-tech-list" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <li key={tech} className="project-tech-pill">
              {tech}
            </li>
          ))}
        </ul>

        <div className="project-footer">
          <div className="project-ext-links">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-icon-link"
                aria-label={`${project.title} GitHub repository`}
              >
                <GitHubIcon size={16} />
                <span>Code</span>
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-icon-link"
                aria-label={`${project.title} live demo`}
              >
                <span>Live</span>
                <ArrowUpRightIcon size={15} />
              </a>
            )}
          </div>

          <Link to={`/projects/${project.slug}`} className="project-view-btn">
            <span>View Project</span>
            <ArrowRightIcon size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}
