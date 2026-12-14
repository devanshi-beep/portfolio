import { useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
  }, []);

  return (
    <main id="main-content" className="main-content">
      <section className="foundation-preview">
        <div className="container">
          <div className="foundation-card">
            <span className="section-eyebrow">404 / Page Not Found</span>
            <h1>This page does not exist.</h1>
            <p>Use the link below to return to the main portfolio.</p>
            <Link to="/" style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>
              &larr; Return Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
