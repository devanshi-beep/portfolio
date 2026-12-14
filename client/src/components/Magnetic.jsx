import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Spring-based magnetic hover wrapper for buttons and interactive pills.
 * Disabled automatically on touch devices and reduced-motion preferences.
 */
export default function Magnetic({
  children,
  strength = 0.28,
  className = '',
}) {
  const [isEligible, setIsEligible] = useState(false);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 20, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 320, damping: 20, mass: 0.35 });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIsEligible(fine && !reduced);
  }, []);

  if (!isEligible) {
    return <span className={`magnetic-wrap ${className}`.trim()}>{children}</span>;
  }

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * strength);
    rawY.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.span
      className={`magnetic-wrap ${className}`.trim()}
      style={{ x, y, display: 'inline-flex' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.span>
  );
}
