import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';

/**
 * ExperienceSection
 * Animated vertical timeline showcasing factual industrial training at GAIL.
 */
export default function ExperienceSection() {
  const { experience } = portfolioData;
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 85%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  if (!experience?.length) return null;

  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <SectionHeader
          eyebrow="05 / Experience"
          title="Experience &amp; Training"
          headingId="experience-heading"
        />

        <div ref={timelineRef} className="animated-timeline">
          <div className="timeline-track" aria-hidden="true">
            <motion.span
              className="timeline-track-fill"
              style={{ scaleY: lineScaleY }}
            />
          </div>

          {experience.map((item, index) => (
            <motion.article
              key={`${item.organization}-${index}`}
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
                  {item.location && (
                    <span className="spec-location">{item.location}</span>
                  )}
                </div>

                <h3 className="entry-title">{item.role}</h3>
                <p className="entry-subtitle">{item.organization}</p>

                <ul className="entry-bullets">
                  {item.responsibilities.map((bullet, bulletIndex) => (
                    <li key={bulletIndex}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
