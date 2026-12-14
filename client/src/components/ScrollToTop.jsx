import { useEffect, useState } from 'react';
import { scrollToTop } from '../utils/scroll';
import { ArrowUpIcon } from './icons/UiIcons';

/**
 * Floating ScrollToTop button that appears after scrolling down.
 */
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      className="scroll-top-btn"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      title="Back to top"
    >
      <ArrowUpIcon size={18} />
    </button>
  );
}
