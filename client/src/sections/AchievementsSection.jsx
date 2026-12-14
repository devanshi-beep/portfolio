import { portfolioData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import { ArrowUpRightIcon, AwardIcon } from '../components/icons/UiIcons';

/**
 * AchievementsSection
 * Displays certifications, awards, and milestones in an editorial card grid.
 */
export default function AchievementsSection() {
  const { achievements, experience } = portfolioData;
  if (!achievements?.length) return null;

  const eyebrow = experience?.length ? '06 / Achievements' : '05 / Achievements';

  return (
    <section
      id="achievements"
      className="section"
      aria-labelledby="achievements-heading"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow={eyebrow}
            title="Certifications &amp; Highlights"
            headingId="achievements-heading"
          />

          <div className="achievements-grid">
            {achievements.map((item, index) => (
              <article key={`${item.title}-${index}`} className="achievement-card">
                <div className="achievement-top">
                  <span className="achievement-icon" aria-hidden="true">
                    <AwardIcon size={18} />
                  </span>
                  <span className="mono-badge subtle">{item.date}</span>
                </div>

                <h3 className="achievement-title">{item.title}</h3>
                <p className="achievement-issuer">{item.issuer}</p>
                <p className="achievement-summary">{item.summary}</p>

                {item.credentialUrl && (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="achievement-link"
                  >
                    <span>Verify Credential</span>
                    <ArrowUpRightIcon size={15} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
