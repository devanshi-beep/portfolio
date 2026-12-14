import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from './icons/UiIcons';

/**
 * Interactive 3D ProjectCard with pointer-tracked perspective tilt,
 * lifted preview screenshot depth, and "Explore Project" modal trigger.
 */
export default function ProjectCard({
  project,
  index,
  featured = false,
  onExplore,
}) {
  const formattedIndex = String(index + 1).padStart(2, '0');
  const [canTilt, setCanTilt] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 170, damping: 22 });
  const sy = useSpring(my, { stiffness: 170, damping: 22 });

  const rotateY = useTransform(sx, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [5, -5]);
  const imgX = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const imgY = useTransform(sy, [-0.5, 0.5], [-6, 6]);

  useEffect(() => {
    const checkTilt = () => {
      const fine = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setCanTilt(fine && !reduced && window.innerWidth > 900);
    };
    checkTilt();
    window.addEventListener('resize', checkTilt);
    return () => window.removeEventListener('resize', checkTilt);
  }, []);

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
    if (canTilt) {
      mx.set((event.clientX - rect.left) / rect.width - 0.5);
      my.set((event.clientY - rect.top) / rect.height - 0.5);
    }
  };

  const handlePointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.article
      className={`project-card ${featured ? 'is-featured' : ''}`}
      style={canTilt ? { rotateX, rotateY } : undefined}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      data-cursor-label="View Project"
    >
      <div className="project-media-stage">
        <button
          type="button"
          className="project-media-btn"
          onClick={() => onExplore?.(project)}
          aria-label={`Explore ${project.title}`}
        >
          <motion.div
            className="project-media"
            style={canTilt ? { x: imgX, y: imgY } : undefined}
          >
            <img
              src={project.imageUrl}
              alt={project.imageAlt}
              className="project-image"
              width="800"
              height="480"
            />
            <span className="project-index-badge">{formattedIndex}</span>
          </motion.div>
        </button>
      </div>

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

        {project.engineeringChallenges?.length > 0 && (
          <div className="project-challenge-box">
            <span className="challenge-label">Key Engineering Challenge</span>
            <p className="challenge-text">{project.engineeringChallenges[0]}</p>
          </div>
        )}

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
                <span>GitHub</span>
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
                <span>Live Demo</span>
                <ArrowUpRightIcon size={15} />
              </a>
            )}
          </div>

          <button
            type="button"
            className="project-view-btn"
            onClick={() => onExplore?.(project)}
          >
            <span>Explore Project</span>
            <ArrowRightIcon size={15} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
