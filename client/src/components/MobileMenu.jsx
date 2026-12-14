import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Button from './Button';
import { CloseIcon, DownloadIcon } from './icons/UiIcons';

/**
 * Accessible animated mobile navigation drawer rendered via React Portal
 * into document.body so fixed positioning never clips inside sticky headers.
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

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="mobile-menu-backdrop"
          onClick={onClose}
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            id="mobile-navigation"
            className="mobile-menu-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            onClick={(event) => event.stopPropagation()}
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
