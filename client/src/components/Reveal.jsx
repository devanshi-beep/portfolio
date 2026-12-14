import { useEffect, useRef, useState } from 'react';

/**
 * Lightweight IntersectionObserver wrapper for subtle editorial entrance transitions.
 * Respects `prefers-reduced-motion` and ensures sections at or above the current
 * viewport (e.g. after direct anchor jumps) reveal immediately.
 */
export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (isVisible) return;

    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const revealIfAtOrAboveViewport = () => {
      const rect = element.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.92) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfAtOrAboveViewport()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(element);
    window.addEventListener('scroll', revealIfAtOrAboveViewport, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealIfAtOrAboveViewport);
    };
  }, [isVisible]);

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
