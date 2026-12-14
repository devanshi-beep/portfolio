import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import nodemailer from 'nodemailer';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOG_FILE_PATH = path.join(__dirname, '..', 'submissions.log');
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Lightweight per-IP rate limiter (max 5 requests per 10 minutes)
const rateLimitStore = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) || []).filter(
    (time) => now - time < WINDOW_MS
  );

  if (timestamps.length >= MAX_REQUESTS) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

function validatePayload(body) {
  const errors = {};
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const subject = typeof body?.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Name must be between 2 and 100 characters.';
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 150) {
    errors.email = 'Please provide a valid email address.';
  }
  if (subject.length < 3 || subject.length > 150) {
    errors.subject = 'Subject must be between 3 and 150 characters.';
  }
  if (message.length < 10 || message.length > 3000) {
    errors.message = 'Message must be between 10 and 3000 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: { name, email, subject, message },
  };
}

export function hasSmtpConfig() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.CONTACT_RECEIVER_EMAIL &&
      process.env.SMTP_HOST !== 'smtp.example.com'
  );
}

router.post('/', async (req, res) => {
  const clientIp = req.ip || 'unknown';
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      success: false,
      message: 'Too many requests. Please wait a few minutes and try again.',
    });
  }

  // Honeypot check: bots often fill hidden fields
  if (req.body?.website) {
    return res.status(200).json({
      success: true,
      message: 'Message received.',
    });
  }

  const { isValid, errors, sanitized } = validatePayload(req.body);
  if (!isValid) {
    return res.status(400).json({
      success: false,
      message: 'Please fix the highlighted fields.',
      errors,
    });
  }

  try {
    if (hasSmtpConfig()) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_RECEIVER_EMAIL,
        replyTo: sanitized.email,
        subject: `[Portfolio] ${sanitized.subject}`,
        text: `From: ${sanitized.name} (${sanitized.email})\n\n${sanitized.message}`,
      });

      return res.status(200).json({
        success: true,
        delivery: 'email',
        message: 'Thanks for reaching out! Your message has been sent.',
      });
    }

    if (process.env.NODE_ENV === 'production') {
      console.warn(
        '[Contact API] SMTP environment variables are missing in production.'
      );
      return res.status(503).json({
        success: false,
        message:
          'Email delivery is not configured on the server yet. Please reach out directly via email.',
      });
    }

    // Local development fallback when SMTP credentials are not configured yet
    const entry = {
      receivedAt: new Date().toISOString(),
      ...sanitized,
    };
    await fs.appendFile(LOG_FILE_PATH, `${JSON.stringify(entry)}\n`, 'utf8');
    console.info('[Contact API] Saved submission to server/submissions.log:', entry);

    return res.status(200).json({
      success: true,
      delivery: 'local-log',
      message:
        'Message received and saved on the backend server (configure server/.env for live email delivery).',
    });
  } catch (error) {
    console.error('[Contact API] Failed to handle submission:', error);
    return res.status(500).json({
      success: false,
      message: 'Something went wrong on the server. Please try again later.',
    });
  }
});

export default router;
