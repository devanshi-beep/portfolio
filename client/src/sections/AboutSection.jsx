import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';

/**
 * AboutSection
 * Visual storytelling layout pairing concise highlighted story cards
 * with an interactive Profile Snapshot card and decorative accent geometry.
 */
export default function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeader
          eyebrow={about.eyebrow}
          title={about.heading}
          headingId="about-heading"
        />

        <div className="about-grid">
          <div className="about-story-stack">
            {about.storySegments.map((segment, index) => (
              <motion.article
                key={segment.lead}
                className="about-story-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span className="story-index">0{index + 1}</span>
                <p className="about-story-text">
                  <strong className="accent-highlight">{segment.lead}</strong>{' '}
                  {segment.body}
                </p>
              </motion.article>
            ))}

            <div className="about-deco-strip" aria-hidden="true">
              <span className="deco-node" />
              <span className="deco-line" />
              <span className="deco-tag">FULL-STACK + GEN AI</span>
              <span className="deco-line" />
              <span className="deco-node" />
            </div>
          </div>

          <motion.aside
            className="about-highlights-card"
            aria-label="Quick profile highlights"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="snapshot-header">
              <h3 className="card-eyebrow" style={{ marginBottom: 0 }}>
                Profile Snapshot
              </h3>
              <span className="snapshot-pulse" aria-hidden="true" />
            </div>

            <dl className="highlights-list">
              {about.highlights.map((item) => (
                <div key={item.label} className="highlight-row">
                  <dt className="highlight-label">{item.label}</dt>
                  <dd className="highlight-value">{item.value}</dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
