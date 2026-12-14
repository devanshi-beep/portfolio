import { useLayoutEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';
import Button from '../components/Button';
import { ArrowUpRightIcon, GitHubIcon } from '../components/icons/UiIcons';

/**
 * ProjectDetailPage
 * Dedicated route (/projects/:slug) displaying full project architecture notes,
 * key technical highlights, tech stack, and external repository/demo links.
 */
export default function ProjectDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = portfolioData.projects.find((item) => item.slug === slug);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
  }, [slug]);

  const handleBackToProjects = (event) => {
    event.preventDefault();
    navigate('/', { state: { scrollTo: 'projects' } });
  };

  if (!project) {
    return (
      <main id="main-content" className="main-content">
        <section className="foundation-preview">
          <div className="container">
            <div className="foundation-card">
              <span className="section-eyebrow">404 / Project Not Found</span>
              <h1>Project not found</h1>
              <p>The requested project could not be located in portfolioData.js.</p>
              <Link to="/" className="project-view-btn">
                &larr; Back to Portfolio
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main id="main-content" className="main-content">
      <article className="project-detail-section">
        <div className="container">
          <a
            href="/#projects"
            className="back-link"
            onClick={handleBackToProjects}
          >
            &larr; Back to Featured Projects
          </a>

          <header className="project-detail-header">
            <span className="section-eyebrow">Project Breakdown</span>
            <h1 className="project-detail-title">{project.title}</h1>
            <p className="project-detail-lead">{project.shortDescription}</p>

            <div className="project-detail-actions">
              {project.githubUrl && (
                <Button
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                >
                  <GitHubIcon size={17} />
                  <span>View Source on GitHub</span>
                </Button>
              )}

              {project.liveUrl && (
                <Button
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  <span>Open Live Demo</span>
                  <ArrowUpRightIcon size={17} />
                </Button>
              )}
            </div>
          </header>

          <div className="project-detail-media">
            <img
              src={project.imageUrl}
              alt={project.imageAlt}
              width="800"
              height="480"
            />
          </div>

          <div className="project-detail-grid">
            <div className="project-detail-card">
              <h2 className="detail-subheading">Overview &amp; Architecture</h2>
              <p className="about-paragraph">{project.fullDescription}</p>

              {project.engineeringChallenges?.length > 0 && (
                <>
                  <h3 className="detail-subheading" style={{ marginTop: '1.75rem' }}>
                    Main Engineering Challenges
                  </h3>
                  <ul className="entry-bullets">
                    {project.engineeringChallenges.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </>
              )}

              {project.highlights?.length > 0 && (
                <>
                  <h3 className="detail-subheading" style={{ marginTop: '1.75rem' }}>
                    Key Technical Highlights
                  </h3>
                  <ul className="entry-bullets">
                    {project.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <aside className="project-detail-card">
              <h2 className="detail-subheading">Technologies Used</h2>
              <ul className="project-tech-list">
                {project.technologies.map((tech) => (
                  <li key={tech} className="project-tech-pill">
                    {tech}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </article>
    </main>
  );
}
