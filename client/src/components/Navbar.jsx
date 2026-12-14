import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { scrollToSection, scrollToTop } from '../utils/scroll';
import Button from './Button';
import Magnetic from './Magnetic';
import MobileMenu from './MobileMenu';
import { DownloadIcon, MenuIcon } from './icons/UiIcons';

/**
 * Sticky top navigation bar featuring:
 * - Brand mark (scrolls to top / home)
 * - Centered pill link group with animated spring indicator
 * - Magnetic Resume download button
 * - Scroll progress indicator & mobile drawer trigger
 */
export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const { profile, navigation } = portfolioData;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 18);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      setScrollProgress(ratio);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 901px)');
    const handleViewportChange = (event) => {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    };

    mediaQuery.addEventListener('change', handleViewportChange);
    return () => mediaQuery.removeEventListener('change', handleViewportChange);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('');
      return;
    }

    const sectionIds = navigation.map((item) => item.targetId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        } else if (window.scrollY < 260) {
          setActiveSection('');
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname, navigation]);

  const handleBrandClick = (event) => {
    event.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      return;
    }
    scrollToTop();
  };

  const handleSectionNavigation = (targetId) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: targetId } });
      return;
    }
    scrollToSection(targetId);
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a
          href="/"
          className="navbar-brand"
          onClick={handleBrandClick}
          aria-label="Go to top of portfolio"
        >
          <span className="brand-mark">{profile.brandMark}</span>
          <span className="brand-name">{profile.name}</span>
        </a>

        <nav className="navbar-pill" aria-label="Primary navigation">
          <ul className="navbar-links">
            {navigation.map((item) => {
              const isActive = activeSection === item.targetId;
              return (
                <li key={item.targetId} className="navbar-item">
                  <a
                    href={`/#${item.targetId}`}
                    className={`navbar-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      handleSectionNavigation(item.targetId);
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        className="navbar-active-indicator"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="navbar-link-text">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="navbar-actions">
          <Magnetic strength={0.22}>
            <Button
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              variant="outline"
              size="sm"
              className="navbar-resume-btn"
            >
              <DownloadIcon size={16} />
              <span>Resume</span>
            </Button>
          </Magnetic>

          <button
            type="button"
            className="icon-btn mobile-menu-trigger"
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen(true)}
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        links={navigation}
        activeSection={activeSection}
        onNavigateSection={handleSectionNavigation}
        resumeUrl={profile.resumeUrl}
        resumeFileName={profile.resumeFileName}
      />

      <span
        className="scroll-progress-line"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
    </header>
  );
}
