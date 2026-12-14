/**
 * Swiss editorial section heading featuring a ruled monospace index eyebrow,
 * architectural display title, and optional subtitle.
 */
export default function SectionHeader({ eyebrow, title, subtitle, headingId }) {
  return (
    <div className="section-header">
      <div className="section-eyebrow-row">
        <span className="section-eyebrow">{eyebrow}</span>
        <span className="section-eyebrow-rule" aria-hidden="true" />
      </div>

      <div className="section-heading-grid">
        <h2 id={headingId} className="section-title">
          {title}
        </h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
    </div>
  );
}
