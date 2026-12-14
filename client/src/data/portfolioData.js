/**
 * Central Portfolio Data Configuration
 * Holds Devanshi Agnihotri's authentic profile, skills, projects,
 * education, and factual industrial training details.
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
      "I'm a passionate developer who loves building creative and user-friendly web applications. I combine full-stack development with Generative AI to create smart solutions that make everyday tasks easier.",
    location: 'Surat, Gujarat, India',
    email: 'devanshiagnihotri7@gmail.com',
    avatarUrl: developerAvatar,
    avatarAlt: 'Portrait avatar of Devanshi Agnihotri',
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
    storySegments: [
      {
        lead: 'Aspiring Full-Stack Developer',
        body: 'building modern, responsive, and user-friendly web applications with HTML, CSS, JavaScript, and React.',
      },
      {
        lead: 'Exploring Generative AI',
        body: 'to pair clean full-stack architecture with smart capabilities that solve real-world problems and make everyday tasks easier.',
      },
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
        { name: 'JavaScript', iconKey: 'javascript' },
        { name: 'React', iconKey: 'react' },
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
        'Trip Split is a full-stack group travel expense management platform designed to eliminate the confusion of splitting expenses among friends during trips. Users can create trips, invite members through shareable links, record shared expenses, and automatically calculate who owes whom.',
      engineeringChallenges: [
        'Preventing floating-point rounding drift in shared splits using integer-paise accounting.',
        'Minimizing peer-to-peer transfers across groups with an optimized minimum-settlement algorithm.',
        'Keeping balances synchronized across trip members in real time via Socket.IO alongside secure JWT, HTTP-only cookies, and HMAC-SHA256 trip invitations.',
      ],
      imageUrl: tripSplitPreview,
      imageAlt: 'Trip Split group travel expense manager landing page preview',
      technologies: [
        'React.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Mongoose',
        'Socket.IO',
        'JWT',
        'Framer Motion',
        'OCR',
        'UPI Deep Linking',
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
      title: 'Fest Check-in Scanner – Smart Event Registration & QR System',
      shortDescription:
        'A full-stack MERN application that streamlines event entry management through QR-based ticket generation and real-time scanning. It helps organizers manage registrations, prevent duplicate entries, track live attendance, and ensure fast, secure check-ins.',
      fullDescription:
        'Fest Check-in Scanner is a full-stack event management and QR-based check-in platform designed for college fests, concerts, conferences, workshops, and other live events. Attendees register and receive unique QR tickets while volunteers validate entry instantaneously via device cameras.',
      engineeringChallenges: [
        'Preventing duplicate entry when multiple volunteers scan the same ticket concurrently.',
        'Maintaining reliable gate check-in workflows during network drops via offline scanning and synchronization.',
        'Streaming live attendee counts and entry statistics to organizers over Socket.IO with JWT-protected volunteer and organizer flows.',
      ],
      imageUrl: festScannerPreview,
      imageAlt: 'Fest Check-in Scanner event registration and QR check-in platform preview',
      technologies: [
        'React.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Mongoose',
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
      institution: 'Sardar Vallabhbhai National Institute of Technology, Surat',
      degree: 'B.Tech in Electrical Engineering',
      period: '2024 – 2028',
      score: '',
      details: '',
    },
  ],

  experience: [
    {
      role: 'Industrial Training',
      organization: 'GAIL (India) Limited',
      period: 'Training',
      location: '',
      responsibilities: [
        'Completed industrial training at GAIL, gaining practical exposure to industrial electrical systems and operations.',
      ],
    },
  ],

  achievements: [],
};
