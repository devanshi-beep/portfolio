import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import TechIcon from '../components/icons/TechIcons';

function SkillTiltCard({ group, index, canTilt }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 20 });
  const sy = useSpring(my, { stiffness: 180, damping: 20 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);

  const handleMove = (event) => {
    if (!canTilt) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
    event.currentTarget.style.setProperty(
      '--pointer-x',
      `${event.clientX - rect.left}px`
    );
    event.currentTarget.style.setProperty(
      '--pointer-y',
      `${event.clientY - rect.top}px`
    );
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.article
      className="skill-group-card"
      style={canTilt ? { rotateX, rotateY } : undefined}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="skill-group-header">
        <div>
          <span className="skill-layer-index">0{index + 1}</span>
          <h3 className="skill-group-title">{group.category}</h3>
        </div>
        <span className="skill-count">
          {group.skills.length} {group.skills.length === 1 ? 'tech' : 'techs'}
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
    </motion.article>
  );
}

/**
 * SkillsSection
 * Interactive 3D-tilt technology showcase with a connected stack diagram.
 */
export default function SkillsSection() {
  const { skillGroups } = portfolioData;
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    const checkTilt = () => {
      const fine = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setCanTilt(fine && !reduced && window.innerWidth > 900);
    };
    checkTilt();
    window.addEventListener('resize', checkTilt);
    return () => window.removeEventListener('resize', checkTilt);
  }, []);

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeader
          eyebrow="02 / Technical Skills"
          title="Core Stack &amp; Engineering Toolkit"
          subtitle="Connected across frontend interfaces, backend APIs, and AI-assisted development tools."
          headingId="skills-heading"
        />

        {/* Subtle connected stack constellation bar */}
        <div className="tech-constellation" aria-hidden="true">
          <div className="constellation-node">
            <span className="constellation-dot" />
            <span>Frontend UI</span>
          </div>
          <span className="constellation-connector" />
          <div className="constellation-node">
            <span className="constellation-dot" />
            <span>Node &amp; MongoDB</span>
          </div>
          <span className="constellation-connector" />
          <div className="constellation-node">
            <span className="constellation-dot" />
            <span>Git &amp; AI Workflow</span>
          </div>
        </div>

        <div className="skills-grid skills-3d-perspective">
          {skillGroups.map((group, index) => (
            <SkillTiltCard
              key={group.category}
              group={group}
              index={index}
              canTilt={canTilt}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
