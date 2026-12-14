import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';

/**
 * EducationSection
 * Animated vertical timeline displaying SVNIT Surat B.Tech details
 * with a scroll-linked glowing timeline line and milestone nodes.
 */
export default function EducationSection() {
  const { education } = portfolioData;
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 85%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <SectionHeader
          eyebrow="04 / Education"
          title="Academic Background"
          headingId="education-heading"
        />

        <div ref={timelineRef} className="animated-timeline">
          <div className="timeline-track" aria-hidden="true">
            <motion.span
              className="timeline-track-fill"
              style={{ scaleY: lineScaleY }}
            />
          </div>

          {education.map((item, index) => (
            <motion.article
              key={`${item.institution}-${index}`}
              className="timeline-milestone"
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="timeline-glow-node" aria-hidden="true" />

              <div className="milestone-card">
                <div className="milestone-meta">
                  <span className="mono-badge">{item.period}</span>
                  {item.score && (
                    <span className="mono-badge subtle">{item.score}</span>
                  )}
                </div>

                <h3 className="entry-title">{item.degree}</h3>
                <p className="entry-subtitle" style={{ marginBottom: 0 }}>
                  {item.institution}
                </p>
                {item.details && (
                  <p className="entry-description" style={{ marginTop: '0.8rem' }}>
                    {item.details}
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
