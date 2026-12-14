# Full-Stack Developer Portfolio

A modern, minimal editorial developer portfolio built with **React**, **React Router**, **CSS3** (custom properties, Flexbox, Grid), and an **Express.js** backend for validated contact form delivery.

---

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+), React 19, React Router 7, Vite
- **Backend:** Node.js, Express.js, CORS, dotenv, Nodemailer
- **Tooling:** Git & GitHub, Vercel / Netlify SPA routing configs

---

## Project Structure

```text
portfolio/
├── client/                         # React + Vite frontend
│   ├── index.html                  # Semantic HTML5 shell, SEO meta tags, Google Fonts
│   ├── vercel.json                 # Vercel SPA rewrite for React Router routes
│   ├── vite.config.js              # Vite config + /api proxy to Express in dev
│   ├── .env.example                # Production VITE_API_BASE_URL template
│   ├── public/
│   │   ├── favicon.svg             # Dark-theme browser tab icon
│   │   ├── resume-placeholder.pdf  # Replace with your real resume PDF
│   │   ├── robots.txt
│   │   └── _redirects              # Netlify SPA fallback rule
│   └── src/
│       ├── assets/images/          # Profile & project image placeholders
│       ├── components/             # Reusable UI (Navbar, ProjectCard, Reveal, etc.)
│       ├── data/portfolioData.js   # Central editable file for ALL personal content
│       ├── pages/                  # Route views (HomePage, ProjectDetailPage, NotFoundPage)
│       ├── sections/               # Page sections (Hero, About, Skills, Projects, etc.)
│       ├── styles/                 # variables.css, global.css, sections.css
│       └── utils/                  # scroll.js, validation.js
│
├── server/                         # Node.js + Express contact API
│   ├── .env.example                # Server port, CORS origin, and SMTP config template
│   ├── index.js                    # Express server + CORS + /api/health
│   └── routes/contact.js           # Rate-limited, validated POST /api/contact endpoint
│
├── .gitignore
└── README.md
```

---

## How to Customize Your Portfolio

1. **Edit Personal Data:** Open `client/src/data/portfolioData.js` and replace all `[EDITABLE]` placeholders (your name, title, intro, social links, skills, projects, education, experience, and achievements).
2. **Add Real Images:** Place your headshot and project screenshots inside `client/src/assets/images/` and import them in `client/src/data/portfolioData.js`.
3. **Replace Resume PDF:** Put your actual resume PDF inside `client/public/` and update `resumeUrl` & `resumeFileName` in `client/src/data/portfolioData.js`.
4. **Update SEO Title & Description:** Update `<title>` and `<meta name="description">` in `client/index.html`.

---

## Running Locally

Open two terminals from the project root:

**1. Start the Express backend (port `5001`):**
```bash
cd server
npm install
npm run dev
```

**2. Start the React frontend (port `5173`):**
```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`. Contact form submissions automatically proxy from `/api/contact` to `http://localhost:5001/api/contact`.

> **Email Delivery:** By default, validated form submissions are logged to `server/submissions.log` during local testing. To send real emails, copy `server/.env.example` to `server/.env` and fill in your SMTP credentials.

---

## Pushing to GitHub

```bash
git add .
git commit -m "Build full-stack developer portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

*(Never commit `.env`, `node_modules/`, or `server/submissions.log` — they are already listed in `.gitignore`.)*

---

## Deployment Guide

### Frontend (`client/`) — Vercel or Netlify
- **Root Directory:** `client`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variable:** Add `VITE_API_BASE_URL` pointing to your deployed backend URL (e.g., `https://your-portfolio-api.onrender.com`).
- SPA route rewrites (`vercel.json` and `public/_redirects`) are already included so refreshing `/projects/:slug` works properly.

### Backend (`server/`) — Render or Railway
- **Root Directory:** `server`
- **Start Command:** `npm start`
- **Environment Variables:**
  - `PORT` (provided automatically by Render/Railway)
  - `CLIENT_ORIGIN`: Your deployed frontend URL (e.g., `https://your-portfolio.vercel.app`)
  - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_RECEIVER_EMAIL`
