import { portfolioData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import ProjectCard from '../components/ProjectCard';

/**
 * ProjectsSection
 * Editorial showcase featuring a spotlight card for the lead project
 * followed by a balanced two-column grid.
 */
export default function ProjectsSection() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="03 / Featured Projects"
            title="Selected Engineering Work"
            subtitle="Interactive project cards with architecture notes, source repositories, and live deployment links."
            headingId="projects-heading"
          />

          <div className="projects-grid">
            {projects.map((project, index) => (
              <Reveal
                key={project.slug}
                delay={index * 70}
                className={index === 0 && projects.length > 2 ? 'reveal-span-full' : ''}
              >
                <ProjectCard
                  project={project}
                  index={index}
                  featured={index === 0 && projects.length > 2}
                />
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
