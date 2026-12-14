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
import projectPlaceholder from '../assets/images/project-placeholder.svg';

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
    resumeUrl: '/resume-placeholder.pdf',
    resumeFileName: 'Devanshi-Agnihotri-Resume.pdf',
  },

  navigation: [
    { label: 'About', targetId: 'about' },
    { label: 'Skills', targetId: 'skills' },
    { label: 'Projects', targetId: 'projects' },
    { label: 'Experience', targetId: 'experience' },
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
      slug: 'project-one-placeholder',
      title: '[Project One Title]',
      shortDescription:
        '[Concise 1-2 sentence summary of the problem solved, your technical approach, and the outcome.]',
      fullDescription:
        '[Detailed breakdown for the dedicated project view: architecture choices, challenges solved, and key learnings.]',
      imageUrl: projectPlaceholder,
      imageAlt: 'Preview placeholder for [Project One Title]',
      technologies: ['React', 'CSS3', 'Node.js', 'Express'],
      githubUrl: 'https://github.com/your-username/project-one',
      liveUrl: 'https://your-project-one-demo.example.com',
      highlights: [
        '[Key technical achievement or metric placeholder #1]',
        '[Key technical achievement or metric placeholder #2]',
      ],
    },
    {
      slug: 'project-two-placeholder',
      title: '[Project Two Title]',
      shortDescription:
        '[Concise 1-2 sentence summary of another real project you built or plan to showcase.]',
      fullDescription:
        '[Detailed breakdown for the dedicated project view: frontend/backend structure and responsive design considerations.]',
      imageUrl: projectPlaceholder,
      imageAlt: 'Preview placeholder for [Project Two Title]',
      technologies: ['JavaScript', 'React Router', 'REST API'],
      githubUrl: 'https://github.com/your-username/project-two',
      liveUrl: 'https://your-project-two-demo.example.com',
      highlights: [
        '[Key technical achievement or metric placeholder #1]',
        '[Key technical achievement or metric placeholder #2]',
      ],
    },
    {
      slug: 'project-three-placeholder',
      title: '[Project Three Title]',
      shortDescription:
        '[Concise 1-2 sentence summary of your third featured project.]',
      fullDescription:
        '[Detailed breakdown for the dedicated project view: state management, accessibility, and deployment notes.]',
      imageUrl: projectPlaceholder,
      imageAlt: 'Preview placeholder for [Project Three Title]',
      technologies: ['HTML5', 'CSS3', 'JavaScript'],
      githubUrl: 'https://github.com/your-username/project-three',
      liveUrl: '',
      highlights: [
        '[Key technical achievement or metric placeholder #1]',
        '[Key technical achievement or metric placeholder #2]',
      ],
    },
  ],

  education: [
    {
      institution: '[University / College Name]',
      degree: '[Degree Name — e.g. B.Tech / B.Sc. in Computer Science]',
      period: '[Start Year — End Year]',
      score: '[GPA / Percentage — Optional]',
      details: '[Relevant coursework, clubs, or academic focus areas.]',
    },
  ],

  experience: [
    {
      role: '[Role / Internship Title]',
      organization: '[Company or Organization Name]',
      period: '[Month Year — Month Year]',
      location: '[City / Remote]',
      responsibilities: [
        '[Editable bullet 1: Describe a feature you built or bug you resolved.]',
        '[Editable bullet 2: Describe collaboration, testing, or performance work.]',
      ],
    },
  ],

  achievements: [
    {
      title: '[Certification or Achievement Title #1]',
      issuer: '[Issuing Organization or Event]',
      date: '[Month Year]',
      credentialUrl: 'https://example.com/credential-placeholder',
      summary: '[Brief note on what this credential or award recognizes.]',
    },
    {
      title: '[Certification or Achievement Title #2]',
      issuer: '[Issuing Organization or Event]',
      date: '[Month Year]',
      credentialUrl: '',
      summary: '[Brief note on what this credential or award recognizes.]',
    },
  ],
};
