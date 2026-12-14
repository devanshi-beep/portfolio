/**
 * Central Portfolio Data Configuration
 * ---------------------------------------------------------------------------
 * Edit this file to update your personal details, links, skills, projects,
 * education, experience, and achievements without touching UI components.
 *
 * NOTE: Entries marked with [EDITABLE] are placeholders until you replace
 * them with your real information.
 */

import developerAvatar from '../assets/images/developer-avatar.jpg';
import tripSplitPreview from '../assets/images/trip-split-preview.jpg';
import festScannerPreview from '../assets/images/fest-scanner-preview.jpg';

export const portfolioData = {
  profile: {
    name: 'Devanshi Agnihotri',
    brandMark: 'DA.',
    title: 'Full-Stack Developer using Generative AI',
    availabilityText: 'Open to Full-Stack & AI Roles · Internships · Projects',
    intro:
      "I'm a passionate developer who loves building creative and user-friendly web applications. I combine full-stack development with Generative AI to create smart solutions that make everyday tasks easier. I enjoy exploring new technologies, solving real-world problems, and turning innovative ideas into reality.",
    location: 'Surat, Gujarat, India',
    email: 'devanshiagnihotri7@gmail.com',
    avatarUrl: developerAvatar,
    avatarAlt: 'Stylized 3D developer avatar of Devanshi Agnihotri',
    resumeUrl: '/Devanshi-Agnihotri-Resume.pdf',
    resumeFileName: 'Devanshi-Agnihotri-Resume.pdf',
  },

  navigation: [
    { label: 'About', targetId: 'about' },
    { label: 'Skills', targetId: 'skills' },
    { label: 'Projects', targetId: 'projects' },
    { label: 'Education', targetId: 'education' },
    { label: 'Contact', targetId: 'contact' },
  ],

  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/devanshi-beep',
      handle: '@devanshi-beep',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/devanshi-agnihotri-932056343/',
      handle: 'in/devanshi-agnihotri-932056343',
    },
  ],

  about: {
    eyebrow: '01 / About',
    heading: 'Building Digital Experiences with Code & Intelligence.',
    paragraphs: [
      "I'm a passionate and aspiring Full-Stack Developer with a strong interest in building modern, responsive, and user-friendly web applications. I enjoy turning creative ideas into functional digital experiences using technologies like HTML, CSS, JavaScript, and React.",
      "Alongside web development, I'm exploring the exciting world of Generative AI and discovering how AI can make applications smarter, more efficient, and impactful. I love learning new technologies, experimenting with innovative ideas, and solving real-world problems through code. My goal is to combine Full-Stack Development with AI to build meaningful products that make a difference.",
    ],
    highlights: [
      { label: 'Focus', value: 'Full-Stack Development & Generative AI' },
      { label: 'Location', value: 'Surat, Gujarat, India' },
      { label: 'Education', value: 'B.Tech in Electrical Engineering' },
    ],
  },

  skillGroups: [
    {
      category: 'Frontend',
      skills: [
        { name: 'HTML5', iconKey: 'html' },
        { name: 'CSS3', iconKey: 'css' },
        { name: 'JavaScript (ES6+)', iconKey: 'javascript' },
        { name: 'React.js', iconKey: 'react' },
      ],
    },
    {
      category: 'Backend & Data',
      skills: [
        { name: 'Node.js', iconKey: 'node' },
        { name: 'Express.js', iconKey: 'express' },
        { name: 'MongoDB', iconKey: 'database' },
      ],
    },
    {
      category: 'Tools & Workflow',
      skills: [
        { name: 'Git', iconKey: 'git' },
        { name: 'GitHub', iconKey: 'github' },
        { name: 'VS Code', iconKey: 'vscode' },
        { name: 'Claude', iconKey: 'claude' },
        { name: 'Antigravity', iconKey: 'antigravity' },
      ],
    },
  ],

  projects: [
    {
      slug: 'trip-split',
      title: 'Trip Split – Smart Group Travel Expense Manager',
      shortDescription:
        'A full-stack MERN application that simplifies group travel expense management by tracking shared expenses, calculating individual balances, and generating optimized settlements so friends can split trip costs effortlessly.',
      fullDescription:
        'Trip Split is a full-stack group travel expense management platform designed to eliminate the confusion of splitting expenses among friends during trips. Users can create trips, invite members through shareable links, record shared expenses, and automatically calculate who owes whom. Built with React.js, Framer Motion, Node.js, Express.js, MongoDB, Mongoose, Socket.IO, JWT, bcrypt, HTTP-only cookies, HMAC-SHA256, OCR receipt scanning, and UPI deep linking.',
      imageUrl: tripSplitPreview,
      imageAlt: 'Trip Split group travel expense manager landing page preview',
      technologies: [
        'React.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Socket.IO',
        'JWT',
        'Framer Motion',
        'OCR',
      ],
      githubUrl: 'https://github.com/devanshi-beep/trip-split',
      liveUrl: 'https://trip-split-three-gamma.vercel.app',
      highlights: [
        'Smart Expense Splitting: Equal or custom contribution splits with accurate integer-paise accounting.',
        'Minimum Settlement Algorithm: Computes an optimized transaction plan to minimize total payments required to settle balances.',
        'UPI Payment Integration: Safe peer-to-peer UPI payment handoffs for convenient trip settlements.',
        'Receipt Scanning (OCR): Automatically extracts expense details from uploaded receipts.',
        'Real-Time Collaboration: Socket.IO broadcasts trip expense updates to members instantaneously.',
        'Secure Authentication & Budgets: JWT with HTTP-only cookies, bcrypt, HMAC-SHA256, role-based permissions, and group budget tracking.',
      ],
    },
    {
      slug: 'fest-scanner',
      title: 'Fest Scanner – Smart Event Registration & QR Check-in System',
      shortDescription:
        'A full-stack MERN application that streamlines event entry management through QR-based ticket generation and real-time scanning. It helps organizers manage registrations, prevent duplicate entries, track live attendance, and ensure fast, secure check-ins.',
      fullDescription:
        'Fest Scanner is a full-stack event management and QR-based check-in platform designed for college fests, concerts, conferences, workshops, and other live events. It simplifies entry verification by allowing attendees to register and receive unique QR tickets while volunteers validate entry instantaneously via device cameras. Built with React.js, Node.js, Express.js, MongoDB, Mongoose, Socket.IO, JWT Authentication, QR Code Generation & Scanning, and the Camera API.',
      imageUrl: festScannerPreview,
      imageAlt: 'Fest Scanner event registration and QR check-in platform preview',
      technologies: [
        'React.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Socket.IO',
        'JWT',
        'QR Code',
        'Camera API',
      ],
      githubUrl: 'https://github.com/devanshi-beep/festscanner',
      liveUrl: 'https://festscanner.vercel.app/',
      highlights: [
        'QR Ticket Generation: Automatically generates unique QR-code tickets for registered attendees.',
        'Real-Time QR Scanning: Volunteers validate attendee tickets instantaneously using mobile cameras.',
        'Duplicate Entry Prevention: Blocks reuse of scanned tickets, including handling simultaneous scan attempts.',
        'Live Attendance Tracking: Streams real-time attendee counts and event entry statistics to organizers.',
        'Offline-Ready Check-in & Export: Supports offline scanning/synchronization during network drops plus attendee data export.',
      ],
    },
  ],

  education: [
    {
      institution: 'Sardar Vallabhbhai National Institute of Technology, Surat, Gujarat',
      degree: 'B.Tech in Electrical Engineering',
      period: '2024 – 2028',
      score: '',
      details: '',
    },
  ],

  experience: [],

  achievements: [],
};
