import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import contactRouter, { hasSmtpConfig } from './routes/contact.js';

const app = express();
const PORT = Number(process.env.PORT || 5000);
const HOST = '0.0.0.0';
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Trust Render / reverse-proxy headers so rate limiting reads client IP accurately
app.set('trust proxy', 1);

// Allow single or comma-separated frontend origins (e.g. local + Vercel URL)
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean);

const LOCAL_DEV_ORIGIN_PATTERN = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

app.use(
  cors({
    origin(origin, callback) {
      const normalizedOrigin = origin ? origin.replace(/\/+$/, '') : '';
      if (
        !normalizedOrigin ||
        allowedOrigins.includes(normalizedOrigin) ||
        (!IS_PRODUCTION && LOCAL_DEV_ORIGIN_PATTERN.test(normalizedOrigin))
      ) {
        callback(null, true);
        return;
      }
      const corsError = new Error('Origin not allowed by CORS');
      corsError.status = 403;
      callback(corsError);
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    optionsSuccessStatus: 204,
  })
);

app.use(express.json({ limit: '16kb' }));

app.get('/', (_req, res) => {
  res.status(200).json({
    ok: true,
    service: 'portfolio-contact-api',
    status: 'live',
    emailConfigured: hasSmtpConfig(),
    endpoints: {
      health: '/api/health',
      contact: '/api/contact',
    },
  });
});

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    ok: true,
    service: 'portfolio-contact-api',
    emailConfigured: hasSmtpConfig(),
  });
});

app.use('/api/contact', contactRouter);

app.use((err, _req, res, _next) => {
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    message: err.message || 'Internal server error',
  });
});

app.listen(PORT, HOST, () => {
  console.log(`Portfolio backend running on http://${HOST}:${PORT}`);
});
