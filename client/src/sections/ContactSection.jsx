import { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { validateContactForm } from '../utils/validation';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import Button from '../components/Button';
import Magnetic from '../components/Magnetic';
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from '../components/icons/UiIcons';

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // Hidden honeypot field for bot filtering
};

const DEFAULT_PROD_API = 'https://portfolio-05mg.onrender.com';
const RAW_API_BASE =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.PROD ? DEFAULT_PROD_API : '');
const API_BASE = RAW_API_BASE.trim().replace(/\/+$/, '');

const SOCIAL_ICON_MAP = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
};

/**
 * ContactSection
 * Direct contact channels with unbroken email display, magnetic CTAs,
 * and a validated form backed by Express (/api/contact).
 */
export default function ContactSection() {
  const { profile, socials, experience, achievements } = portfolioData;
  const contactNumber =
    4 + (experience?.length ? 1 : 0) + (achievements?.length ? 1 : 0) + 1;
  const contactEyebrow = `${String(contactNumber).padStart(2, '0')} / Contact`;

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please correct the highlighted fields before sending.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: 'idle', text: '' });

    try {
      const response = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        if (data?.errors) {
          setErrors(data.errors);
        }
        setStatus({
          type: 'error',
          text:
            data?.message ||
            'Unable to send message right now. Please email directly instead.',
        });
        return;
      }

      setValues(INITIAL_VALUES);
      setErrors({});
      setStatus({
        type: 'success',
        text: data.message || 'Your message was sent successfully.',
      });
    } catch {
      setStatus({
        type: 'error',
        text: `Could not reach the backend server. Start the server or email ${profile.email} directly.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeader
          eyebrow={contactEyebrow}
          title="Let's Build Something Meaningful"
          subtitle="Have a role, internship, or project inquiry? Send a message below or connect directly."
          headingId="contact-heading"
        />

        <Reveal>
          <div className="contact-grid">
            <div className="contact-info-card">
              <span className="card-top-gradient" aria-hidden="true" />
              <h3 className="card-eyebrow">Direct Channels</h3>
              <p className="contact-lead">
                I welcome conversations about full-stack engineering opportunities,
                collaborative projects, and technical internships.
              </p>

              <div className="contact-meta-list">
                <div className="contact-meta-item contact-email-row">
                  <a
                    href={`mailto:${profile.email}`}
                    className="contact-email-link"
                    title={profile.email}
                  >
                    <span className="contact-meta-icon">
                      <MailIcon size={18} />
                    </span>
                    <div className="contact-email-text">
                      <span className="highlight-label">Email</span>
                      <span className="contact-meta-value contact-email-address">
                        {profile.email}
                      </span>
                    </div>
                  </a>

                  <button
                    type="button"
                    className="copy-email-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address to clipboard"
                  >
                    {copiedEmail ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="contact-meta-item">
                  <span className="contact-meta-icon">
                    <MapPinIcon size={18} />
                  </span>
                  <div>
                    <span className="highlight-label">Location</span>
                    <span className="contact-meta-value">{profile.location}</span>
                  </div>
                </div>
              </div>

              <div className="hero-social-row" style={{ marginTop: '1.5rem' }}>
                {socials.map((social) => {
                  const IconComponent = SOCIAL_ICON_MAP[social.name];
                  return (
                    <Magnetic key={social.name} strength={0.25}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-pill"
                      >
                        {IconComponent && <IconComponent size={17} />}
                        <span>{social.name}</span>
                      </a>
                    </Magnetic>
                  );
                })}
              </div>
            </div>

            <form
              className="contact-form-card"
              onSubmit={handleSubmit}
              noValidate
              aria-label="Contact form"
            >
              <span className="card-top-gradient" aria-hidden="true" />

              {/* Hidden honeypot field to catch automated spam */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={handleChange}
                />
              </div>

              <div className="form-row-two">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    className={`form-input ${errors.name ? 'has-error' : ''}`}
                    value={values.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {errors.name && (
                    <span id="error-name" className="form-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={`form-input ${errors.email ? 'has-error' : ''}`}
                    value={values.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  {errors.email && (
                    <span id="error-email" className="form-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Role inquiry, project idea, or hello"
                  className={`form-input ${errors.subject ? 'has-error' : ''}`}
                  value={values.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                />
                {errors.subject && (
                  <span id="error-subject" className="form-error" role="alert">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me a little about what you're looking for..."
                  className={`form-input form-textarea ${errors.message ? 'has-error' : ''}`}
                  value={values.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {errors.message && (
                  <span id="error-message" className="form-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              {status.type !== 'idle' && (
                <motion.div
                  className={`form-status ${status.type === 'success' ? 'is-success' : 'is-error'}`}
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {status.text}
                </motion.div>
              )}

              <Magnetic strength={0.18}>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting}
                  className="contact-submit-btn"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  {!isSubmitting && <ArrowRightIcon size={18} />}
                </Button>
              </Magnetic>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
