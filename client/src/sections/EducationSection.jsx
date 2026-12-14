import { portfolioData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';

/**
 * EducationSection
 * Two-column editorial rows pairing academic timelines with degree details.
 */
export default function EducationSection() {
  const { education } = portfolioData;

  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="04 / Education"
            title="Academic Background"
            headingId="education-heading"
          />

          <div className="editorial-spec-list">
            {education.map((item, index) => (
              <article key={`${item.institution}-${index}`} className="editorial-spec-row">
                <div className="spec-meta-col">
                  <span className="mono-badge">{item.period}</span>
                  {item.score && <span className="mono-badge subtle">{item.score}</span>}
                </div>

                <div className="spec-content-col">
                  <h3 className="entry-title">{item.degree}</h3>
                  <p className="entry-subtitle">{item.institution}</p>
                  {item.details && <p className="entry-description">{item.details}</p>}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
