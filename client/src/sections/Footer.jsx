import { useLocation, useNavigate } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';
import { GitHubIcon, LinkedInIcon, MailIcon } from '../components/icons/UiIcons';

const SOCIAL_ICON_MAP = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
};

/**
 * Footer
 * Minimalist closing band with quick links, social links, and copyright.
 */
export default function Footer() {
  const { profile, navigation, socials } = portfolioData;
  const location = useLocation();
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (event, targetId) => {
    event.preventDefault();
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: targetId } });
      return;
    }
    scrollToSection(targetId);
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand-block">
          <div className="navbar-brand">
            <span className="brand-mark">{profile.brandMark}</span>
            <span className="brand-name">{profile.name}</span>
          </div>
          <p className="footer-tagline">
            Designed &amp; built with semantic HTML5, modern CSS3, React, and Node.js.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="footer-nav">
          {navigation.map((item) => (
            <a
              key={item.targetId}
              href={`/#${item.targetId}`}
              className="footer-link"
              onClick={(event) => handleLinkClick(event, item.targetId)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="footer-socials" aria-label="Social media links">
          {socials.map((social) => {
            const IconComponent = SOCIAL_ICON_MAP[social.name];
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label={social.name}
              >
                {IconComponent && <IconComponent size={18} />}
              </a>
            );
          })}
          <a
            href={`mailto:${profile.email}`}
            className="icon-btn"
            aria-label="Send email"
          >
            <MailIcon size={18} />
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p className="footer-copy">
          &copy; {currentYear} Devanshi. Made with love❤️
        </p>
      </div>
    </footer>
  );
}
