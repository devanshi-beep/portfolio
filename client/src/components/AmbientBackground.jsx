import { motion, useScroll, useTransform } from 'framer-motion';

const PARTICLES = [
  { id: 1, left: '8%', top: '14%', size: 4, duration: 9, delay: 0 },
  { id: 2, left: '22%', top: '34%', size: 3, duration: 11, delay: 1.5 },
  { id: 3, left: '38%', top: '18%', size: 5, duration: 13, delay: 0.6 },
  { id: 4, left: '54%', top: '48%', size: 3, duration: 10, delay: 2.2 },
  { id: 5, left: '68%', top: '22%', size: 4, duration: 12, delay: 1.1 },
  { id: 6, left: '84%', top: '16%', size: 5, duration: 9.5, delay: 0.4 },
  { id: 7, left: '91%', top: '42%', size: 3, duration: 11.5, delay: 1.8 },
  { id: 8, left: '14%', top: '66%', size: 4, duration: 12.5, delay: 0.9 },
  { id: 9, left: '46%', top: '78%', size: 3, duration: 10.5, delay: 2.5 },
  { id: 10, left: '76%', top: '72%', size: 4, duration: 13.5, delay: 1.3 },
];

/**
 * Lightweight atmospheric backdrop with animated architectural grid,
 * scroll-parallax pink/burgundy glow orbs, and subtle floating particles.
 */
export default function AmbientBackground() {
  const { scrollYProgress } = useScroll();
  const glowY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const secondaryGlowY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);

  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <div className="ambient-grid" />

      <motion.div
        className="ambient-orb orb-primary"
        style={{ y: glowY }}
      />
      <motion.div
        className="ambient-orb orb-secondary"
        style={{ y: secondaryGlowY }}
      />

      <div className="ambient-particles">
        {PARTICLES.map((particle) => (
          <span
            key={particle.id}
            className="ambient-particle"
            style={{
              left: particle.left,
              top: particle.top,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
