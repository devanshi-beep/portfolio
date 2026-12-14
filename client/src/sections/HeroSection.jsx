import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';
import Button from '../components/Button';
import Magnetic from '../components/Magnetic';
import {
  ArrowRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from '../components/icons/UiIcons';

const SOCIAL_ICON_MAP = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
};

const FLOATING_TECH_NODES = [
  { label: 'React', tag: 'UI', className: 'node-react', depth: 42 },
  { label: 'JS', tag: 'ES6+', className: 'node-js', depth: 28 },
  { label: 'Node.js', tag: 'API', className: 'node-node', depth: 38 },
  { label: 'MongoDB', tag: 'DB', className: 'node-mongo', depth: 32 },
  { label: 'Gen AI', tag: 'LLM', className: 'node-ai', depth: 48 },
];

/**
 * HeroSection
 * Cinematic above-the-fold experience featuring masked word reveals,
 * magnetic CTAs, and an interactive mouse-responsive 3D portrait + tech stage.
 */
export default function HeroSection() {
  const { profile, socials, about, skillGroups, projects } = portfolioData;
  const [canTilt, setCanTilt] = useState(false);

  const totalSkills = skillGroups.reduce(
    (sum, group) => sum + group.skills.length,
    0
  );

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 140, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 140, damping: 20 });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [9, -9]);
  const parallaxX = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const parallaxY = useTransform(springY, [-0.5, 0.5], [-10, 10]);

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

  const handleStageMouseMove = (event) => {
    if (!canTilt) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleStageMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const nameWords = profile.name.split(' ');

  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <motion.div
              className="status-pill"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="status-dot" aria-hidden="true" />
              <span>{profile.availabilityText}</span>
            </motion.div>

            <h1 id="hero-heading" className="hero-title" aria-label={profile.name}>
              {nameWords.map((word, idx) => (
                <span key={word} className="word-mask">
                  <motion.span
                    className="word-mask-inner"
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.08 + idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                    {idx < nameWords.length - 1 ? '\u00A0' : ''}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              className="hero-role"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>{profile.title}</span>
            </motion.p>

            <motion.p
              className="hero-intro"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              {profile.intro}
            </motion.p>

            <motion.div
              className="hero-cta-row"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            >
              <Magnetic>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => scrollToSection('projects')}
                >
                  <span>View My Projects</span>
                  <ArrowRightIcon size={18} />
                </Button>
              </Magnetic>

              <Magnetic strength={0.22}>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => scrollToSection('contact')}
                >
                  <MailIcon size={18} />
                  <span>Contact Me</span>
                </Button>
              </Magnetic>
            </motion.div>

            <motion.div
              className="hero-social-row"
              aria-label="Social profiles"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
            >
              {socials.map((social) => {
                const IconComponent = SOCIAL_ICON_MAP[social.name];
                return (
                  <Magnetic key={social.name} strength={0.25}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-pill"
                      aria-label={`${social.name} profile (${social.handle})`}
                    >
                      {IconComponent && <IconComponent size={17} />}
                      <span>{social.name}</span>
                    </a>
                  </Magnetic>
                );
              })}
            </motion.div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="hero-3d-stage"
              onMouseMove={handleStageMouseMove}
              onMouseLeave={handleStageMouseLeave}
            >
              <div className="hero-3d-glow" aria-hidden="true" />
              <div className="hero-3d-ring" aria-hidden="true" />

              <motion.div
                className="portrait-frame hero-3d-card"
                style={canTilt ? { rotateX, rotateY } : undefined}
              >
                <span className="frame-corner corner-tl" aria-hidden="true" />
                <span className="frame-corner corner-tr" aria-hidden="true" />
                <span className="frame-corner corner-bl" aria-hidden="true" />
                <span className="frame-corner corner-br" aria-hidden="true" />

                <img
                  src={profile.avatarUrl}
                  alt={profile.avatarAlt}
                  className="portrait-image"
                  width="400"
                  height="460"
                />
              </motion.div>

              <motion.div
                className="hero-floating-layer"
                style={canTilt ? { x: parallaxX, y: parallaxY } : undefined}
                aria-hidden="true"
              >
                {FLOATING_TECH_NODES.map((node) => (
                  <div
                    key={node.label}
                    className={`floating-tech-chip ${node.className}`}
                  >
                    <span className="chip-tag">{node.tag}</span>
                    <span className="chip-label">{node.label}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-scan-strip"
          aria-label="Portfolio overview"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="scan-cell">
            <span className="scan-index">01 // PRIMARY FOCUS</span>
            <span className="scan-value">
              {about.highlights[0]?.value || 'Full-Stack Web Engineering'}
            </span>
          </div>
          <div className="scan-cell">
            <span className="scan-index">02 // TECHNICAL TOOLKIT</span>
            <span className="scan-value">
              {totalSkills} Core Technologies across {skillGroups.length} Layers
            </span>
          </div>
          <div className="scan-cell">
            <span className="scan-index">03 // FEATURED WORK</span>
            <span className="scan-value">
              {projects.length} Deployed Full-Stack Builds
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
