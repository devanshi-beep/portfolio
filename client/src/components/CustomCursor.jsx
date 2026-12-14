import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Desktop-only interactive custom cursor with trailing halo,
 * interactive enlargement, and contextual "View Project" label.
 * Automatically disables on touch devices and when reduced motion is preferred.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState('default'); // 'default' | 'interactive' | 'label' | 'text'
  const [labelText, setLabelText] = useState('');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 750, damping: 40, mass: 0.25 });
  const dotY = useSpring(mouseY, { stiffness: 750, damping: 40, mass: 0.25 });
  const ringX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.5 });

  useEffect(() => {
    const checkEligibility = () => {
      const finePointer = window.matchMedia(
        '(pointer: fine) and (hover: hover)'
      ).matches;
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      const wideScreen = window.innerWidth > 900;
      setEnabled(finePointer && !reducedMotion && wideScreen);
    };

    checkEligibility();
    window.addEventListener('resize', checkEligibility);
    return () => window.removeEventListener('resize', checkEligibility);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    document.documentElement.classList.add('has-custom-cursor');

    const handleMove = (event) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);
    };

    const handleOver = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      if (target.closest('input, textarea, select')) {
        setVariant('text');
        setLabelText('');
        return;
      }

      const labeledTarget = target.closest('[data-cursor-label]');
      if (labeledTarget) {
        setVariant('label');
        setLabelText(labeledTarget.getAttribute('data-cursor-label') || '');
        return;
      }

      if (target.closest('a, button, [role="button"]')) {
        setVariant('interactive');
        setLabelText('');
        return;
      }

      setVariant('default');
      setLabelText('');
    };

    const handleLeaveWindow = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseleave', handleLeaveWindow);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeaveWindow);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled || !visible) return null;

  return (
    <div className="custom-cursor-layer" aria-hidden="true">
      <motion.div
        className={`cursor-ring is-${variant}`}
        style={{ x: ringX, y: ringY }}
      >
        {variant === 'label' && labelText && (
          <span className="cursor-pill-text">{labelText}</span>
        )}
      </motion.div>

      {variant !== 'text' && variant !== 'label' && (
        <motion.div
          className={`cursor-dot is-${variant}`}
          style={{ x: dotX, y: dotY }}
        />
      )}
    </div>
  );
}
