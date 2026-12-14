import { portfolioData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';

/**
 * AboutSection
 * Editorial two-column layout pairing personal narrative with quick
 * structured summary facts.
 */
export default function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow={about.eyebrow}
            title={about.heading}
            headingId="about-heading"
          />

          <div className="about-grid">
            <div className="about-narrative">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index} className="about-paragraph">
                  {paragraph}
                </p>
              ))}
            </div>

            <aside className="about-highlights-card" aria-label="Quick profile highlights">
              <h3 className="card-eyebrow">Profile Snapshot</h3>
              <dl className="highlights-list">
                {about.highlights.map((item) => (
                  <div key={item.label} className="highlight-row">
                    <dt className="highlight-label">{item.label}</dt>
                    <dd className="highlight-value">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
