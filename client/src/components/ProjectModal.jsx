import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Button from './Button';
import { ArrowUpRightIcon, CloseIcon, GitHubIcon } from './icons/UiIcons';

/**
 * Animated modal overlay rendered via React Portal into document.body
 * so it sits cleanly above the sticky navbar and all page stacking contexts.
 */
export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal-backdrop"
          onClick={onClose}
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <motion.div
            className="project-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="project-modal-topbar">
              <span className="section-eyebrow" style={{ marginBottom: 0 }}>
                Project Breakdown
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                className="icon-btn"
                onClick={onClose}
                aria-label="Close project details"
              >
                <CloseIcon size={20} />
              </button>
            </div>

            <div className="project-modal-scroll">
              <div className="project-modal-media">
                <img
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  width="800"
                  height="480"
                />
              </div>

              <h2 id="project-modal-title" className="project-modal-title">
                {project.title}
              </h2>
              <p className="project-modal-desc">{project.fullDescription}</p>

              <div className="project-modal-actions">
                {project.liveUrl && (
                  <Button
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRightIcon size={16} />
                  </Button>
                )}

                {project.githubUrl && (
                  <Button
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                  >
                    <GitHubIcon size={16} />
                    <span>GitHub Repo</span>
                  </Button>
                )}

                <Link
                  to={`/projects/${project.slug}`}
                  className="project-modal-route-link"
                  onClick={onClose}
                >
                  Open Standalone Page &rarr;
                </Link>
              </div>

              <div className="project-modal-columns">
                {project.engineeringChallenges?.length > 0 && (
                  <div className="modal-info-block">
                    <h3 className="detail-subheading">Engineering Challenges</h3>
                    <ul className="entry-bullets">
                      {project.engineeringChallenges.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.highlights?.length > 0 && (
                  <div className="modal-info-block">
                    <h3 className="detail-subheading">Important Features</h3>
                    <ul className="entry-bullets">
                      {project.highlights.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="modal-tech-block">
                <h3 className="detail-subheading">Technology Stack</h3>
                <ul className="project-tech-list" style={{ marginBottom: 0 }}>
                  {project.technologies.map((tech) => (
                    <li key={tech} className="project-tech-pill">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
