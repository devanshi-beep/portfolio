import { portfolioData } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';
import Button from '../components/Button';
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

/**
 * HeroSection
 * Editorial hero combining a folio header bar, asymmetric split layout,
 * monolithic portrait frame, and a 3-cell quick-scan capability strip.
 */
export default function HeroSection() {
  const { profile, socials, about, skillGroups, projects } = portfolioData;

  const totalSkills = skillGroups.reduce(
    (sum, group) => sum + group.skills.length,
    0
  );

  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>{profile.availabilityText}</span>
            </div>

            <h1 id="hero-heading" className="hero-title">
              {profile.name}
            </h1>

            <p className="hero-role">{profile.title}</p>

            <p className="hero-intro">{profile.intro}</p>

            <div className="hero-cta-row">
              <Button
                variant="primary"
                size="lg"
                onClick={() => scrollToSection('projects')}
              >
                <span>View My Projects</span>
                <ArrowRightIcon size={18} />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection('contact')}
              >
                <MailIcon size={18} />
                <span>Contact Me</span>
              </Button>
            </div>

            <div className="hero-social-row" aria-label="Social profiles">
              {socials.map((social) => {
                const IconComponent = SOCIAL_ICON_MAP[social.name];
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill"
                    aria-label={`${social.name} profile (${social.handle})`}
                  >
                    {IconComponent && <IconComponent size={17} />}
                    <span>{social.name}</span>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-frame">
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
            </div>
          </div>
        </div>

        <div className="hero-scan-strip" aria-label="Portfolio overview">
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
              {projects.length} Documented Project Slots
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
