import { motion } from 'framer-motion';

/**
 * Swiss editorial section heading featuring a scroll-triggered animated rule,
 * masked architectural display title, and optional subtitle.
 */
export default function SectionHeader({ eyebrow, title, subtitle, headingId }) {
  return (
    <div className="section-header">
      <div className="section-eyebrow-row">
        <motion.span
          className="section-eyebrow"
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow}
        </motion.span>
        <motion.span
          className="section-eyebrow-rule"
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'left center' }}
        />
      </div>

      <div className="section-heading-grid">
        <motion.h2
          id={headingId}
          className="section-title"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h2>
        {subtitle && (
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </div>
  );
}
