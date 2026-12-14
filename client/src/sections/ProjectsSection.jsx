import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';

/**
 * ProjectsSection
 * Premium 3D interactive showcase with animated modal details.
 */
export default function ProjectsSection() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeader
          eyebrow="03 / Featured Projects"
          title="Selected Engineering Work"
          subtitle="Interactive 3D project cards showcasing deployed MERN builds — click Explore Project for architecture challenges and features."
          headingId="projects-heading"
        />

        <div className="projects-grid projects-3d-perspective">
          {projects.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={index * 90}
              className={
                index === 0 && projects.length > 2 ? 'reveal-span-full' : ''
              }
            >
              <ProjectCard
                project={project}
                index={index}
                featured={index === 0 && projects.length > 2}
                onExplore={setSelectedProject}
              />
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
