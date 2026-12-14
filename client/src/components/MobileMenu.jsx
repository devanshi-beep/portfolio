import { useEffect, useRef } from 'react';
import Button from './Button';
import { CloseIcon, DownloadIcon } from './icons/UiIcons';

/**
 * Accessible slide-down mobile navigation drawer.
 * Closes automatically on Escape key, link selection, or backdrop click.
 */
export default function MobileMenu({
  isOpen,
  onClose,
  links,
  activeSection,
  onNavigateSection,
  resumeUrl,
  resumeFileName,
}) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="mobile-menu-backdrop"
      onClick={onClose}
      role="presentation"
    >
      <div
        id="mobile-navigation"
        className="mobile-menu-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mobile-menu-header">
          <span className="mobile-menu-title">Navigation</span>
          <button
            ref={closeButtonRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <CloseIcon />
          </button>
        </div>

        <nav aria-label="Mobile sections">
          <ul className="mobile-nav-list">
            {links.map((item, index) => {
              const isActive = activeSection === item.targetId;
              return (
                <li key={item.targetId}>
                  <a
                    href={`/#${item.targetId}`}
                    className={`mobile-nav-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigateSection(item.targetId);
                      onClose();
                    }}
                  >
                    <span className="mobile-nav-index">0{index + 1}</span>
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mobile-menu-footer">
          <Button
            href={resumeUrl}
            download={resumeFileName}
            variant="primary"
            className="mobile-resume-btn"
            onClick={onClose}
          >
            <DownloadIcon size={17} />
            <span>Download Resume</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
