import { portfolioData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';

/**
 * ExperienceSection
 * Two-column editorial timeline pairing dates and locations with role impact.
 */
export default function ExperienceSection() {
  const { experience } = portfolioData;
  if (!experience?.length) return null;

  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="05 / Experience"
            title="Work Experience &amp; Internships"
            headingId="experience-heading"
          />

          <div className="editorial-spec-list">
            {experience.map((item, index) => (
              <article key={`${item.organization}-${index}`} className="editorial-spec-row">
                <div className="spec-meta-col">
                  <span className="mono-badge">{item.period}</span>
                  {item.location && (
                    <span className="spec-location">{item.location}</span>
                  )}
                </div>

                <div className="spec-content-col">
                  <h3 className="entry-title">{item.role}</h3>
                  <p className="entry-subtitle">{item.organization}</p>

                  <ul className="entry-bullets">
                    {item.responsibilities.map((bullet, bulletIndex) => (
                      <li key={bulletIndex}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
