import { portfolioData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import TechIcon from '../components/icons/TechIcons';

/**
 * SkillsSection
 * Groups core technical skills into clean architectural categories
 * with crisp inline SVG icons.
 */
export default function SkillsSection() {
  const { skillGroups } = portfolioData;

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="02 / Technical Skills"
            title="Core Stack &amp; Engineering Toolkit"
            subtitle="Organized by architectural layer — editable anytime inside portfolioData.js."
            headingId="skills-heading"
          />

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article key={group.category} className="skill-group-card">
                <div className="skill-group-header">
                  <h3 className="skill-group-title">{group.category}</h3>
                  <span className="skill-count">
                    {group.skills.length} {group.skills.length === 1 ? 'skill' : 'skills'}
                  </span>
                </div>

                <ul className="skill-list">
                  {group.skills.map((skill) => (
                    <li key={skill.name} className="skill-pill">
                      <TechIcon iconKey={skill.iconKey} />
                      <span>{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
