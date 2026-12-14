/**
 * Contact Form Validation Helpers (used in Phase 6)
 * Keeps form validation rules testable and reusable.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates contact form fields and returns an errors object.
 * @param {{ name: string, email: string, subject: string, message: string }} values
 * @returns {Record<string, string>}
 */
export function validateContactForm(values) {
  const errors = {};

  if (!values.name?.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!values.email?.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject?.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }

  if (!values.message?.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }

  return errors;
}
