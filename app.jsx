const { useState, useEffect, useRef } = window.React || (typeof React !== 'undefined' ? React : {});

/* ─── ZERO-404 EMBEDDED IMAGE & RESUME RESOLVER ─── */
function getImageSrc(path) {
  if (!path) return '';
  if (typeof window !== 'undefined' && window.PORTFOLIO_IMAGES) {
    if (window.PORTFOLIO_IMAGES[path]) return window.PORTFOLIO_IMAGES[path];
    const clean = path.startsWith('/') ? path.slice(1) : `/${path}`;
    if (window.PORTFOLIO_IMAGES[clean]) return window.PORTFOLIO_IMAGES[clean];
    const filename = path.split('/').pop();
    if (window.PORTFOLIO_IMAGES[filename]) return window.PORTFOLIO_IMAGES[filename];
  }
  return path;
}

function getDownloadImageSrc(path, downloadName) {
  if (!path) return '';
  if (/\.webp$/i.test(path)) {
    const ext = downloadName && /\.png$/i.test(downloadName) ? '.png' : '.jpg';
    return path.replace(/\.webp$/i, ext);
  }
  return getImageSrc(path);
}

function getResumePdfSrc() {
  return (typeof window !== 'undefined' && window.PORTFOLIO_RESUME_PDF) || '/resume.pdf';
}

/* ─── OFFICIAL AWS LOGO COMPONENT ─── */
function AwsLogo({ className = "w-5 h-5", white = true, style = {} }) {
  return (
    <svg 
      viewBox="0 0 128 128" 
      className={`inline-block shrink-0 ${className}`} 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      aria-label="AWS Logo"
    >
      <path 
        fill={white ? "#FFFFFF" : "#252F3E"} 
        d="M36.379 53.64c0 1.56.168 2.825.465 3.75.336.926.758 1.938 1.347 3.032.207.336.293.672.293.969 0 .418-.254.84-.8 1.261l-2.653 1.77c-.379.25-.758.379-1.093.379-.422 0-.844-.211-1.266-.59a13.28 13.28 0 0 1-1.516-1.98 34.153 34.153 0 0 1-1.304-2.485c-3.282 3.875-7.41 5.813-12.38 5.813-3.535 0-6.355-1.012-8.421-3.032-2.063-2.023-3.114-4.718-3.114-8.086 0-3.578 1.262-6.484 3.833-8.671 2.566-2.192 5.976-3.286 10.316-3.286 1.43 0 2.902.125 4.46.336 1.56.211 3.161.547 4.845.926v-3.074c0-3.2-.676-5.43-1.98-6.734C26.061 32.633 23.788 32 20.546 32c-1.473 0-2.988.168-4.547.547a33.416 33.416 0 0 0-4.547 1.433c-.676.293-1.18.461-1.473.547-.296.082-.507.125-.675.125-.59 0-.883-.422-.883-1.304v-2.063c0-.676.082-1.18.293-1.476.21-.293.59-.586 1.18-.883 1.472-.758 3.242-1.39 5.304-1.895 2.063-.547 4.254-.8 6.57-.8 5.008 0 8.672 1.136 11.032 3.41 2.316 2.273 3.492 5.726 3.492 10.359v13.64Zm-17.094 6.403c1.387 0 2.82-.254 4.336-.758 1.516-.508 2.863-1.433 4-2.695.672-.8 1.18-1.684 1.43-2.695.254-1.012.422-2.23.422-3.665v-1.765a34.401 34.401 0 0 0-3.871-.719 31.816 31.816 0 0 0-3.961-.25c-2.82 0-4.883.547-6.274 1.684-1.387 1.136-2.062 2.734-2.062 4.84 0 1.98.504 3.453 1.558 4.464 1.012 1.051 2.485 1.559 4.422 1.559Zm33.809 4.547c-.758 0-1.262-.125-1.598-.422-.34-.254-.633-.84-.887-1.64L40.715 29.98c-.25-.843-.38-1.39-.38-1.687 0-.672.337-1.05 1.013-1.05h4.125c.8 0 1.347.124 1.644.421.336.25.59.84.84 1.64l7.074 27.876 6.57-27.875c.208-.84.462-1.39.797-1.64.34-.255.93-.423 1.688-.423h3.367c.8 0 1.348.125 1.684.422.336.25.633.84.8 1.64l6.653 28.212 7.285-28.211c.25-.84.547-1.39.84-1.64.336-.255.887-.423 1.644-.423h3.914c.676 0 1.055.336 1.055 1.051 0 .21-.043.422-.086.676-.043.254-.125.59-.293 1.05L80.801 62.57c-.254.84-.547 1.387-.887 1.64-.336.255-.883.423-1.598.423h-3.62c-.801 0-1.348-.13-1.684-.422-.34-.297-.633-.844-.801-1.684l-6.527-27.16-6.485 27.117c-.21.844-.46 1.391-.8 1.684-.337.297-.926.422-1.684.422Zm54.105 1.137c-2.187 0-4.379-.254-6.484-.758-2.106-.504-3.746-1.055-4.84-1.684-.676-.379-1.137-.8-1.305-1.18a2.919 2.919 0 0 1-.254-1.18v-2.148c0-.882.336-1.304.97-1.304.25 0 .503.043.757.129.25.082.629.25 1.05.418a23.102 23.102 0 0 0 4.634 1.476c1.683.336 3.324.504 5.011.504 2.653 0 4.715-.465 6.145-1.39 1.433-.926 2.191-2.274 2.191-4 0-1.18-.379-2.145-1.136-2.946-.758-.8-2.192-1.516-4.254-2.191l-6.106-1.895c-3.074-.969-5.348-2.398-6.734-4.293-1.39-1.855-2.106-3.918-2.106-6.105 0-1.77.38-3.328 1.137-4.676a10.829 10.829 0 0 1 3.031-3.453c1.262-.965 2.696-1.684 4.38-2.188 1.683-.504 3.452-.715 5.304-.715.926 0 1.894.043 2.82.168.969.125 1.852.293 2.738.461.84.211 1.641.422 2.399.676.758.254 1.348.504 1.77.758.59.336 1.011.672 1.261 1.05.254.34.379.802.379 1.391v1.98c0 .884-.336 1.348-.969 1.348-.336 0-.883-.171-1.597-.507-2.403-1.094-5.098-1.641-8.086-1.641-2.399 0-4.293.379-5.598 1.18-1.309.797-1.98 2.02-1.98 3.746 0 1.18.421 2.191 1.261 2.988.844.8 2.403 1.602 4.633 2.316l5.98 1.895c3.032.969 5.22 2.316 6.524 4.043 1.305 1.727 1.938 3.707 1.938 5.895 0 1.812-.38 3.453-1.094 4.882-.758 1.434-1.77 2.696-3.074 3.707-1.305 1.051-2.864 1.809-4.672 2.36-1.895.586-3.875.883-6.024.883Zm0 0" 
      />
      <path 
        fill="#FF9900" 
        d="M118 73.348c-4.432.063-9.664 1.052-13.621 3.832-1.223.883-1.012 2.062.336 1.894 4.508-.547 14.44-1.726 16.21.547 1.77 2.23-1.976 11.62-3.663 15.79-.504 1.26.59 1.769 1.726.8 7.41-6.231 9.348-19.242 7.832-21.137-.757-.925-4.388-1.79-8.82-1.726zM1.63 75.859c-.927.116-1.347 1.236-.368 2.121 16.508 14.902 38.359 23.872 62.613 23.872 17.305 0 37.43-5.43 51.281-15.66 2.273-1.688.297-4.254-2.02-3.204-15.534 6.57-32.421 9.77-47.788 9.77-22.778 0-44.8-6.273-62.653-16.633-.39-.231-.755-.304-1.064-.266z" 
      />
    </svg>
  );
}

/* ─── SCROLL REVEAL HOOK ─── */
function useScrollReveal(ready, route) {
  useEffect(() => {
    if (!ready) return;
    const revealAll = () => {
      document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale, .timeline-card-wrapper, .education-milestone-item').forEach((el) => {
        el.classList.add('revealed');
      });
    };

    revealAll();
    const timer1 = setTimeout(revealAll, 50);
    const timer2 = setTimeout(revealAll, 200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [ready, route]);
}

/* ─── COMPREHENSIVE AUTHENTIC DATA SOURCES ─── */
const personalInfo = {
  name: 'Mohit Mundke',
  title: 'AI & Data Science Student · Google Student Ambassador · AWS SBG Leader · Aspiring Software Engineer',
  tagline: 'Building ideas into intelligent digital experiences and empowering student communities in the cloud.',
  headline: 'Exploring technology, cloud computing, crafting software, and empowering student communities.',
  description: "I'm passionate about exploring technology, cloud computing, building meaningful digital experiences, and turning ambitious ideas into real-world solutions through software and community innovation.",
  location: 'Pune, Maharashtra, India',
  phone: '+91 9767969701',
  email: 'mohitmundke20@gmail.com',
  availability: 'Open to Opportunities',
  languages: ['English', 'Hindi', 'Marathi'],
  social: {
    linkedin: 'https://www.linkedin.com/in/mohit-mundke-239439352',
    github: 'https://github.com/mohitmundke',
    instagram: 'https://www.instagram.com/w3b.m0hit',
    whatsapp: 'https://wa.me/919767969701?text=Hi%20Mohit,%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect!'
  }
};

const navItems = [
  { id: '/', label: 'Home' },
  { id: '/about', label: 'About' },
  { id: '/skills', label: 'Skills' },
  { id: '/experience', label: 'Experience' },
  { id: '/aws-journey', label: 'AWS Journey', shortLabel: 'AWS', isAws: true },
  { id: '/projects', label: 'Projects' },
  { id: '/education', label: 'Education' },
  { id: '/achievements', label: 'Achievements', shortLabel: 'Awards' },
  { id: '/gallery', label: 'Gallery' },
  { id: '/contact', label: 'Contact' },
];

const statsData = [
  {
    icon: '🚀',
    value: '2+',
    label: 'Projects',
    desc: 'Built & shipped',
    color: 'purple',
    route: '/projects'
  },
  {
    icon: '🏆',
    value: '2+',
    label: 'Hackathons',
    desc: 'Participated & competed',
    color: 'amber',
    route: '/gallery'
  },
  {
    icon: '🎓',
    value: 'GID 5314',
    label: 'Google Ambassador',
    desc: 'Silver Badge Leader',
    color: 'blue',
    route: '/gallery'
  },
  {
    isAws: true,
    icon: 'aws',
    value: 'AY 26–27',
    label: 'AWS SBG Leader',
    desc: 'DYPCOEI Pune Chapter',
    color: 'aws',
    route: '/aws-journey'
  },
  {
    icon: '</>',
    value: '10+',
    label: 'Technologies',
    desc: 'Continuous learning',
    color: 'cyan',
    route: '/skills'
  }
];

const coreBeliefs = [
  {
    icon: '💡',
    title: 'Purpose-Driven Software',
    desc: 'Technology is at its finest when it solves real human friction, increases wellness, and simplifies complex workflows.'
  },
  {
    icon: '🤝',
    title: 'Community Empowerment',
    desc: 'True engineering leadership is about lifting peers, sharing knowledge openly, and fostering collaborative developer ecosystems.'
  },
  {
    icon: '⚡',
    title: 'Adaptive Curiosity',
    desc: 'The tech landscape evolves rapidly. Embracing AI fundamentals and staying curious is how we build future-ready solutions.'
  }
];

const skillCategories = [
  {
    id: 'programming',
    title: 'Programming Languages',
    desc: 'Core languages for algorithmic thinking, system development, and data workflows.',
    skills: [
      { name: 'Python', tag: 'AI, ML, Backend & Scripting', level: 'Advanced', icon: '🐍' },
      { name: 'Java', tag: 'OOP & Application Logic', level: 'Intermediate', icon: '☕' },
      { name: 'C / C++', tag: 'System Fundamentals & DSA', level: 'Intermediate', icon: '⚡' },
      { name: 'JavaScript (ES6+)', tag: 'Modern Web & Async', level: 'Proficient', icon: '📜' }
    ]
  },
  {
    id: 'web',
    title: 'Web Development',
    desc: 'Modern frontend & full-stack technologies for interactive user interfaces.',
    skills: [
      { name: 'HTML5 & CSS3', tag: 'Semantic Layouts & Styling', level: 'Advanced', icon: '🌐' },
      { name: 'Tailwind CSS', tag: 'Utility-First Modern Design', level: 'Advanced', icon: '🎨' },
      { name: 'React', tag: 'Component Architecture & Hooks', level: 'Proficient', icon: '⚛️' },
      { name: 'REST APIs', tag: 'Client-Server Communication', level: 'Proficient', icon: '🔌' }
    ]
  },
  {
    id: 'ai-data',
    title: 'AI & Data Science',
    desc: 'Intelligent models, generative AI integrations, and exploratory data analysis.',
    skills: [
      { name: 'Artificial Intelligence', tag: 'Foundations & Architecture', level: 'Specialization', icon: '🧠' },
      { name: 'Machine Learning', tag: 'Supervised/Unsupervised Basics', level: 'Intermediate', icon: '📈' },
      { name: 'Data Science & Analytics', tag: 'Insights, EDA & Statistics', level: 'Proficient', icon: '📊' },
      { name: 'Google Gemini AI', tag: 'GenAI & Prompt Engineering', level: 'Advanced', icon: '✨' }
    ]
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    desc: 'Essential developer tools, version control, and cloud developer platforms.',
    skills: [
      { name: 'Git & GitHub', tag: 'Version Control & Open Source', level: 'Advanced', icon: '🐙' },
      { name: 'VS Code', tag: 'Primary Development Environment', level: 'Advanced', icon: '💻' },
      { name: 'Google Tech Tools', tag: 'Workspace & AI Developer Tools', level: 'Advanced', icon: '🛠️' },
      { name: 'AI Developer Utilities', tag: 'Workflow Acceleration', level: 'Proficient', icon: '⚡' }
    ]
  },
  {
    id: 'leadership',
    title: 'Professional & Leadership Skills',
    desc: 'Community building, public speaking, team coordination, and event execution.',
    skills: [
      { name: 'Leadership', tag: 'Google Ambassador & Community Lead', level: 'Key Strength', icon: '🏆' },
      { name: 'Public Speaking', tag: 'Technical Sessions & Workshops', level: 'Key Strength', icon: '🎤' },
      { name: 'Event Management', tag: 'Fund My Crazy, Glow-up Night', level: 'Proven Track Record', icon: '📅' },
      { name: 'Community Building', tag: 'Peer Mentoring & Tech Advocacy', level: 'Passion', icon: '🤝' },
      { name: 'Teamwork & Problem Solving', tag: 'Collaborative Engineering', level: 'Core Quality', icon: '🧩' }
    ]
  },
  {
    id: 'cloud',
    title: 'Cloud Computing & AWS',
    desc: 'Foundational cloud concepts, core AWS services, and distributed architectures.',
    skills: [
      { name: 'AWS Cloud Fundamentals', tag: 'Global Infrastructure & Virtualization', level: 'Intermediate', icon: '☁️' },
      { name: 'Amazon EC2 & S3', tag: 'Compute & Scalable Object Storage', level: 'Hands-on', icon: '📦' },
      { name: 'AWS IAM & Security', tag: 'Access Management & Policies', level: 'Hands-on', icon: '🔐' },
      { name: 'AWS Lambda & Serverless', tag: 'Event-Driven Functions', level: 'Learning', icon: '⚡' },
      { name: 'Cloud Architecture Basics', tag: 'High Availability & Fault Tolerance', level: 'Foundational', icon: '🏛️' }
    ]
  }
];

const experienceData = [
  {
    role: 'Student Builder Group Leader',
    company: 'AWS Student Builder Group, DYPCOEI',
    period: 'AY 2026–2027 · Active',
    type: 'Leadership & Technical Community',
    badge: 'Student Builder Leader',
    badgeColor: 'amber',
    icon: 'aws',
    isAws: true,
    description: 'Leading a student-driven technical community focused on AWS, cloud computing, and AI innovation at Dr. D. Y. Patil College of Engineering & Innovation, Pune. Establishing roadmaps, coordinating core team operations, and organizing hands-on builder activities.',
    responsibilities: [
      'Established the AWS Student Builder Group chapter at DYPCOEI under the Department of AI & Data Science.',
      'Leading the 5-division core team (Events, Marketing, Technical, Multimedia, Documentation) and drafting technical roadmaps.',
      'Organizing student workshops, cloud certification sprints, architectural labs, and collaborative hackathons.',
      'Liaising with faculty advisors (Mr. Suraj Bhoite, Dr. Dipannita Mondal, Dr. Shweta Banait Ma’am) to build a sustainable engineering community.'
    ],
    skills: ['AWS Fundamentals', 'Community Leadership', 'Cloud Architecture', 'Core Team Governance', 'Technical Workshops', 'Peer Mentoring'],
    ctaRoute: '/aws-journey',
    ctaText: 'Explore Dedicated AWS Journey →'
  },
  {
    role: 'Google Student Ambassador (GID: 5314)',
    company: 'Google',
    period: 'May 2026 – Present',
    type: 'Leadership & Community Advocacy',
    badge: 'Silver Badge Ambassador (The Navigator)',
    badgeColor: 'blue',
    icon: '🏆',
    description: 'Leading technology awareness initiatives, organizing campus technical sessions on Google Gemini AI and modern developer tools, and driving student engagement through collaborative workshops.',
    responsibilities: [
      'Spearheaded impactful campus initiatives including "Fund My Crazy" and "Career Glow-up Night".',
      'Conducted hands-on student sessions exploring Google Gemini AI applications and prompt engineering.',
      'Represented the campus developer community to empower peers with modern technical skills.'
    ],
    skills: ['Community Leadership', 'Google Gemini AI', 'Public Speaking', 'Event Execution', 'Developer Advocacy']
  },
  {
    role: 'Full Stack Development Intern',
    company: 'Thiranex',
    period: 'Internship',
    type: 'Technical Internship',
    badge: 'Applied Engineering',
    badgeColor: 'cyan',
    icon: '💻',
    description: 'Collaborated on frontend and backend web architecture, applied practical debugging and component lifecycle best practices, and gained real-world software development lifecycle exposure.',
    responsibilities: [
      'Assisted in building responsive frontend components using modern JavaScript and CSS frameworks.',
      'Engaged with full-stack codebases, API integrations, and code reviews under senior engineering guidance.',
      'Deepened practical understanding of modern web performance and responsive design standards.'
    ],
    skills: ['React', 'JavaScript', 'HTML5/CSS3', 'REST APIs', 'Git', 'Agile Workflow']
  },
  {
    role: 'Active Member & Community Contributor',
    company: 'BRAIN Community',
    period: 'Active',
    type: 'Peer Network & Tech Growth',
    badge: 'Peer Collaboration',
    badgeColor: 'purple',
    icon: '🧠',
    description: 'Participating in collaborative tech discussions, sharing project knowledge, exploring AI/ML trends with fellow engineering peers, and supporting campus developer events.',
    responsibilities: [
      'Collaborated on hackathon ideations and peer code review sessions.',
      'Contributed insights on AI data pipelines and emerging software frameworks.'
    ],
    skills: ['Collaborative Ideation', 'AI/ML Discussions', 'Peer Mentoring', 'Technical Networking']
  }
];

const projectsData = [
  {
    id: 'cinematic-portal',
    name: 'MONOLITH. // Cinematic Portal Landing Page',
    category: 'Kinetic Editorial Audio & Physical Archive',
    badge1: 'INTERACTIVE SCROLL & PHYSICAL DECK',
    badge2: '⭐ EDITORIAL SHOWCASE',
    featured: true,
    tagline: 'High-end scroll-driven portal with splitting wordmark, tactile throwable release-card deck, and minimal artist roster.',
    description: 'A dark editorial landing page built with custom scroll-linked portal physics, 60fps rAF orchestration, throwable card deck with pointer capture, and responsive typography.',
    purpose: 'To deliver a high-fashion, award-style digital editorial experience for a boutique record label and physical edition archive.',
    targetUsers: 'Creative directors, audiophiles, collectors, and digital design enthusiasts.',
    problem: 'Conventional marketing websites rely on generic grid templates and lack tactile, physical delight.',
    solution: 'Engineered an original portal interaction where two monolithic panels slide apart to uncover a full-bleed photograph while the wordmark splits and tightens tracking, complemented by a throwable vinyl release-card deck.',
    technologies: ['Syne Display Font', 'Sora Body Font', 'Vanilla JS (ES6+)', 'Pointer Capture API', 'IntersectionObserver', 'requestAnimationFrame', 'Tailwind CSS'],
    liveUrl: '/portal/',
    githubUrl: 'https://github.com/mohitmundke',
    hasLiveDemo: true,
    visualIcon: '◈',
    visualHighlight: 'Reversible Scroll Portal · Throwable Deck · Minimalist Roster',
    highlights: [
      'Signature portal stage parting on scroll to reveal full-bleed architectural photograph',
      'Wordmark expansion, letter-spacing tightening, and bidirectional half translation',
      'Tactile throwable release sleeve card deck with pointer capture and keyboard navigation',
      'Minimalist hairline artist roster and responsive physical release calendar'
    ]
  },
  {
    id: 'focusnext',
    name: 'Wellness Healthcare (FocusNext)',
    category: 'Remote Worker Wellness Platform · AI & Full-Stack',
    badge1: 'AI & FULL-STACK PROJECT',
    badge2: '⭐ FEATURED PROJECT',
    featured: true,
    tagline: 'Intelligent digital wellness and posture assistance for engineers and remote workers.',
    description: 'A comprehensive wellness healthcare platform engineered to combat digital eye fatigue, posture strain, and burnout during prolonged coding and screen sessions.',
    purpose: 'To help developers, students, and remote workers maintain physical wellbeing and mental clarity during intensive screen workflows.',
    targetUsers: 'Software engineers, AI developers, students, and digital creators working long hours.',
    problem: 'Remote engineers and students spend 10+ continuous hours in front of screens, leading to computer vision syndrome, ergonomic posture degradation, and severe mental burnout.',
    solution: 'FocusNext implements an intelligent 20-20-20 micro-break scheduler, ergonomic posture suggestions, hydration prompts, and wellness analytics to maintain peak energy and focus.',
    technologies: ['React', 'Tailwind CSS', 'Python', 'FastAPI', 'Web Audio APIs', 'Local Storage State'],
    liveUrl: 'https://github.com/mohitmundke',
    githubUrl: 'https://github.com/mohitmundke',
    hasLiveDemo: true,
    visualIcon: '🧘‍♂️',
    visualHighlight: 'Full-Stack Architecture · Remote Worker Wellness Focus',
    highlights: [
      'Automated 20-20-20 ergonomic screen fatigue reminder system',
      'Micro-break breathing and posture guidance modules',
      'Clean glassmorphism dashboard with real-time session tracking',
      'Zero-friction offline-first responsive web architecture'
    ]
  },
  {
    id: 'soilosync',
    name: 'soilOsync',
    category: 'Smart Agriculture / IoT / Sustainability',
    badge1: 'SMART AGRICULTURE & IOT',
    badge2: '🌱 IOT & AI PLATFORM',
    featured: true,
    tagline: 'Smart soil monitoring solution designed to bring real-time soil insights into agriculture.',
    description: 'soilOsync is a smart soil monitoring solution designed to help monitor and understand soil conditions through technology. The project focuses on making agricultural data more accessible and useful, helping users track important soil-related parameters and make better-informed decisions.',
    shortDescription: 'A smart soil monitoring platform designed to provide real-time soil insights and support technology-driven decision-making in agriculture.',
    purpose: 'To empower farmers, agricultural researchers, and growers with real-time soil condition data and technology-driven insights for optimal crop health and sustainable irrigation.',
    targetUsers: 'Farmers, agronomists, precision agriculture practitioners, and sustainable farming communities.',
    problem: 'Traditional agriculture often relies on manual estimation or delayed soil testing for moisture, temperature, and nutrient levels, leading to improper irrigation, degraded soil health, and suboptimal crop yields.',
    solution: 'soilOsync provides a real-time smart soil monitoring platform integrating telemetry data tracking, intuitive analytics dashboards, and an intelligent AI Agricultural Assistant powered by Google Gemini.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Radix UI', 'Google Gemini AI', 'IoT Data Architecture'],
    liveUrl: 'https://github.com/mohitmundke/soilOsync',
    githubUrl: 'https://github.com/mohitmundke/soilOsync',
    hasLiveDemo: true,
    visualIcon: '🌱',
    visualHighlight: 'Real-Time Soil Telemetry · AI Agricultural Assistant · Precision Analytics',
    highlights: [
      'Real-time soil parameter tracking (moisture, temperature, and soil condition metrics)',
      'Integrated AI Agricultural Assistant powered by Google Gemini API',
      'Modern responsive dashboard built with React, Vite, TypeScript, and Radix UI / Tailwind CSS',
      'Data-driven decision support for precision irrigation and sustainable cultivation'
    ]
  },
  {
    id: 'portfolio',
    name: 'Personal Portfolio & GenAI Assistant',
    category: 'Modern Web & Interactive Experience',
    badge1: 'INTERACTIVE WEB & AI',
    badge2: '⭐ PERSONAL BRANDING',
    featured: false,
    tagline: 'High-performance interactive digital portfolio with Recruiter Mode and intelligent Q&A.',
    description: 'Designed and built from the ground up featuring futuristic bento grid architecture, Recruiter View Mode, dynamic project presentation, and client-side conversational AI assistant.',
    purpose: 'To provide recruiters and collaborators with an engaging, interactive window into Mohit’s engineering skills, leadership, and verified credentials.',
    targetUsers: 'Technical recruiters, engineering hiring managers, and student tech community collaborators.',
    problem: 'Traditional static PDF resumes fail to convey personality, dynamic technical depth, leadership initiatives, and real-time interactive capabilities.',
    solution: 'Engineered a dark futuristic web portal featuring Recruiter View mode, smooth motion systems, client-side conversational AI assistant, and direct email delivery.',
    technologies: ['React 18', 'Tailwind CSS', 'JavaScript (ES6+)', 'Babel Standalone', 'Canvas Particles', 'FormSubmit API'],
    liveUrl: '#/',
    githubUrl: 'https://github.com/mohitmundke',
    hasLiveDemo: true,
    visualIcon: '🚀',
    visualHighlight: 'Interactive Client-Side Architecture · GenAI Knowledge Base',
    highlights: [
      'One-click Recruiter View mode for fast executive candidate evaluation',
      'Direct email delivery pipeline wired to mohitmundke20@gmail.com',
      'Client-side knowledge base AI assistant widget',
      'Performance-optimized zero-build client delivery'
    ]
  }
];

/* ─── 4 DETAILED EDUCATION MILESTONES WITH RICH METADATA ─── */
const educationMilestones = [
  {
    id: 'milestone-1',
    num: '01',
    label: 'PRIMARY EDUCATION',
    institution: 'Balkavi Thombare Primary School',
    period: '1st – 7th Standard',
    program: 'Foundational Primary Education',
    position: 'left',
    icon: '🎒',
    accentColor: 'purple',
    accentGradient: 'from-purple-600/20 via-violet-600/10 to-transparent',
    borderGlow: 'border-purple-500/30',
    description: "The genesis of Mohit's academic journey — where natural curiosity, foundational problem-solving, discipline, and an early love for mathematics and sciences took root.",
    tags: ['Foundational Learning', 'Early Curiosity', 'Mathematics & Logic', 'Academic Roots']
  },
  {
    id: 'milestone-2',
    num: '02',
    label: 'SECONDARY EDUCATION',
    institution: 'Sarajai Kude Madhyamik Vidyalay, Dharangaon',
    period: '8th – 10th Standard',
    program: 'Secondary School Certificate (SSC)',
    highlight: 'SSC — 87.00%',
    position: 'right',
    icon: '🏫',
    accentColor: 'violet',
    accentGradient: 'from-violet-600/20 via-blue-600/10 to-transparent',
    borderGlow: 'border-violet-500/30',
    description: "A defining period of academic acceleration, focused discipline, and building a rigorous analytical foundation. Graduated with distinction (87.00%) with active participation in science exhibitions and school co-curriculars.",
    tags: ['Academic Distinction (87%)', 'Analytical Mindset', 'Science & Geometry', 'Discipline']
  },
  {
    id: 'milestone-3',
    num: '03',
    label: 'HIGHER SECONDARY EDUCATION',
    institution: "P. R. High School Society's Arts, Commerce and Science College, Dharangaon",
    period: '11th – 12th Standard',
    program: 'Higher Secondary Certificate (HSC) · Science Stream',
    highlight: 'HSC — 77.50%',
    position: 'left',
    icon: '📚',
    accentColor: 'blue',
    accentGradient: 'from-blue-600/20 via-cyan-600/10 to-transparent',
    borderGlow: 'border-blue-500/30',
    description: "Deep exploration of foundational sciences, advanced calculus, physics principles, and computer science fundamentals. Cultivated a passion for computational logic that cemented the path toward Computer Science Engineering.",
    tags: ['HSC Science (77.50%)', 'Advanced Mathematics', 'Physics & Logic', 'Engineering Preparation']
  },
  {
    id: 'milestone-4',
    num: '04',
    label: 'CURRENT JOURNEY',
    institution: 'Dr. D. Y. Patil College of Engineering and Innovation, Pune',
    period: '2025 – 2029 (Undergraduate)',
    program: 'B.Tech — Artificial Intelligence & Data Science',
    isCurrent: true,
    highlight: 'Present / Current',
    position: 'right',
    icon: '🎓',
    accentColor: 'cyan',
    accentGradient: 'from-cyan-500/25 via-blue-600/15 to-transparent',
    borderGlow: 'border-cyan-500/40',
    description: "Currently pursuing undergraduate engineering specializing in AI & Data Science. Immersed in machine learning foundations, algorithms, modern full-stack development, Google Gemini AI integrations, and leading campus tech developer initiatives as a Google Student Ambassador.",
    tags: ['AI & Data Science', 'Machine Learning', 'Full-Stack Software', 'Google Ambassador', 'Algorithms & DSA']
  }
];

const achievementsData = [
  {
    id: 'aws-sbg-leader',
    title: 'Student Builder Group Leader (AY 2026–27)',
    issuer: 'AWS Student Builder Group · DYPCOEI Pune',
    type: 'Community Leadership Milestone',
    category: 'aws',
    isAws: true,
    icon: 'aws',
    year: 'AY 2026–27',
    color: 'amber',
    badgeText: 'AWS Chapter Leader ✓',
    desc: 'Appointed as Student Builder Group Leader at Dr. D. Y. Patil College of Engineering & Innovation, Pune under Department of AI & Data Science. Spearheading campus cloud adoption, technical initiatives, and 5-division core team governance.',
    highlights: ['Chapter Inception', '5-Division Governance', 'DYPCOEI Pune'],
    ctaLink: '/aws-journey',
    ctaText: 'Explore AWS Hub'
  },
  {
    id: 'aws-ml-ai',
    title: 'Fundamentals of Machine Learning and Artificial Intelligence',
    issuer: 'AWS Training & Certification',
    type: 'Official Technical Credential',
    category: 'aws',
    isAws: true,
    icon: 'aws',
    year: 'Verified Credential',
    color: 'amber',
    badgeText: 'AWS Certified Learning ✓',
    desc: 'Official technical completion credential validating foundational competencies in machine learning pipelines, deep learning algorithms, AI architectures, data preprocessing, and Amazon Web Services cloud AI services.',
    highlights: ['Machine Learning Pipelines', 'Cloud AI Services', 'Deep Learning'],
    hasCertificate: true,
    certificateImage: '/images/aws-ml-ai-certificate.webp',
    ctaLink: '/aws-journey',
    ctaText: 'View in AWS Hub'
  },
  {
    id: 'aws-skill-builder',
    title: 'AWS Skill Builder Learning Pathways & Cloud Foundations',
    issuer: 'AWS Skill Builder · Amazon Web Services',
    type: 'Digital Learning Credential',
    category: 'aws',
    isAws: true,
    icon: 'aws',
    year: 'Continuous Learning',
    color: 'amber',
    badgeText: 'Skill Builder Track ✓',
    desc: 'Continuous engagement with AWS Skill Builder curriculums, completing foundational learning tracks covering AWS Global Infrastructure (Regions, AZs, Edge Locations), Amazon EC2 compute, S3 scalable storage, IAM access control, and AWS Cloud Security.',
    highlights: ['AWS Global Infrastructure', 'EC2 & S3 Primitives', 'IAM & Cloud Security'],
    ctaLink: '/aws-journey',
    ctaText: 'Explore Cloud Path'
  },
  {
    id: 'aws-chapter-charter',
    title: 'Established AWS SBG Chapter Charter & 5-Division Core Team',
    issuer: 'AWS Student Builder Group · DYPCOEI',
    type: 'Institutional Leadership Milestone',
    category: 'aws',
    isAws: true,
    icon: 'aws',
    year: 'AY 2026–27',
    color: 'amber',
    badgeText: 'Institutional Milestone ✓',
    desc: 'Architected the formal chapter blueprint and community charter at DYPCOEI Pune. Established and directing 5 core divisions (Technical, Events, Marketing, Multimedia, Documentation) uniting 15+ student leaders.',
    highlights: ['15+ Core Student Leaders', '5 Specialized Divisions', 'Structured Roadmaps'],
    ctaLink: '/aws-journey',
    ctaText: 'View 5-Division Team'
  },
  {
    id: 'aws-hands-on-curriculum',
    title: 'AWS Cloud & AI Hands-On Workshop Curriculum Design',
    issuer: 'AWS Student Builder Group · Technical Wing',
    type: 'Technical Initiative Milestone',
    category: 'aws',
    isAws: true,
    icon: 'aws',
    year: 'Active Roadmap',
    color: 'amber',
    badgeText: 'Builder Milestone ✓',
    desc: 'Authored practical, terminal-first curriculum roadmaps bridging AWS Cloud infrastructure with Google Gemini AI and applied machine learning for 200+ undergraduate peers across campus.',
    highlights: ['Terminal-First Labs', 'Cloud + GenAI Integrations', 'Peer Roadmaps'],
    ctaLink: '/aws-journey',
    ctaText: 'View Workshops'
  },
  {
    id: 'gsa-silver-badge',
    title: 'Google Student Ambassador (Silver Badge — The Navigator)',
    issuer: 'Google',
    type: 'Leadership Milestone',
    category: 'google',
    isGoogle: true,
    icon: '🏆',
    year: '2026',
    color: 'blue',
    badgeText: 'Official GSA Silver Badge',
    desc: 'Awarded the official GSA Silver Badge — "The Navigator" (GID: 5314) for driving impactful AI awareness initiatives, campus tech community leadership, and guiding peers in AI innovation.',
    highlights: ['GID: 5314', 'The Navigator', 'AI Campus Community'],
    ctaLink: '/gallery',
    ctaText: 'View in Gallery'
  },
  {
    id: 'google-cybersecurity',
    title: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google',
    type: 'Professional Certification',
    category: 'certification',
    isGoogle: true,
    icon: '🛡️',
    year: 'Verified',
    color: 'cyan',
    badgeText: 'Google Certified ✓',
    desc: 'Comprehensive training in cybersecurity foundations, threat detection, network security, Linux command line, SQL, and security operations.',
    highlights: ['Threat Detection', 'Network Security', 'Linux & SQL']
  },
  {
    id: 'google-data-analytics',
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google',
    type: 'Professional Certification',
    category: 'certification',
    isGoogle: true,
    icon: '📊',
    year: 'Verified',
    color: 'blue',
    badgeText: 'Google Certified ✓',
    desc: 'Rigorous credential covering data cleaning, analysis, SQL, visualization, R programming, and data-driven problem solving.',
    highlights: ['Data Cleaning', 'SQL & R Programming', 'Tableau Dashboards']
  },
  {
    id: 'team-gemini-600',
    title: 'Team Gemini Explorer — 600 Points Milestone',
    issuer: 'Google Student Ambassadors · Team Gemini',
    type: 'Leadership Milestone',
    category: 'google',
    isGoogle: true,
    icon: '🚀',
    year: '2026',
    color: 'blue',
    badgeText: '600 Points Achieved ✓',
    desc: 'Completed 600 points milestone over 5 months of active ambassadorship (GID: 5314), unlocking official Team Gemini Bronze Explorer rewards.',
    highlights: ['600 Points Unlocked', 'Team Gemini Rewards', 'Campus Evangelism'],
    ctaLink: '/gallery',
    ctaText: 'View Milestone'
  },
  {
    id: 'gsa-contributor-reward',
    title: 'GSA Contributor Reward — First Earned Milestone',
    issuer: 'Google Student Ambassadors (India)',
    type: 'Contributor Recognition',
    category: 'google',
    isGoogle: true,
    icon: '🎁',
    year: '2026',
    color: 'emerald',
    badgeText: 'Official GSA Reward ✓',
    desc: 'Awarded Amazon Pay contributor gift card in recognition of active leadership, event execution, and community participation as a Google Student Ambassador (GID: 5314).',
    highlights: ['First Earned Milestone', 'Contributor Award', 'Event Execution'],
    ctaLink: '/gallery',
    ctaText: 'View Award'
  },
  {
    id: 'campus-tech-contributor',
    title: 'Campus Technical Contributor',
    issuer: 'DYPCOEI Pune',
    type: 'Community Honor',
    category: 'leadership',
    icon: '🌟',
    year: 'Active',
    color: 'purple',
    badgeText: 'Campus Recognition',
    desc: 'Recognized for active participation in college developer initiatives, AI workshops, hackathon organizing, and peer academic mentoring.',
    highlights: ['Developer Initiatives', 'Hackathons', 'Peer Mentoring']
  }
];

/* ─── DEDICATED AWS JOURNEY & COMMUNITY BUILDER DATASETS ─── */
const awsLeadershipInfo = {
  role: 'Student Builder Group Leader',
  community: 'AWS Student Builder Group, DYPCOEI',
  academicYear: '2026–2027',
  institution: 'Dr. D. Y. Patil College of Engineering & Innovation, Pune',
  department: 'Department of Artificial Intelligence & Data Science',
  tagline: 'Building, Leading, and Innovating in the Cloud.',
  mission: 'Empowering student developers to transition from passive theory to hands-on cloud architecture, AI integration, and collaborative engineering.',
  disclaimer: 'Student Community Leadership Role — An independent student-led technical chapter at DYPCOEI Pune. Not corporate AWS employment or an official corporate spokesperson role.',
  pillars: [
    { icon: '☁️', title: 'AWS & Cloud Education', desc: 'Demystifying cloud infrastructure, security fundamentals, and distributed systems for undergraduate students.' },
    { icon: '🛠️', title: 'Hands-On Technical Learning', desc: 'Prioritizing live terminal sessions, console deployments, and architectural labs over passive slides.' },
    { icon: '🧠', title: 'AI & Cloud Innovation', desc: 'Bridging generative AI models, machine learning workflows, and scalable cloud backends.' },
    { icon: '🤝', title: 'Collaborative Student Building', desc: 'Encouraging interdisciplinary student teams to turn ambitious software ideas into deployed products.' },
    { icon: '📅', title: 'Workshops & Learning Sprints', desc: 'Curating regular hands-on bootcamps, architecture review sessions, and certification guidance sprints.' },
    { icon: '🌱', title: 'Peer Mentorship Culture', desc: 'Fostering an inclusive, open culture where senior students mentor juniors and share practical engineering practices.' }
  ],
  responsibilities: [
    'Established the AWS Student Builder Group chapter charter at DYPCOEI under Department of AI & Data Science.',
    'Directing and coordinating the 5-division core team (Events, Marketing, Technical, Multimedia, Documentation).',
    'Serving as primary liaison between student developers and college faculty leadership.',
    'Designing technical learning roadmaps, hands-on lab curriculums, and campus hackathon proposals.',
    'Fostering peer participation, hands-on cloud adoption, and a sustainable student engineering culture.'
  ],
  facultyAdvisors: [
    { name: 'Mr. Suraj Bhoite', title: 'Faculty Coordinator', dept: 'Department of AI & Data Science' },
    { name: 'Dr. Dipannita Mondal', title: 'AWS Academy Educator', dept: 'Faculty Advisor & Mentor' },
    { name: 'Dr. Shweta Banait Ma’am', title: 'Faculty Coordinator', dept: 'Department of AI & Data Science' }
  ]
};

const awsProgressionTimeline = [
  {
    phase: '01',
    id: 'discover',
    title: 'Discovering AWS & Cloud Infrastructure',
    subtitle: 'Virtualization, Global Architecture & Fundamental Concepts',
    period: 'Foundation Phase',
    status: 'Completed',
    statusBadge: 'COMPLETED',
    statusColor: 'emerald',
    icon: '🌐',
    desc: 'Began exploring cloud primitives: AWS Global Infrastructure (Regions, Availability Zones, Edge Locations), virtualization models, compute instances, scalable object storage, and cloud security boundaries.',
    tags: ['Global Infrastructure', 'Regions & AZs', 'Cloud Primitives', 'Virtualization']
  },
  {
    phase: '02',
    id: 'skills',
    title: 'Developing Applied Cloud & Technical Skills',
    subtitle: 'Hands-On Service Exploration & AWS Machine Learning Certification',
    period: 'Skill Building Phase',
    status: 'Completed',
    statusBadge: 'COMPLETED',
    statusColor: 'emerald',
    icon: '📜',
    desc: 'Completed official "Fundamentals of Machine Learning and Artificial Intelligence" from AWS Training & Certification. Gained practical experience configuring Amazon S3 buckets, EC2 compute instances, and IAM security policies.',
    tags: ['AWS ML & AI', 'Amazon S3', 'Amazon EC2', 'AWS IAM', 'Python Boto3']
  },
  {
    phase: '03',
    id: 'ecosystem',
    title: 'Engaging with the AWS Student Ecosystem',
    subtitle: 'Academic Mentorship & Community Networking',
    period: 'Ecosystem Immersion',
    status: 'Completed',
    statusBadge: 'COMPLETED',
    statusColor: 'emerald',
    icon: '🤝',
    desc: 'Connected with AWS Academy educators and departmental mentors at DYPCOEI. Explored AWS Skill Builder curriculums, cloud practitioner learning pathways, and modern developer documentation.',
    tags: ['AWS Academy', 'AWS Skill Builder', 'Faculty Mentorship', 'Student Community']
  },
  {
    phase: '04',
    id: 'responsibility',
    title: 'Assuming Community Responsibility',
    subtitle: 'Identifying Campus Needs & Drafting the Group Charter',
    period: 'Leadership Inception',
    status: 'Completed',
    statusBadge: 'COMPLETED',
    statusColor: 'emerald',
    icon: '💡',
    desc: 'Recognized that while students study computer science theory, few gain hands-on cloud deployment experience. Pitched and drafted the community charter for a student-led builder community at DYPCOEI.',
    tags: ['Community Charter', 'Student Empowerment', 'Needs Assessment', 'Leadership Initiative']
  },
  {
    phase: '05',
    id: 'establishment',
    title: 'Establishing AWS Student Builder Group at DYPCOEI',
    subtitle: 'Official Campus Technical Community Inception',
    period: 'AY 2026–2027 · Milestone',
    status: 'Completed',
    statusBadge: 'ESTABLISHED',
    statusColor: 'emerald',
    icon: '🏛️',
    desc: 'Officially established the AWS Student Builder Group at Dr. D. Y. Patil College of Engineering & Innovation, Pune, under the Department of Artificial Intelligence & Data Science with faculty advisory endorsement.',
    tags: ['DYPCOEI Pune', 'AI & DS Dept', 'Student Builder Group', 'Academic Year 2026-27']
  },
  {
    phase: '06',
    id: 'team',
    title: 'Structuring & Leading the Core Team',
    subtitle: '5 Functional Leadership Divisions & Operational Framework',
    period: 'Active Operations',
    status: 'Ongoing',
    statusBadge: 'ACTIVE & ONGOING',
    statusColor: 'amber',
    icon: '👥',
    desc: 'Structured the 5 core leadership positions (Events, Marketing, Technical, Multimedia, Documentation) with dedicated student heads. Established collaborative workflows, meeting schedules, and technical agendas.',
    tags: ['Core Team Leadership', 'Operations Management', 'Cross-Disciplinary Team', 'Calendar Planning']
  },
  {
    phase: '07',
    id: 'initiatives',
    title: 'Workshops, Learning Sprints & Hackathons',
    subtitle: 'Hands-on Cloud Labs, Architecture Challenges & Peer Learning',
    period: 'Execution & Future Roadmaps',
    status: 'Ongoing & Planned',
    statusBadge: 'PLANNED & ROLLING',
    statusColor: 'cyan',
    icon: '🚀',
    desc: 'Orchestrating practical hands-on workshops, cloud certification guidance sprints, collaborative architecture challenges, and student hackathons as they take place throughout the academic year.',
    tags: ['Cloud Bootcamps', 'Hackathons', 'Architecture Labs', 'Certification Sprints']
  }
];

const awsCoreTeamMembers = [
  {
    role: 'STUDENT BUILDER GROUP LEADER',
    position: 'Student Builder Group Leader',
    name: 'Mohit Mundke',
    academicYear: '2nd Year · AI & Data Science',
    institution: 'DYPCOEI Pune',
    color: '#FF9900',
    icon: '👑',
    responsibilities: 'Community vision, overall strategy, technical workshop curriculum, faculty liaison, and student developer empowerment across DYPCOEI.',
    isLeader: true
  },
  {
    role: 'DIRECTOR OF EVENTS',
    position: 'Director of Events',
    name: 'Dnyanada Dhavale',
    academicYear: '3rd Year · Computer Engineering',
    institution: 'DYPCOEI Pune',
    color: '#FFA724',
    icon: '📅',
    responsibilities: 'Planning, scheduling, logistics, and operational execution for technical workshops, cloud bootcamps, and student hackathons.',
    isLeader: false
  },
  {
    role: 'DIRECTOR OF MARKETING',
    position: 'Director of Marketing',
    name: 'Akanksha Mirge',
    academicYear: '3rd Year · Computer Engineering',
    institution: 'DYPCOEI Pune',
    color: '#FF9900',
    icon: '📢',
    responsibilities: 'Directing community outreach, social presence, cross-departmental engagement, event registrations, and brand awareness.',
    isLeader: false
  },
  {
    role: 'TECHNICAL LEAD',
    position: 'Technical Lead',
    name: 'Mayuresh Thorve',
    academicYear: '3rd Year · Computer Engineering',
    institution: 'DYPCOEI Pune',
    color: '#38BDF8',
    icon: '⚡',
    responsibilities: 'Leading hands-on cloud architecture demonstrations, code walkthroughs, technical labs, and assisting students with debugging.',
    isLeader: false
  },
  {
    role: 'MULTIMEDIA HEAD',
    position: 'Multimedia Head',
    name: 'Ishwari Bhope',
    academicYear: '2nd Year · AI-ML',
    institution: 'DYPCOEI Pune',
    color: '#A855F7',
    icon: '🎨',
    responsibilities: 'Designing visual brand identity, event posters, promotional digital graphics, reels, and video recap materials.',
    isLeader: false
  },
  {
    role: 'DOCUMENTATION HEAD',
    position: 'Documentation Head',
    name: 'Vaishnavee Sutar',
    academicYear: '2nd Year · AI-ML',
    institution: 'DYPCOEI Pune',
    color: '#818CF8',
    icon: '📝',
    responsibilities: 'Maintaining event registries, minutes of meetings, student resource archives, whitepapers, and official session records.',
    isLeader: false
  }
];

const awsEventsData = [
  {
    id: 'sbg-orientation',
    title: 'AWS Student Builder Group Inaugural Orientation',
    category: 'Community Orientation & Roadmaps',
    status: 'Upcoming',
    statusBadge: 'Upcoming',
    statusColor: 'amber',
    date: 'Upcoming (AY 2026-27)',
    venue: 'DYPCOEI Seminar Hall, Pune',
    role: 'Host, Keynote Speaker & Group Leader',
    responsibilities: 'Presenting group vision, introducing the 5-division core team, detailing cloud career pathways, and opening student community membership.',
    description: 'An introductory campus session welcoming engineering students across all branches to the AWS Student Builder Group. Covers cloud fundamentals, free learning pathways, and the AY 2026-27 activity calendar.',
    keyTopics: ['Community Charter & Goals', 'Why Cloud Matters for AI & Software', 'AWS Skill Builder Digital Badges', 'Upcoming Hands-On Labs'],
    linkText: 'Registration Opening Soon',
    linkAvailable: false
  },
  {
    id: 'cloud-genai-bootcamp',
    title: 'Hands-On Cloud Architecture & GenAI Bootcamp',
    category: 'Technical Workshop',
    status: 'In Planning',
    statusBadge: 'In Planning',
    statusColor: 'cyan',
    date: 'Planned (AY 2026-27)',
    venue: 'DYPCOEI Computing Laboratories & Virtual',
    role: 'Workshop Coordinator & Instructor',
    responsibilities: 'Curating step-by-step lab instructions, preparing sample Python repositories, configuring sandbox resources, and co-instructing the live session.',
    description: 'An interactive hands-on lab guiding students through provisioning virtual compute (Amazon EC2), configuring secure object storage (Amazon S3), and connecting Python AI scripts with modern APIs.',
    keyTopics: ['Amazon EC2 Instance Setup', 'Amazon S3 Bucket Policies & Static Hosting', 'AWS IAM Least Privilege Basics', 'Python Cloud Integration'],
    linkText: 'Curriculum in Review',
    linkAvailable: false
  },
  {
    id: 'skill-builder-sprint',
    title: 'AWS Skill Builder Learning Sprint',
    category: 'Self-Paced Learning Sprint',
    status: 'Ongoing',
    statusBadge: 'Ongoing',
    statusColor: 'emerald',
    date: 'AY 2026-27 · Active',
    venue: 'Hybrid / AWS Skill Builder Portal',
    role: 'Community Lead & Peer Mentor',
    responsibilities: 'Recommending curated foundational courses, answering student questions, hosting weekly Q&A check-ins, and verifying completion badges.',
    description: 'A structured peer-learning sprint encouraging students to explore foundational cloud courses, understand the AWS Well-Architected Framework, and earn verified digital learning badges.',
    keyTopics: ['Cloud Economics & Billing Concepts', 'AWS Shared Responsibility Model', 'Core Services Architecture', 'Digital Badges'],
    linkText: 'Active Student Track',
    linkAvailable: false
  },
  {
    id: 'cloud-hackathon',
    title: 'DYPCOEI Cloud Innovation Hackathon',
    category: 'Builder Hackathon Challenge',
    status: 'Planned',
    statusBadge: 'Planned',
    statusColor: 'purple',
    date: 'Upcoming (Semester 2)',
    venue: 'DYPCOEI Innovation Center',
    role: 'Lead Organizer & Jury Coordination',
    responsibilities: 'Drafting challenge problem statements, coordinating judging rubrics with faculty advisors, and overseeing student builder team mentoring.',
    description: 'A collaborative builder competition inviting student teams to conceptualize and prototype real-world solutions leveraging cloud architecture, serverless design, and artificial intelligence.',
    keyTopics: ['Rapid Solution Prototyping', 'Serverless Architecture Ideas', 'Team Pitch Presentations', 'Faculty & Peer Review'],
    linkText: 'Proposal Drafted',
    linkAvailable: false
  }
];

const awsSkillsMatrix = {
  cloudComputing: [
    { name: 'AWS Cloud Fundamentals', level: 'Intermediate', proficiency: 'Solid Knowledge', desc: 'Understanding of cloud service models (IaaS, PaaS, SaaS), high availability, fault tolerance, and elasticity.' },
    { name: 'AWS Global Infrastructure', level: 'Intermediate', proficiency: 'Solid Knowledge', desc: 'Working familiarity with AWS Regions, Availability Zones, Edge Locations, and low-latency content distribution.' },
    { name: 'Cloud Architecture Principles', level: 'Foundational', proficiency: 'Applied Learning', desc: 'Core tenets of the AWS Well-Architected Framework: Security, Reliability, Performance, and Cost Optimization.' },
    { name: 'Shared Responsibility Model', level: 'Foundational', proficiency: 'Theoretical & Practical', desc: 'Clear delineation of security OF the cloud (AWS) versus security IN the cloud (customer).' }
  ],
  cloudServices: [
    { name: 'Amazon S3', level: 'Hands-on', tag: 'Storage', icon: '📦', desc: 'Creating buckets, managing object lifecycles, configuring bucket policies, and hosting static assets.' },
    { name: 'Amazon EC2', level: 'Hands-on', tag: 'Compute', icon: '💻', desc: 'Launching virtual machine instances, configuring security groups, SSH key pairs, and instance sizing.' },
    { name: 'AWS IAM', level: 'Hands-on', tag: 'Security & Access', icon: '🔐', desc: 'Configuring IAM users, user groups, custom permission policies, and adhering to the principle of least privilege.' },
    { name: 'AWS Lambda', level: 'Learning', tag: 'Serverless', icon: '⚡', desc: 'Exploring event-driven serverless functions for asynchronous compute and lightweight backend tasks.' },
    { name: 'Amazon CloudWatch', level: 'Learning', tag: 'Monitoring', icon: '📊', desc: 'Inspecting metrics, viewing application log streams, and understanding basic health alerts.' },
    { name: 'Amazon VPC', level: 'Foundational', tag: 'Networking', icon: '🌐', desc: 'Conceptual grasp of virtual private clouds, public/private subnets, internet gateways, and CIDR blocks.' }
  ],
  developmentAi: [
    { name: 'Python', level: 'Advanced', tag: 'Language', icon: '🐍', desc: 'Primary programming language for data structures, machine learning pipelines, automation scripts, and AWS Boto3 SDK.' },
    { name: 'C / C++', level: 'Intermediate', tag: 'Systems', icon: '⚡', desc: 'Strong foundation in algorithmic thinking, memory management, and data structures (Grade A Certified).' },
    { name: 'JavaScript & React', level: 'Proficient', tag: 'Frontend', icon: '⚛️', desc: 'Developing modern, accessible, responsive component architectures with React 18, state hooks, and client-side routing.' },
    { name: 'HTML5, CSS3 & Tailwind', level: 'Advanced', tag: 'UI/UX', icon: '🎨', desc: 'Crafting clean, responsive, dark-mode interfaces, glassmorphism design tokens, and smooth micro-interactions.' },
    { name: 'Machine Learning & AI', level: 'Specialization', tag: 'Core Discipline', icon: '🧠', desc: 'B.Tech academic specialization at DYPCOEI covering supervised/unsupervised algorithms, neural networks, and model evaluation.' },
    { name: 'Generative AI & Gemini', level: 'Advanced', tag: 'Intelligence', icon: '✨', desc: 'Google Gemini AI Ambassador expertise: prompt design, multimodal models, and integrating AI into practical software.' }
  ]
};

const awsCredentialsData = [
  {
    id: 'aws-ml-ai',
    title: 'Fundamentals of Machine Learning and Artificial Intelligence',
    issuer: 'AWS Training & Certification',
    issuedBy: 'Amazon Web Services (AWS)',
    date: 'Verified Credential',
    type: 'Official Technical Credential',
    status: 'Verified & Completed',
    badge: 'AWS Certified Learning ✓',
    badgeColor: 'amber',
    icon: '📜',
    image: '/images/aws-ml-ai-certificate.webp',
    downloadName: 'Mohit-Mundke-AWS-ML-AI-Certificate.jpg',
    desc: 'Official course completion certificate validating fundamental competencies in machine learning pipelines, supervised and unsupervised algorithms, artificial intelligence principles, and AWS cloud AI services.',
    verified: true
  },
  {
    id: 'sbg-leader-appointment',
    title: 'Student Builder Group Leader Appointment',
    issuer: 'AWS Student Builder Group · DYPCOEI Pune',
    issuedBy: 'Dr. D. Y. Patil College of Engineering & Innovation, Pune',
    date: 'AY 2026–2027',
    type: 'Campus Leadership Appointment',
    status: 'Active Appointment',
    badge: 'Leadership Milestone ✓',
    badgeColor: 'amber',
    icon: '☁️',
    image: null,
    desc: 'Appointed as Student Builder Group Leader for the 2026–2027 academic year, heading campus cloud initiatives, technical workshop coordination, and core team governance at DYPCOEI Pune.',
    verified: true
  },
  {
    id: 'skill-builder-badges',
    title: 'AWS Skill Builder Learning Pathways',
    issuer: 'AWS Skill Builder',
    issuedBy: 'Amazon Web Services (AWS)',
    date: 'Ongoing Exploration',
    type: 'Digital Learning Badges',
    status: 'Continuous Learning',
    badge: 'Skill Builder Track',
    badgeColor: 'blue',
    icon: '🎓',
    image: null,
    desc: 'Continuous engagement with AWS Skill Builder curriculums, completing foundational learning modules across cloud architecture, security essentials, and developer tools.',
    verified: true
  }
];

const awsImpactHighlights = [
  {
    icon: '🌐',
    title: 'Demystifying the Cloud for Peers',
    desc: 'Translating complex AWS terminology into approachable, practical concepts for 1st and 2nd-year engineering students through open discussions and beginner-friendly guides.'
  },
  {
    icon: '🛠️',
    title: 'Hands-on Builder Culture',
    desc: 'Replacing passive slide-reading with live console deployments, showing students that anyone can create an S3 bucket or launch a virtual server in minutes.'
  },
  {
    icon: '👥',
    title: 'Empowering the 5 Core Leads',
    desc: 'Creating an encouraging platform where student directors in events, marketing, technical instruction, media design, and documentation gain real leadership experience.'
  },
  {
    icon: '🤝',
    title: 'Inclusive Cross-Department Community',
    desc: 'Opening group initiatives across AI & Data Science, Computer Engineering, and related branches to foster collaborative student hackathon teams and peer mentoring.'
  }
];

const beyondTechData = [
  { icon: '🎯', title: 'Problem Solver', desc: 'Love deconstructing complex challenges into simple, elegant systems.' },
  { icon: '💡', title: 'Always Learning', desc: 'Consistently reading tech documentation, exploring AI papers, and experimenting.' },
  { icon: '🗣️', title: 'Communicator', desc: 'Passionate about public speaking, presenting ideas, and mentoring peers.' },
  { icon: '🌱', title: 'Growth Mindset', desc: 'Embracing constructive feedback to refine both code and character daily.' }
];

/* ─── GALLERY DATA SOURCES (COMPETITIONS, CERTIFICATES, EVENTS & MEMORIES) ─── */
const galleryCategories = [
  { id: 'all', label: 'All Moments', icon: '✨' },
  { id: 'ambassador', label: 'Google Ambassador', icon: '🌟' },
  { id: 'certificate', label: 'Certifications', icon: '📜' },
  { id: 'career', label: 'Career & Memberships', icon: '💼' },
  { id: 'competition', label: 'Competitions', icon: '🏆' },
  { id: 'community', label: 'Workshops & Community', icon: '🤝' },
];

const galleryData = [
  {
    id: 'gsa-silver-badge-navigator',
    title: 'Google Student Ambassador — Silver Badge "The Navigator"',
    category: 'ambassador',
    categoryBadge: 'OFFICIAL GOOGLE BADGE',
    specialBadge: '✦ SILVER BADGE MILESTONE',
    secondaryBadge: '✦ THE NAVIGATOR',
    cornerBadge: 'SILVER BADGE · GID: 5314',
    gidBadge: 'GID: 5314',
    date: '2026 Milestone',
    dateFormatted: '2026 · Official Google Recognition',
    organization: 'Google Student Ambassadors India · Team Gemini',
    role: 'Google Student Ambassador · Silver Badge (The Navigator)',
    program: 'Google Student Ambassador Program 2026',
    institution: 'Dr. D. Y. Patil College of Engineering & Innovation (DYPCOEI)',
    association: 'Team Gemini & Google Student Community',
    issuedTo: 'Mohit Mundke',
    actionButtonText: 'Inspect Silver Badge',
    image: '/images/gsa-silver-badge-navigator.webp',
    imageAlt: 'Google Student Ambassador Silver Badge — The Navigator — Mohit Mundke (GID: 5314)',
    downloadName: 'Mohit-Mundke-GSA-Silver-Badge-The-Navigator.png',
    badgeStyle: 'bg-gradient-to-r from-slate-200/25 via-blue-500/25 to-indigo-500/25 border border-slate-300/40 text-slate-100',
    pulseColor: 'bg-blue-400',
    cardBg: 'from-slate-900/40 via-[#0a1224] to-[#030610]',
    cardBorder: 'hover:border-blue-400/50',
    topGlow: 'bg-blue-500/20',
    bottomGlow: 'bg-slate-300/15',
    captionBg: 'bg-slate-900/50 border-blue-500/30',
    captionLabel: 'text-blue-300',
    tagColor: 'text-blue-200 hover:border-blue-400/50',
    isFeatured: true,
    shortDescription: 'Earned the official Silver Badge — "The Navigator" as a Google Student Ambassador (GID: 5314), celebrating leadership in guiding student peers, conducting Google Gemini AI sessions, and community innovation.',
    highlightsList: [
      'Official Google Student Ambassador Milestone',
      'Silver Badge — The Navigator',
      'Issued to: Mohit Mundke',
      'GID: 5314 · Team Gemini',
      'AI & Machine Learning Campus Evangelism',
      'Community Guidance & Mentorship',
      'Google Gemini AI Developer Advocacy'
    ],
    caption: `Proud to achieve the official Silver Badge — "The Navigator" in the Google Student Ambassador Program 2026! 🌟

This milestone reflects ongoing commitment to navigating and mentoring peers in modern AI tools, Google Gemini, and developer technologies, turning curiosity into real-world applications across campus.`,
    tags: [
      '#GoogleStudentAmbassador',
      '#SilverBadge',
      '#TheNavigator',
      '#TeamGemini',
      '#GoogleGemini',
      '#GeminiAI',
      '#GID5314',
      '#CommunityLeadership',
      '#StudentDeveloper',
      '#AIInnovation'
    ]
  },
  {
    id: 'gsa-amazon-gift-card-reward',
    title: 'Google Student Ambassador Contributor Reward — First Earned Milestone',
    category: 'ambassador',
    categoryBadge: 'LEADERSHIP & REWARDS',
    specialBadge: '✦ FIRST EARNED MILESTONE',
    secondaryBadge: '✦ CONTRIBUTOR REWARD',
    cornerBadge: 'AMAZON PAY REWARD · GID: 5314',
    gidBadge: 'GID: 5314',
    date: '2026 Milestone',
    dateFormatted: '2026 · Official Contributor Recognition',
    organization: 'Google Student Ambassadors India · Pine Labs',
    role: 'Google Student Ambassador (GID: 5314)',
    program: 'Google Student Ambassador Program 2026',
    institution: 'Dr. D. Y. Patil College of Engineering & Innovation (DYPCEI)',
    association: 'Team Gemini & Google Student Community',
    issuedTo: 'Mohit Yogeshkumar Mundke',
    actionButtonText: 'View Reward Details',
    image: '/images/gsa-amazon-gift-card-reward.webp',
    imageAlt: 'Google Student Ambassador Contributor Reward Amazon Gift Card — Mohit Yogeshkumar Mundke (GID: 5314)',
    downloadName: 'Mohit-Mundke-GSA-Amazon-Gift-Card-Reward.jpg',
    badgeStyle: 'bg-gradient-to-r from-emerald-600/25 via-teal-600/25 to-blue-500/25 border border-emerald-400/40 text-emerald-300',
    pulseColor: 'bg-emerald-400',
    cardBg: 'from-emerald-950/20 via-[#040e16] to-[#030610]',
    cardBorder: 'hover:border-emerald-500/40',
    topGlow: 'bg-emerald-600/15',
    bottomGlow: 'bg-teal-500/15',
    captionBg: 'bg-emerald-950/25 border-emerald-500/25',
    captionLabel: 'text-emerald-400',
    tagColor: 'text-emerald-300 hover:border-emerald-500/40',
    isFeatured: true,
    shortDescription: 'A deeply meaningful milestone — receiving an Amazon Pay reward for active community leadership, technical sessions, and hands-on participation as a Google Student Ambassador.',
    highlightsList: [
      'Official GSA Contributor Reward',
      'First Independent Earnings Milestone',
      'Google Student Ambassador Program 2026',
      'Community Contributions & Event Participation',
      'Value of Showing Up & Consistent Effort',
      'Issued to: Mohit Yogeshkumar Mundke',
      'Order: ARRS0000011847 via Pine Labs',
      'Team Gemini — GID: 5314'
    ],
    caption: `A Small Win That Means the World — Celebrating My First Earned Milestone ✨🎁

Grateful and excited to share that I’ve received a ₹500 Amazon Gift Card as an official reward for my contributions as a Google Student Ambassador 2026 (GID: 5314).

While ₹500 might seem like a modest number to some, to me it holds deep personal significance — because it represents my very first earned income. 🥹✨

It isn’t about the monetary figure. It’s about the unforgettable feeling of earning something entirely through my own dedication, curiosity, participation, and the work I’ve poured into the student tech community over these past months.

For me, this reward is a tangible reminder of a timeless truth:
"Showing up consistently, experimenting boldly, creating value, and helping others always matters."

Every small milestone is a stepping stone toward the bigger vision. I’m deeply grateful for the opportunities to build with Google Gemini, organize campus sessions, and collaborate with inspiring student developers across India.

Here’s to continuous learning, embracing new challenges, and many more milestones ahead! 🌱🚀

A heartfelt thank you to Google, Team Gemini, Google Student Ambassadors (India), and Ping Network for recognizing student efforts and making this journey so rewarding! ✨

GID: 5314`,
    tags: [
      '#GoogleStudentAmbassador',
      '#TeamGemini',
      '#GoogleGemini',
      '#FirstIncome',
      '#SmallWins',
      '#ContributorReward',
      '#GSA2026',
      '#CampusLeadership',
      '#CommunityImpact',
      '#ContinuousLearning',
      '#StudentDeveloper',
      '#GrowthMindset'
    ]
  },
  {
    id: 'team-gemini-explorer-rewards-600-points',
    title: 'Team Gemini Explorer Milestone — 600 Points & Rewards',
    category: 'ambassador',
    categoryBadge: 'LEADERSHIP & AMBASSADORSHIP',
    specialBadge: '✦ 600 POINTS MILESTONE',
    secondaryBadge: '✦ EXPLORER REWARDS',
    cornerBadge: 'BRONZE EXPLORER · 600 PTS',
    gidBadge: 'GID: 5314',
    date: 'September 2026',
    dateFormatted: 'September 2026 · 5-Month Ambassador Milestone',
    organization: 'Google Student Ambassadors India · Team Gemini',
    role: 'Google Student Ambassador · Team Gemini Explorer',
    program: 'Google Student Ambassador Program 2026',
    institution: 'Dr. D. Y. Patil College of Engineering & Innovation (DYPCEI)',
    association: 'Team Gemini & Google Student Community',
    actionButtonText: 'View Milestone',
    image: '/images/team-gemini-explorer-rewards-600-points.webp',
    imageAlt: 'Team Gemini Explorer 600 Points Milestone Rewards — Notebook, Pen & Bronze Box — Mohit Mundke (GID: 5314)',
    downloadName: 'Mohit-Mundke-Team-Gemini-Explorer-Rewards-600-Points.jpg',
    badgeStyle: 'bg-gradient-to-r from-blue-600/25 via-violet-600/25 to-cyan-500/25 border border-cyan-400/40 text-cyan-300',
    pulseColor: 'bg-cyan-400',
    cardBg: 'from-blue-950/20 via-[#070e1c] to-[#030610]',
    cardBorder: 'hover:border-cyan-500/40',
    topGlow: 'bg-blue-600/15',
    bottomGlow: 'bg-cyan-500/15',
    captionBg: 'bg-blue-950/25 border-cyan-500/25',
    captionLabel: 'text-cyan-400',
    tagColor: 'text-cyan-300 hover:border-blue-500/40',
    isFeatured: true,
    shortDescription: '600 points unlocked after 5 months of active ambassadorship — celebrating the official Team Gemini Bronze Explorer rewards, consistent AI experimentation, and community impact.',
    highlightsList: [
      '600 Points Milestone Achieved',
      '5 Months as Google Student Ambassador',
      'Team Gemini Explorer Rewards Unlocked',
      'Official Ambassador Hardcover Notebook',
      'Engraved 2026 Ambassador Pen',
      'Brainstorming & Structuring Ideas with Gemini',
      'Hands-on AI Experimentation & Learning',
      'Team Gemini — GID: 5314'
    ],
    caption: `600 Points. 5 Months. Infinite Curiosity, Ideas & Memories. 🚀✨

When I started my journey as a Google Student Ambassador (GID: 5314), I knew it would be an incredible opportunity to learn, explore, and connect with a passionate developer community. What I didn’t realize was just how deeply Google Gemini would become woven into my daily workflow.

Over the past 5 months, Gemini has been my constant creative partner and technical catalyst:
• 💡 Brainstorming innovative ideas & turning raw thoughts into structured roadmaps
• 🔍 Deconstructing complex concepts & exploring cutting-edge AI technologies
• 🛠️ Accelerating project development, refining code, and building smarter solutions
• 🎨 Creating engaging content & empowering peers across campus

One of the most rewarding aspects of the #TeamGemini journey is its milestone system. By actively participating, completing technical activities, and contributing to the student community, we earn points and unlock new achievements.

Today, I’m thrilled to share that I have crossed 600 points and received these official Team Gemini Bronze Explorer rewards! 💙

To me, this notebook, engraved 2026 Ambassador pen, and Explorer kit represent far more than just goodies — they stand for the consistency, curiosity, and effort invested over the past five months.

The biggest lesson of this journey? The best way to understand technology isn’t just to use it, but to explore, experiment, build, and innovate with it.

5 months down.
600 points achieved.
And honestly… this is just the beginning. 🚀

Thank you, #TeamGemini, for making this journey so exciting! ✨`,
    tags: [
      '#GoogleStudentAmbassador',
      '#TeamGemini',
      '#GoogleGemini',
      '#GeminiAI',
      '#600Points',
      '#ExplorerRewards',
      '#BronzeExplorer',
      '#GSA2026',
      '#AI',
      '#ArtificialIntelligence',
      '#GenerativeAI',
      '#CampusLeadership',
      '#Innovation',
      '#TechCommunity',
      '#StudentAmbassador'
    ]
  },
  {
    id: 'gsa-august-2026-highlights',
    title: 'August 2026 Monthly Highlights — Google Student Ambassador',
    category: 'ambassador',
    categoryBadge: 'LEADERSHIP & MONTHLY HIGHLIGHTS',
    specialBadge: '✦ MONTHLY IMPACT',
    secondaryBadge: '✦ FUND MY CRAZY',
    cornerBadge: 'FUND MY CRAZY · GID: 5314',
    gidBadge: 'GID: 5314',
    date: 'August 2026',
    dateFormatted: 'August 2026 · Monthly Highlights',
    organization: 'Google Student Ambassadors · Team Gemini',
    role: 'Google Student Ambassador',
    program: 'Google Student Ambassador Program 2026',
    monthBadge: 'AUGUST 2026',
    association: 'Team Gemini & Google Student Community',
    actionButtonText: 'View Full Highlights',
    image: '/images/gsa-august-2026-highlights.webp',
    imageAlt: 'Google Student Ambassador August 2026 Monthly Highlights — Fund My Crazy — Mohit Mundke (GID: 5314)',
    downloadName: 'Mohit-Mundke-GSA-August-2026-Highlights.jpg',
    badgeStyle: 'bg-gradient-to-r from-blue-600/25 via-violet-600/25 to-yellow-500/25 border border-blue-400/40 text-blue-300',
    pulseColor: 'bg-yellow-400',
    cardBg: 'from-blue-950/20 via-[#0c0a1a] to-[#030610]',
    cardBorder: 'hover:border-blue-500/40',
    topGlow: 'bg-blue-600/15',
    bottomGlow: 'bg-violet-500/15',
    captionBg: 'bg-blue-950/25 border-blue-500/25',
    captionLabel: 'text-yellow-400',
    tagColor: 'text-yellow-300 hover:border-blue-500/40',
    isFeatured: true,
    shortDescription: 'Learning. Building. Inspiring. — August leadership highlights showcasing organizing Fund My Crazy, converting ideas into live demos, community collaboration, and personal growth as an Ambassador.',
    highlightsList: [
      'Organized and hosted Fund My Crazy',
      'Collaborated with students, creators, and innovators',
      'Turned creative ideas into real demos and experiences',
      'Worked on planning, communication, and collaboration',
      'Project and event execution',
      'Built stronger leadership skills & adaptability',
      'Key Takeaway: Empowering ideas and bringing people together',
      'Team Gemini — GID: 5314'
    ],
    caption: `This month pushed me far beyond my comfort zone as a Google Gemini Student Ambassador. 🚀

From organizing Fund My Crazy to connecting with incredible students, creators, and innovators, I got a glimpse of what campus leadership truly looks like.

One of my biggest challenges was turning an idea into something people could actually see, experience, and connect with. At first, there were countless moving parts, uncertainties, and decisions to make. But the process taught me something valuable: great ideas need more than creativity. They need planning, communication, collaboration, and adaptability.

The highlight of the month was seeing Fund My Crazy bring ideas to life, transforming concepts into demos, visuals, and experiences. It reminded me that student communities grow when people stay curious, collaborate openly, and have the courage to experiment.

💡 My biggest takeaway:
"Leadership isn’t about doing everything yourself. It’s about bringing the right people together, empowering their ideas, and creating an environment where everyone feels encouraged to build something meaningful."

This month didn’t just help me create better.
It taught me to lead better.

GID: 5314`,
    tags: [
      '#GoogleGeminiStudentAmbassador',
      '#GoogleStudentAmbassador',
      '#GSA2026',
      '#TeamGemini',
      '#MonthlyHighlights',
      '#CampusLeadership',
      '#Innovation',
      '#StudentCommunity',
      '#Collaboration',
      '#Leadership',
      '#FundMyCrazy',
      '#AI',
      '#GoogleGemini'
    ]
  },
  {
    id: 'thiranex-internship-offer',
    title: 'Internship in Full Stack Development',
    category: 'career',
    categoryBadge: 'CAREER & PROFESSIONAL EXPERIENCE',
    specialBadge: '✦ CAREER MILESTONE',
    secondaryBadge: 'REMOTE INTERNSHIP',
    cornerBadge: 'FULL STACK DEVELOPMENT',
    gidBadge: 'THX-AUG1126-479',
    date: '11 Aug 2026 — 10 Sept 2026',
    dateFormatted: '11 August 2026 — 10 September 2026',
    organization: 'Thiranex',
    role: 'Intern — Full Stack Development',
    program: 'Full Stack Development Internship',
    association: 'Thiranex Engineering Team · Remote / Project-Based',
    actionButtonText: 'View Offer Letter',
    image: '/images/thiranex-internship-offer-letter.webp',
    imageAlt: 'Thiranex Offer Letter for Internship in Full Stack Development — Mohit Yogeshkumar Mundke (THX-AUG1126-479)',
    downloadName: 'Mohit-Mundke-Thiranex-Internship-Offer-Letter.jpg',
    badgeStyle: 'bg-gradient-to-r from-blue-600/25 via-cyan-600/25 to-indigo-600/25 border border-cyan-400/40 text-cyan-300',
    pulseColor: 'bg-cyan-400',
    cardBg: 'from-blue-950/20 via-[#070e1c] to-[#030610]',
    cardBorder: 'hover:border-cyan-500/40',
    topGlow: 'bg-blue-600/15',
    bottomGlow: 'bg-cyan-500/15',
    captionBg: 'bg-blue-950/25 border-cyan-500/25',
    captionLabel: 'text-cyan-400',
    tagColor: 'text-cyan-300 hover:border-blue-500/40',
    isFeatured: true,
    shortDescription: 'Selected for Internship in Full Stack Development at Thiranex — working on industry-oriented practical projects, component architecture, and real-world web applications under professional mentorship.',
    highlightsList: [
      'Selected for Internship in Full Stack Development',
      'Organization: Thiranex',
      'Role: Intern — Full Stack Development',
      'Work Mode: Remote / Project-Based',
      'Commencement: 11 August 2026',
      'Completion: 10 September 2026',
      'Industry-oriented practical projects',
      'Professional mentorship',
      'Hands-on Full Stack Development experience'
    ],
    caption: `🚀 Excited to Begin a New Chapter!

I’m thrilled to share that I’ve been selected for an Internship in Full Stack Development at Thiranex. 💻✨

This opportunity marks another step forward in my journey of turning knowledge into real-world skills and building practical solutions.

Over the coming weeks, I’ll be working on industry-oriented projects, gaining hands-on experience in Full Stack Development, and learning under professional mentorship.

📌 Role: Intern — Full Stack Development
🏢 Organization: Thiranex
📅 Duration: 11 August 2026 — 10 September 2026
🌐 Mode: Remote / Project-Based

I’m grateful for this opportunity and excited for the learning, challenges, and experiences ahead. Looking forward to building, learning, and growing! 🚀

Here’s to the next chapter! 🌱💻`,
    tags: [
      '#Internship',
      '#FullStackDevelopment',
      '#Thiranex',
      '#WebDevelopment',
      '#SoftwareDevelopment',
      '#Learning',
      '#CareerGrowth',
      '#TechJourney',
      '#StudentDeveloper',
      '#ProfessionalGrowth',
      '#FullStackDeveloper',
      '#RemoteInternship'
    ]
  },
  {
    id: 'gsa-july-2026-highlights',
    title: 'Google Student Ambassador Highlights — July 2026',
    category: 'ambassador',
    categoryBadge: 'LEADERSHIP & AMBASSADORSHIP',
    specialBadge: '✦ BRONZE BADGE MILESTONE',
    secondaryBadge: '✦ JULY HIGHLIGHTS',
    cornerBadge: 'BRONZE BADGE · GID: 5314',
    gidBadge: 'GID: 5314',
    date: 'July 2026',
    dateFormatted: 'July 2026 · Monthly Highlights',
    organization: 'Google Student Ambassadors India · Team Gemini',
    role: 'Google Student Ambassador · Bronze Badge',
    program: 'Google Student Ambassador Program 2026',
    institution: 'Dr. D. Y. Patil College of Engineering & Innovation (DYPCEI)',
    association: 'Team Gemini & Google Student Community',
    actionButtonText: 'View July Highlights',
    image: '/images/gsa-july-2026-highlights.webp',
    imageAlt: 'Google Student Ambassador July Monthly Highlights — Bronze Badge — Mohit Yogeshkumar Mundke (GID: 5314)',
    downloadName: 'Mohit-Mundke-GSA-July-2026-Highlights.jpg',
    badgeStyle: 'bg-gradient-to-r from-amber-600/25 via-violet-600/25 to-blue-500/25 border border-amber-400/40 text-amber-300',
    pulseColor: 'bg-amber-400',
    cardBg: 'from-amber-950/20 via-[#0a0718] to-[#030610]',
    cardBorder: 'hover:border-amber-500/40',
    topGlow: 'bg-amber-600/15',
    bottomGlow: 'bg-violet-500/15',
    captionBg: 'bg-amber-950/25 border-amber-500/25',
    captionLabel: 'text-amber-400',
    tagColor: 'text-amber-300 hover:border-violet-500/40',
    isFeatured: true,
    shortDescription: 'Learning. Leading. Inspiring with Gemini ✨ — July progress dashboard showcasing product trials, content creation, analytics tracking, and earning the Bronze Badge.',
    highlightsList: [
      'Google Student Ambassador — July 2026',
      'Bronze Badge Earned',
      'Product Trials (Laboratory Flask)',
      'Content Creation (Video / Clapper)',
      'Monthly Highlights (Analytics / Dashboard)',
      'Product Understanding (Search Exploration)',
      'Boost Google Initiatives (Megaphone)',
      'Team Gemini — GID: 5314'
    ],
    caption: `Learning. Leading. Inspiring with Gemini ✨

July was all about progress, passion, and purpose. As a Google Student Ambassador representing Team Gemini (GID: 5314), I engaged in hands-on product trials, video content creation, analytics tracking, and community tech initiatives.

Honored to earn the Bronze Badge milestone this month! Grateful for every opportunity to learn, lead, and inspire. Let's keep building the future together 🚀`,
    tags: [
      '#GoogleStudentAmbassador',
      '#TeamGemini',
      '#GoogleGemini',
      '#GeminiAI',
      '#BronzeBadge',
      '#GSA2026',
      '#JulyHighlights',
      '#AI',
      '#Leadership',
      '#ContentCreation',
      '#Innovation',
      '#TechCommunity'
    ]
  },
  {
    id: 'brain-foundation-member',
    title: 'Bharat Research in AI and NextGen Foundation Membership 2026',
    category: 'career',
    categoryBadge: 'MEMBERSHIP & COMMUNITY',
    specialBadge: '✦ COMMUNITY ACHIEVEMENT',
    secondaryBadge: 'MEMBER 2026',
    cornerBadge: 'OFFICIAL CERTIFICATE OF MEMBERSHIP',
    gidBadge: 'BRAIN-DRY261-S024',
    date: '02 July 2026',
    dateFormatted: '02 July 2026 · Valid Until 31 Dec 2026',
    organization: 'Bharat Research in AI and NextGen Foundation (BRAIN)',
    role: 'Official Member',
    membership: 'BRAIN Academic Institution Membership',
    institution: 'Dr. D. Y. Patil College of Engineering & Innovation (DYPCEI)',
    association: 'AI & NextGen Research Community',
    actionButtonText: 'View Full Certificate',
    image: '/images/brain-certificate-membership.webp',
    imageAlt: 'Bharat Research in AI and NextGen Foundation Certificate of Membership — Mohit Yogeshkumar Mundke',
    downloadName: 'Mohit-Mundke-BRAIN-Membership-2026.jpg',
    badgeStyle: 'bg-gradient-to-r from-blue-700/25 via-emerald-600/25 to-amber-500/25 border border-emerald-400/40 text-emerald-300',
    pulseColor: 'bg-emerald-400',
    cardBg: 'from-blue-950/20 via-[#05111b] to-[#030610]',
    cardBorder: 'hover:border-emerald-500/40',
    topGlow: 'bg-blue-600/15',
    bottomGlow: 'bg-emerald-500/15',
    captionBg: 'bg-blue-950/25 border-emerald-500/25',
    captionLabel: 'text-emerald-400',
    tagColor: 'text-emerald-300 hover:border-blue-500/40',
    isFeatured: true,
    shortDescription: 'Official Academic Institution Membership with Bharat Research in AI and NextGen Foundation (BRAIN) — dedicated to AI research, emerging technologies, innovation, and impactful community initiatives.',
    highlightsList: [
      'Official BRAIN Member',
      'Bharat Research in AI and NextGen Foundation',
      'AI, Innovation & Technology Community',
      'Academic Institution Membership',
      'Membership ID: BRAIN-DRY261-S024',
      'Issued: 02 July 2026',
      'Valid Until: 31 December 2026',
      'Dr. D. Y. Patil College of Engineering & Innovation'
    ],
    caption: `Excited to share another meaningful milestone in my journey! 🎉

I’m honored to officially become a member of the Bharat Research in AI and NextGen Foundation (BRAIN).

Being part of a community dedicated to AI, innovation, and technology-driven impact is an incredible opportunity to learn, collaborate, and contribute alongside passionate changemakers.

As an AI & Data Science student, I look forward to expanding my knowledge, working on meaningful initiatives, exploring new opportunities, and growing with this inspiring network.

Grateful for this opportunity and excited for everything that lies ahead. Here’s to continuous learning, innovation, and making a difference! 🚀`,
    tags: [
      '#ArtificialIntelligence',
      '#AI',
      '#MachineLearning',
      '#Innovation',
      '#TechCommunity',
      '#Student',
      '#AIResearch',
      '#Leadership',
      '#FutureReady',
      '#Learning',
      '#BRAIN',
      '#ProfessionalGrowth'
    ]
  },
  {
    id: 'gsa-june-2026-insights',
    title: 'Google Student Ambassador Highlights — June 2026',
    category: 'ambassador',
    categoryBadge: 'LEADERSHIP & AMBASSADORSHIP',
    specialBadge: '✦ FEATURED JOURNEY',
    secondaryBadge: '✦ MONTHLY HIGHLIGHTS',
    cornerBadge: '📸 5 HIGHLIGHTS & PHOTOS',
    gidBadge: 'GID: 5314',
    date: 'June 2026',
    dateFormatted: 'June 2026 · Monthly Milestone',
    organization: 'Google Student Ambassadors India · Team Gemini',
    role: 'Student Ambassador',
    program: 'Google Student Ambassador Program 2026',
    institution: 'Dr. D. Y. Patil College of Engineering & Innovation (DYPCEI)',
    association: 'Team Gemini & Google Student Community',
    actionButtonText: 'View Journey',
    image: '/images/gsa-june-2026-insights.webp',
    imageAlt: 'Google Student Ambassador Highlights — June 2026 — Mohit Mundke (GID: 5314)',
    downloadName: 'Mohit-Mundke-GSA-June-2026-Highlights.jpg',
    galleryImages: [
      {
        url: '/images/gsa-june-2026-insights.webp',
        title: 'Monthly Highlights Poster — June 2026',
        caption: 'AI Demo Event, Lyria Showcase, Tech Connections, Video Creation & Welcome Kit'
      },
      {
        url: '/images/gsa-tshirt-back-view.webp',
        title: 'Ambassador Identity — Back View',
        caption: 'Google Student Ambassador 2026 Official Identity'
      },
      {
        url: '/images/gsa-ambassador-portrait.webp',
        title: 'Campus Ambassador Portrait',
        caption: 'Mohit Mundke · Google Student Ambassador (GID: 5314)'
      },
      {
        url: '/images/gsa-onboarding-letter.webp',
        title: 'Official Welcome & Onboarding Letter',
        caption: 'Google Gemini Student Ambassador Program 2026 Onboarding Letter'
      },
      {
        url: '/images/gsa-welcome-kit-merch.webp',
        title: 'Welcome Kit & Ambassador Merchandise',
        caption: 'Official Google Student Ambassador T-Shirt, Cap, Stickers & Kit'
      }
    ],
    badgeStyle: 'bg-gradient-to-r from-blue-600/25 via-violet-600/25 to-amber-500/25 border border-blue-500/40 text-blue-300',
    pulseColor: 'bg-amber-400',
    cardBg: 'from-blue-950/20 via-[#0a0718] to-[#030610]',
    cardBorder: 'hover:border-amber-500/40',
    topGlow: 'bg-blue-600/15',
    bottomGlow: 'bg-amber-500/15',
    captionBg: 'bg-blue-950/25 border-blue-500/25',
    captionLabel: 'text-blue-400',
    tagColor: 'text-amber-300 hover:border-blue-500/40',
    isFeatured: true,
    shortDescription: 'A documented journey and milestone of my first month as a Google Student Ambassador — pushing boundaries, exploring Gemini AI, creating content, and leading on campus.',
    highlightsList: [
      'Google Student Ambassador — June 2026',
      'AI Demo Event — Gemini & Lyria Showcase',
      'Tech Connections with Fellow Ambassadors',
      'Video Content Creation',
      'Creative Reel Creation',
      'AI Exploration & Learning',
      'Welcome Kit Received',
      'Behind-the-Scenes Event Planning',
      'Leadership Growth',
      'Team Gemini — GID: 5314'
    ],
    caption: `My journey as a Google Student Ambassador this month was all about pushing boundaries, embracing innovation, and transforming curiosity into action. 🚀✨

From exploring Google's latest technologies and experimenting with powerful AI tools like Gemini, to creating content, collaborating with fellow ambassadors, and sharing ideas with the community — every experience became an opportunity to learn, innovate, and grow.

This month also pushed me beyond my comfort zone. Through new challenges, creative projects, AI exploration, content creation, and meaningful connections, I strengthened my communication, creativity, leadership, and problem-solving skills.

One of the most exciting parts of the journey was connecting with fellow ambassadors and becoming part of a community filled with curious minds, creators, innovators, and future tech leaders. 💙

Grateful for the experiences, opportunities, and memories from my first month as a Google Student Ambassador.

This is just the beginning. More learning, more creating, more innovation ahead. 🚀`,
    tags: [
      '#GoogleStudentAmbassador',
      '#GSA2026',
      '#Google',
      '#TeamGemini',
      '#GoogleGemini',
      '#GeminiAI',
      '#ArtificialIntelligence',
      '#GenerativeAI',
      '#Leadership',
      '#CampusLeadership',
      '#TechCommunity',
      '#Innovation',
      '#StudentAmbassador',
      '#ContentCreation',
      '#AICommunity',
      '#GoogleStudents'
    ]
  },
  {
    id: 'google-gemini-ambassador-2026',
    title: 'Google Gemini AI Student Ambassador Program 2026',
    category: 'ambassador',
    categoryBadge: 'LEADERSHIP & AMBASSADORSHIP',
    specialBadge: '✦ FEATURED ACHIEVEMENT',
    cornerBadge: 'OFFICIAL GSA APPOINTMENT',
    gidBadge: 'GID: 5314',
    date: 'May 2026 – Present',
    dateFormatted: 'May 2026 · Official Appointment',
    organization: 'Google Student Ambassadors India · Google Gemini',
    role: 'Campus Ambassador — 2026',
    institution: 'Dr. D. Y. Patil College of Engineering & Innovation (DYPCEI)',
    association: 'Google Gemini & Student Developer Community',
    image: '/images/google-gemini-ambassador-2026.webp',
    imageAlt: 'Google Gemini AI Student Ambassador Program 2026 Announcement Poster — Mohit Mundke (GID: 5314)',
    downloadName: 'Mohit-Mundke-Google-Gemini-Ambassador-2026.jpg',
    badgeStyle: 'bg-gradient-to-r from-blue-600/25 via-violet-600/25 to-cyan-500/25 border border-blue-500/40 text-blue-300',
    pulseColor: 'bg-blue-400',
    cardBg: 'from-blue-950/20 via-[#070d1e] to-[#030610]',
    cardBorder: 'hover:border-blue-500/50',
    topGlow: 'bg-blue-600/15',
    bottomGlow: 'bg-cyan-500/15',
    captionBg: 'bg-blue-950/25 border-blue-500/25',
    captionLabel: 'text-blue-400',
    tagColor: 'text-cyan-300 hover:border-blue-500/40',
    isFeatured: true,
    highlights: [
      { label: 'Role', value: 'Campus Ambassador' },
      { label: 'Identity', value: 'GID: 5314' },
      { label: 'Focus', value: 'Google Gemini & AI Projects' }
    ],
    caption: `Excited to announce that I’ve officially joined the Google Gemini AI Student Ambassador Program 2026 as a Campus Ambassador! 🚀✨

Grateful for the opportunity to represent Gemini AI at my college and become part of a nationwide community of innovators, creators, and future tech leaders.

Looking forward to building impactful AI projects, creating content around Gemini AI, organizing engaging activities on campus, and connecting with amazing creators and developers across India. 💙

This is just the beginning of an incredible journey with AI and innovation! ✨`,
    tags: [
      '#GoogleStudentAmbassador',
      '#GSA2026',
      '#TeamGemini',
      '#GoogleGemini',
      '#GeminiAI',
      '#GoogleGeminiAI',
      '#AI',
      '#ArtificialIntelligence',
      '#Innovation',
      '#TechCommunity',
      '#CampusAmbassador',
      '#GenerativeAI'
    ]
  },
  {
    id: 'imarticus-c-cpp-cert',
    title: 'C & C++ Programming',
    category: 'certificate',
    categoryBadge: 'CERTIFICATION',
    cornerBadge: 'CERTIFICATE OF PROFICIENCY',
    date: '08 May 2026',
    dateFormatted: '08 May 2026',
    organization: 'Imarticus Learning',
    association: 'NSDC & Skill India Certified',
    issuedTo: 'Mohit Mundke',
    image: '/images/imarticus-c-cpp-certificate.webp',
    imageAlt: 'C & C++ Programming Certificate of Proficiency — Imarticus Learning — Grade A — Mohit Mundke',
    downloadName: 'Mohit-Mundke-Imarticus-C-CPP-Certificate.jpg',
    badgeStyle: 'bg-gradient-to-r from-emerald-600/20 via-teal-500/20 to-cyan-500/20 border-emerald-500/40 text-emerald-300',
    pulseColor: 'bg-emerald-400',
    cardBg: 'from-emerald-950/15 via-[#060e10] to-[#030610]',
    cardBorder: 'hover:border-emerald-500/40',
    topGlow: 'bg-emerald-600/10',
    bottomGlow: 'bg-teal-600/10',
    captionBg: 'bg-emerald-950/20 border-emerald-500/20',
    captionLabel: 'text-emerald-400',
    tagColor: 'text-emerald-300 hover:border-emerald-500/40',
    isFeatured: false,
    scoreDetails: {
      consolidated: 'Grade: A',
      assignments: 'Certificate ID: 5RSQBQIZVOH',
      proctoredExam: 'NSDC & Skill India'
    },
    caption: `Grateful to share that I’ve successfully completed the C & C++ Programming certification from Imarticus Learning with an A Grade 🎉

This journey helped me strengthen my fundamentals in:

• C Programming
• C++ Concepts
• Functions & Pointers
• Object-Oriented Programming
• Problem Solving & Logic Building

A big thanks to everyone who supported and guided me throughout the learning process. Looking forward to applying these skills in more projects and real-world development 🚀`,
    tags: [
      '#Programming',
      '#CProgramming',
      '#CPP',
      '#Coding',
      '#Learning',
      '#StudentDeveloper',
      '#SkillDevelopment',
      '#Tech',
      '#ImarticusLearning',
      '#CPlusPlus',
      '#DYPCEOI'
    ]
  },
  {
    id: 'aws-ml-ai-cert',
    isAws: true,
    title: 'Fundamentals of Machine Learning and Artificial Intelligence',
    category: 'certificate',
    categoryBadge: 'AWS CERTIFICATION',
    cornerBadge: 'AWS CERTIFIED LEARNING',
    specialBadge: '✦ AWS VERIFIED CREDENTIAL',
    date: 'April 13, 2026',
    dateFormatted: 'April 13, 2026',
    organization: 'AWS Training & Certification',
    association: 'Amazon Web Services (AWS)',
    issuedTo: 'Mohit Mundke',
    image: '/images/aws-ml-ai-certificate.webp',
    imageAlt: 'Fundamentals of Machine Learning and Artificial Intelligence Completion Certificate — AWS Training & Certification — Mohit Mundke',
    downloadName: 'Mohit-Mundke-AWS-ML-AI-Certificate.jpg',
    badgeStyle: 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-amber-500/40 text-amber-300',
    pulseColor: 'bg-amber-400',
    cardBg: 'from-amber-950/15 via-[#070a18] to-[#030610]',
    cardBorder: 'hover:border-amber-500/40',
    topGlow: 'bg-amber-500/10',
    bottomGlow: 'bg-orange-500/10',
    captionBg: 'bg-amber-950/20 border-amber-500/20',
    captionLabel: 'text-amber-400',
    tagColor: 'text-amber-300 hover:border-amber-500/40',
    isFeatured: false,
    caption: `Excited to share that I’ve successfully completed my certification in “Fundamentals of Machine Learning and Artificial Intelligence” from AWS Training & Certification 🎓✨

This journey helped me strengthen my understanding of core ML & AI concepts 🤖📊 and gave me valuable insights into how intelligent systems work in real-world applications 🌍💡

Looking forward to diving deeper into this field and building something impactful 🚀🔥`,
    tags: [
      '#AWS',
      '#MachineLearning',
      '#ArtificialIntelligence',
      '#Learning',
      '#Upskilling',
      '#FutureReady',
      '#AI',
      '#ML'
    ]
  },
  {
    id: 'pixel-war-2k26',
    title: 'Pixel War 2k26 — UI/UX Design Battle',
    category: 'competition',
    categoryBadge: 'COMPETITION',
    date: '7th March 2026',
    dateFormatted: 'March 7, 2026',
    organization: 'Department of Artificial Intelligence & Data Science, Dr. D. Y. Patil College of Engineering & Innovation',
    association: 'BRAIN Student Chapter',
    image: '/images/pixel-war-2k26.webp',
    imageAlt: 'Pixel War 2k26 UI/UX Design Battle Certificate of Participation — Mohit Mundke',
    downloadName: 'Mohit-Mundke-Pixel-War-2k26.jpg',
    badgeStyle: 'bg-gradient-to-r from-violet-600/20 to-blue-600/20 border-violet-500/40 text-violet-300',
    pulseColor: 'bg-violet-400',
    cardBg: 'from-violet-950/20 via-[#070b19] to-[#030610]',
    cardBorder: 'hover:border-violet-500/40',
    topGlow: 'bg-violet-600/10',
    bottomGlow: 'bg-blue-600/10',
    captionBg: 'bg-violet-950/20 border-violet-500/20',
    captionLabel: 'text-violet-400',
    tagColor: 'text-cyan-300 hover:border-violet-500/40',
    isFeatured: true,
    caption: `Excited to share that I successfully participated in the UI/UX Pixel War 2k26 competition held on 7th March! ✨⭐

Hence, gained a lot of experience by reviewing various tools used by participants like Framer, Stitch, Firebase AI Studio, Figma, Canva, and various other open-source AI tools were used!!

It was a great opportunity to explore creativity, innovation, UI/UX design thinking, and problem-solving.

Special thanks to BRAIN DYPCOEI for organizing the event successfully! 😁`,
    tags: [
      '#DYPCOEI',
      '#UIUX',
      '#PUNE',
      '#AI',
      '#DS',
      '#ML',
      '#Design',
      '#PIXEL_WAR',
      '#Student'
    ]
  },
  {
    id: 'team-collaboration-session',
    title: 'Team Collaboration & Learning Session',
    category: 'community',
    categoryBadge: 'COMMUNITY & COLLABORATION',
    cornerBadge: 'LIVE GOOGLE MEET SESSION',
    date: 'March 2026',
    dateFormatted: 'March 2026 · Online Session',
    sessionType: 'Google Meet Session',
    organization: 'DYPCOEI Student Tech Community',
    association: 'Student Peers & Project Collaborators',
    image: '/images/google-meet-team-collaboration.webp',
    imageAlt: 'Team Collaboration & Learning Session on Google Meet with Student Peers',
    downloadName: 'Mohit-Mundke-Team-Collaboration-Session.jpg',
    badgeStyle: 'bg-gradient-to-r from-blue-600/20 via-cyan-600/20 to-teal-500/20 border border-cyan-500/40 text-cyan-300',
    pulseColor: 'bg-cyan-400',
    cardBg: 'from-blue-950/20 via-[#070e1a] to-[#030610]',
    cardBorder: 'hover:border-cyan-500/40',
    topGlow: 'bg-blue-600/10',
    bottomGlow: 'bg-cyan-500/10',
    captionBg: 'bg-blue-950/25 border-cyan-500/25',
    captionLabel: 'text-cyan-400',
    tagColor: 'text-cyan-300 hover:border-cyan-500/40',
    isFeatured: false,
    shortDescription: 'A collaborative online session with fellow students and team members, focused on discussions, learning, knowledge sharing, and working together as a community.',
    highlightsList: [
      'Team collaboration',
      'Online learning session',
      'Knowledge sharing',
      'Community interaction',
      'Peer learning'
    ],
    caption: `Some of the best learning happens when ideas are shared. 🚀

Collaborating with fellow students, exchanging perspectives, and learning together made this session a valuable experience. Every conversation brought new ideas, insights, and opportunities to grow. ✨`,
    tags: [
      '#Collaboration',
      '#Community',
      '#Teamwork',
      '#LearningTogether',
      '#GoogleMeet',
      '#StudentCommunity'
    ]
  },
  {
    id: 'product-presentation-discussion',
    title: 'Product Presentation & Team Discussion',
    category: 'community',
    categoryBadge: 'WORKSHOPS & SESSIONS',
    cornerBadge: 'PRODUCT PRESENTATION & DEMO',
    date: 'March 2026',
    dateFormatted: 'March 2026 · Interactive Session',
    sessionType: 'Interactive Learning Session',
    organization: 'DYPCOEI Tech & Design Discussion',
    association: 'Design & Innovation Group',
    image: '/images/product-presentation-discussion.webp',
    imageAlt: 'Product Presentation & Team Discussion during Online Session',
    downloadName: 'Mohit-Mundke-Product-Presentation-Discussion.jpg',
    badgeStyle: 'bg-gradient-to-r from-indigo-600/20 via-violet-600/20 to-blue-500/20 border border-indigo-500/40 text-indigo-300',
    pulseColor: 'bg-indigo-400',
    cardBg: 'from-indigo-950/20 via-[#09081c] to-[#030610]',
    cardBorder: 'hover:border-indigo-500/40',
    topGlow: 'bg-violet-600/10',
    bottomGlow: 'bg-blue-500/10',
    captionBg: 'bg-indigo-950/25 border-indigo-500/25',
    captionLabel: 'text-indigo-400',
    tagColor: 'text-indigo-300 hover:border-indigo-500/40',
    isFeatured: false,
    shortDescription: 'An interactive session involving product exploration, presentations, discussions, and collaborative learning with fellow participants.',
    highlightsList: [
      'Product presentation',
      'Interactive discussion',
      'Team participation',
      'Collaborative learning',
      'Knowledge exchange'
    ],
    caption: `Exploring ideas beyond theory through discussions, presentations, and collaboration. 💡

Sessions like these help transform learning into practical understanding and make the journey more engaging and meaningful.`,
    tags: [
      '#Workshop',
      '#Presentation',
      '#TeamCollaboration',
      '#Learning',
      '#Discussion',
      '#KnowledgeSharing'
    ]
  },
  {
    id: 'nano-banana-tutorial-session',
    title: 'Nano Banana Tutorial Session',
    category: 'community',
    categoryBadge: 'WORKSHOPS & TUTORIALS',
    cornerBadge: 'HANDS-ON TUTORIAL & WORKSHOP',
    date: 'March 2026',
    dateFormatted: 'March 2026 · Practical Workshop',
    sessionType: 'Tutorial & Knowledge Sharing Session',
    organization: 'DYPCOEI AI & Tools Workshop',
    association: 'AI & Creative Tech Exploration',
    image: '/images/nano-banana-tutorial-session.webp',
    imageAlt: 'Nano Banana Tutorial Presentation Session during Online Workshop',
    downloadName: 'Mohit-Mundke-Nano-Banana-Tutorial-Session.jpg',
    badgeStyle: 'bg-gradient-to-r from-violet-600/20 via-blue-600/20 to-purple-500/20 border border-violet-500/40 text-violet-300',
    pulseColor: 'bg-violet-400',
    cardBg: 'from-violet-950/20 via-[#070b19] to-[#030610]',
    cardBorder: 'hover:border-violet-500/40',
    topGlow: 'bg-blue-600/10',
    bottomGlow: 'bg-purple-600/10',
    captionBg: 'bg-violet-950/25 border-violet-500/25',
    captionLabel: 'text-violet-400',
    tagColor: 'text-violet-300 hover:border-violet-500/40',
    isFeatured: false,
    shortDescription: 'A hands-on tutorial session focused on exploring Nano Banana, sharing knowledge, demonstrating its capabilities, and helping participants understand the tool through practical examples.',
    highlightsList: [
      'Nano Banana tutorial',
      'Live demonstration',
      'Practical learning',
      'Knowledge sharing',
      'Interactive session'
    ],
    caption: `Sharing knowledge is one of the best ways to learn. 🚀

This Nano Banana tutorial session was focused on exploring new tools, demonstrating practical use cases, and making technology easier and more engaging for everyone involved. ✨`,
    tags: [
      '#NanoBanana',
      '#Tutorial',
      '#Workshop',
      '#Learning',
      '#TechCommunity',
      '#KnowledgeSharing'
    ]
  },
  {
    id: 'nptel-python-data-science',
    title: 'Python for Data Science',
    category: 'certificate',
    categoryBadge: 'CERTIFICATION',
    cornerBadge: 'NPTEL ONLINE CERTIFICATION',
    date: 'Jan–Feb 2026',
    dateFormatted: 'Jan–Feb 2026 · 4 Week Course',
    organization: 'NPTEL Online Certification · IIT Madras · SWAYAM',
    association: 'Ministry of Education (Govt. of India) & IIT Madras',
    issuedTo: 'Mohit Yogeshkumar Mundke',
    image: '/images/nptel-python-data-science.webp',
    imageAlt: 'Python for Data Science NPTEL Online Certification — IIT Madras — Mohit Yogeshkumar Mundke',
    downloadName: 'Mohit-Mundke-NPTEL-Python-Data-Science.jpg',
    badgeStyle: 'bg-gradient-to-r from-rose-600/20 via-red-500/20 to-amber-500/20 border-rose-500/40 text-rose-300',
    pulseColor: 'bg-rose-400',
    cardBg: 'from-rose-950/15 via-[#090614] to-[#030610]',
    cardBorder: 'hover:border-rose-500/40',
    topGlow: 'bg-rose-600/10',
    bottomGlow: 'bg-amber-600/10',
    captionBg: 'bg-rose-950/20 border-rose-500/20',
    captionLabel: 'text-rose-400',
    tagColor: 'text-amber-300 hover:border-rose-500/40',
    isFeatured: false,
    scoreDetails: {
      consolidated: '52%',
      assignments: '21.67 / 25',
      proctoredExam: '30 / 75',
      duration: 'Jan–Feb 2026 (4 Week Course)'
    },
    caption: `I am pleased to share that I have successfully completed the NPTEL Online Certification in Python for Data Science 🎓 offered by IIT Madras.

This course has strengthened my understanding of Python fundamentals, data handling, and key data science concepts 📊. It has been a valuable learning experience that contributed to building a strong foundation in this domain.

I sincerely thank the instructors and NPTEL for this opportunity 🙏.

I look forward to applying these skills in real-world projects and continuing my learning journey in data science 🚀.`,
    tags: [
      '#NPTEL',
      '#Python',
      '#DataScience',
      '#IITMadras',
      '#SkillDevelopment',
      '#ContinuousLearning'
    ]
  }
];

/* ─── BRAND LOGO COMPONENT ─── */
function Monogram({ size = 38, className = "" }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`nav-logo-box relative inline-flex items-center justify-center rounded-xl overflow-hidden border border-white/20 bg-gradient-to-br from-[#0c1022] via-[#050814] to-black shadow-lg shadow-violet-500/20 flex-shrink-0 transition-all duration-300 ease-out ${className}`}
      style={{ width: size, height: size, minWidth: size, minHeight: size }}
    >
      {!failed ? (
        <img
          src={getImageSrc('/images/mohit-mundke-logo-cropped-112.png')}
          alt="Mohit Mundke Logo"
          width={size}
          height={size}
          decoding="async"
          className="w-full h-full object-contain p-0.5 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] transition-transform duration-300 ease-out"
          onError={(e) => {
            if (e.currentTarget.src.indexOf('mohit-mundke-logo-cropped.webp') === -1 && e.currentTarget.src.indexOf('mohit-mundke-logo.webp') === -1) {
              e.currentTarget.src = getImageSrc('/images/mohit-mundke-logo-cropped.webp');
            } else if (e.currentTarget.src.indexOf('mohit-mundke-logo.webp') === -1) {
              e.currentTarget.src = getImageSrc('/images/mohit-mundke-logo.webp');
            } else {
              setFailed(true);
            }
          }}
        />
      ) : (
        <span className="font-heading font-black text-white tracking-tighter" style={{ fontSize: `${Math.round(size * 0.38)}px` }}>
          MM
        </span>
      )}
      <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#050814] shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
    </div>
  );
}

/* ─── DYNAMIC ATMOSPHERE COMPONENT (CURSOR-TRACKING AMBIENT GLOW) ─── */
function DynamicAtmosphere() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return;

    let raf = null;
    let moveThrottle = null;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let targetX = x;
    let targetY = y;
    let running = false;
    const root = document.documentElement;

    const stop = () => {
      running = false;
      if (raf) window.cancelAnimationFrame(raf);
      raf = null;
    };

    const animate = () => {
      if (!running) return;
      x += (targetX - x) * 0.12;
      y += (targetY - y) * 0.12;
      root.style.setProperty('--cursor-x', `${x.toFixed(1)}px`);
      root.style.setProperty('--cursor-y', `${y.toFixed(1)}px`);

      if (Math.abs(targetX - x) < 0.35 && Math.abs(targetY - y) < 0.35) {
        stop();
        return;
      }
      raf = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (running || document.hidden) return;
      running = true;
      raf = window.requestAnimationFrame(animate);
    };

    const onMove = (event) => {
      if (moveThrottle) return;
      moveThrottle = window.setTimeout(() => {
        moveThrottle = null;
      }, 32);
      targetX = event.clientX;
      targetY = event.clientY;
      start();
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    root.style.setProperty('--cursor-x', `${x}px`);
    root.style.setProperty('--cursor-y', `${y}px`);

    return () => {
      stop();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVisibility);
      if (moveThrottle) window.clearTimeout(moveThrottle);
    };
  }, []);

  return <div className="dynamic-atmosphere" aria-hidden="true" />;
}

/* ─── CANVAS PARTICLE BACKGROUND (OPTIMIZED 120FPS) ─── */
function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.innerWidth < 768) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    let animationId;
    let startTimer;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    const particleCount = Math.min(35, Math.floor(width / 40));
    const particles = [];
    const colors = ['139, 92, 246', '59, 130, 246', '6, 182, 212', '168, 85, 247'];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.35 + 0.1,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();
      }

      animationId = requestAnimationFrame(render);
    };

    // Defer background animation so initial FCP/LCP/TBT remain completely unblocked
    startTimer = window.setTimeout(render, 1200);

    return () => {
      if (startTimer) window.clearTimeout(startTimer);
      if (animationId) cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-80" />;
}

/* ─── PRELOADER COMPONENT ─── */
function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 220);
          return 100;
        }
        return prev + 20;
      });
    }, 45);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030508] text-white">
      <Monogram size={56} className="mb-4 animate-pulse" />
      <span className="font-heading font-extrabold text-lg gradient-text tracking-wider mb-2">
        MOHIT MUNDKE
      </span>
      <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden mb-2">
        <div
          className="h-full bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-400 transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="font-mono text-[11px] text-slate-500">{progress}%</span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PAGE 1: HOME (LANDING PAGE)
   ═══════════════════════════════════════════════════════════════════ */
function HomePage({ navigateTo }) {
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState('');
  const [delta, setDelta] = useState(160);

  const toRotate = [
    "AI & Data Science Student",
    "Google Student Ambassador",
    "AWS SBG Leader",
    "Aspiring Software Engineer"
  ];
  const period = 2000;

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, delta);

    return () => { clearInterval(ticker); };
  }, [text, delta]);

  const tick = () => {
    let i = loopNum % toRotate.length;
    let fullText = toRotate[i];
    let updatedText = isDeleting 
      ? fullText.substring(0, text.length - 1) 
      : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setDelta(prevDelta => prevDelta / 2);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setDelta(period);
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setDelta(350);
    }
  };

  return (
    <div className="page-container space-y-24">
      {/* ─── 1. HERO SECTION (MUNDKESPORTFOLIO VISUAL STAGE) ─── */}
      <section className="min-h-[85vh] flex items-center justify-center px-4 pt-6 pb-12">
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Status Badge */}
            <div className="status-badge">
              <span className="status-dot" />
              <span>Available for opportunities</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-[1.08]">
                <span className="text-xl sm:text-2xl font-mono text-cyan-400 font-normal block mb-1">Hello, I&apos;m</span>
                MOHIT <br className="hidden sm:inline" />
                <span className="gradient-text">MUNDKE</span>
              </h1>
              {/* Rotating Typewriter Role */}
              <div className="flex items-center justify-center lg:justify-start gap-1 min-h-[36px] text-lg sm:text-2xl font-heading font-semibold text-[#7c8bff]">
                <span className="role-text">{text || toRotate[0]}</span>
                <span className="text-cyan-400 font-light animate-pulse ml-0.5">|</span>
              </div>
            </div>

            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed font-body">
              Passionate about building efficient digital systems, exploring cloud computing, and turning ambitious ideas into real-world solutions. Student at <strong className="text-cyan-300 font-semibold">DYPCOEI Pune</strong>.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                onClick={() => navigateTo('/projects')}
                className="cta-primary px-7 py-3.5 text-xs sm:text-sm font-bold shadow-xl shadow-indigo-600/30 cursor-pointer"
              >
                <span>Explore My Work</span>
                <span className="text-sm">✦</span>
              </button>
              <button
                onClick={() => navigateTo('/aws-journey')}
                className="cta-aws px-6 py-3.5 text-xs sm:text-sm font-bold flex items-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer"
              >
                <span>AWS Journey</span>
                <AwsLogo className="w-4 h-4 inline-block" />
              </button>
              <button
                onClick={() => navigateTo('/contact')}
                className="cta-secondary px-6 py-3.5 text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <span>Let&apos;s Connect</span>
                <span>→</span>
              </button>
              <button
                onClick={() => navigateTo('/about')}
                className="px-5 py-3.5 rounded-xl text-xs font-mono text-slate-300 hover:text-cyan-400 hover:bg-white/5 transition-all cursor-pointer"
              >
                About Me 👤
              </button>
            </div>

            {/* Modern Squircle Socials */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-3">
              <span className="text-xs font-mono text-slate-400 mr-1">Connect with me</span>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link linkedin"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24Z" />
                </svg>
              </a>
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link github"
                aria-label="GitHub"
                title="GitHub"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
                </svg>
              </a>
              <a
                href={personalInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link instagram"
                aria-label="Instagram"
                title="Instagram"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href={personalInfo.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link whatsapp"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.53c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.03-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.17 1.75 2.67 4.24 3.75.59.26 1.05.41 1.41.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.17-.48-.3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right: Signature Concentric Orbital Rings & Arched Frame */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="hero-cinematic-stage">
              <div className="hero-ambient-glow" />

              {/* 3 Concentric Glowing Orbital Rings */}
              <div className="ring ring-3" />
              <div className="ring ring-2" />
              <div className="ring ring-1" />

              {/* Arched Portrait Frame with Animated Gradient Rim */}
              <div className="photo-frame">
                <div className="photo-inner">
                  <img
                    src={getImageSrc('/images/mohit-profile.webp')}
                    srcSet="/images/mohit-profile-360.jpg 360w, /images/mohit-profile.webp 576w"
                    sizes="320px"
                    alt="Mohit Mundke — AI & Data Science Student & Google Student Ambassador"
                    className="hero-portrait-img"
                    width="320"
                    height="420"
                    fetchpriority="high"
                    decoding="sync"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.removeAttribute('srcset');
                      if (target.src.indexOf('mohit-profile.jpg') === -1 && target.src.indexOf('mohit-avatar-fallback.svg') === -1) {
                        target.src = getImageSrc('/images/mohit-profile.jpg');
                      } else if (target.src.indexOf('mohit-avatar-fallback.svg') === -1) {
                        target.src = getImageSrc('/images/mohit-avatar-fallback.svg');
                      }
                    }}
                  />
                  <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#0b1220] via-[#0b1220]/70 to-transparent pointer-events-none" />
                </div>
                <div className="frame-glow" />
                <div className="frame-rim" aria-hidden="true" />
              </div>

              {/* Floating Frosted Glass Badges */}
              <div className="hero-float-badge hero-badge-tr">
                <span className="text-xl sm:text-2xl filter drop-shadow">🏆</span>
                <div className="flex flex-col text-left">
                  <span className="font-heading font-extrabold text-xs sm:text-sm text-white tracking-tight">Google Ambassador</span>
                  <span className="font-mono text-[10px] sm:text-xs text-slate-200 font-bold tracking-wide">GID: 5314 · Silver</span>
                </div>
              </div>

              <div className="hero-float-badge hero-badge-bl">
                <span className="text-xl sm:text-2xl filter drop-shadow">🚀</span>
                <div className="flex flex-col text-left">
                  <span className="font-heading font-extrabold text-xs sm:text-sm text-white tracking-tight">AI &amp; Data Science</span>
                  <span className="font-mono text-[10px] sm:text-xs text-cyan-300 font-bold tracking-wide">DYPCOEI Pune</span>
                </div>
              </div>

              <div className="hero-float-badge !top-auto !bottom-[-16px] !right-2 !bg-[#0b1220]/95 !border-[#FF9900]/40">
                <AwsLogo className="w-6 h-6 sm:w-7 sm:h-7 filter drop-shadow" />
                <div className="flex flex-col text-left">
                  <span className="font-heading font-extrabold text-xs sm:text-sm text-white tracking-tight">AWS SBG Leader</span>
                  <span className="font-mono text-[10px] sm:text-xs text-[#FFA724] font-bold tracking-wide">DYPCOEI · AY 26-27</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ─── 2. JOURNEY IN NUMBERS (COMPACT PREVIEW) ─── */}
      <section className="px-4 max-w-6xl mx-auto">
        <div className="text-center mb-8 reveal">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-violet-500/60" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400 font-semibold">
              — ACHIEVEMENTS &amp; MILESTONES —
            </span>
            <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-violet-500/60" />
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white tracking-tight mt-2">
            My Journey in <span className="gradient-text-pink">Numbers</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {statsData.map((stat, i) => (
            <div
              key={stat.label}
              onClick={() => stat.route && navigateTo(stat.route)}
              className={`reveal-up delay-${(i + 1) * 100} ${
                stat.isAws
                  ? 'glass-card-aws border border-[#FF9900]/40 hover:border-[#FF9900]/70 hover:shadow-lg hover:shadow-[#FF9900]/15 bg-gradient-to-br from-[#FF9900]/10 via-[#070c18] to-[#04060d]'
                  : 'glass-card border border-white/10 hover:border-violet-500/40'
              } p-5 sm:p-6 rounded-3xl relative overflow-hidden group flex flex-col justify-between items-center text-center cursor-pointer transition-all duration-300`}
            >
              <div className="corner-accent corner-tl" />
              <div className="corner-accent corner-tr" />
              <div className="corner-accent corner-bl" />
              <div className="corner-accent corner-br" />

              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl mb-3 group-hover:scale-110 transition-all duration-300 ${
                stat.isAws
                  ? 'bg-gradient-to-br from-[#FF9900]/25 via-amber-600/15 to-transparent border border-[#FF9900]/40 shadow-sm shadow-[#FF9900]/20 p-2'
                  : 'bg-gradient-to-br from-violet-600/20 via-blue-600/15 to-transparent border border-white/10'
              }`}>
                {stat.isAws ? <AwsLogo className="w-6 h-6 inline-block" /> : stat.icon}
              </div>
              <span className={`font-space font-extrabold text-2xl sm:text-3xl tracking-tight my-0.5 ${
                stat.isAws ? 'text-white group-hover:text-[#FFA724] transition-colors' : 'text-white'
              }`}>
                {stat.value}
              </span>
              <h3 className={`font-heading font-bold text-xs ${
                stat.isAws ? 'text-[#FFA724]' : 'text-white'
              }`}>{stat.label}</h3>
              <p className="font-mono text-[11px] text-slate-400">{stat.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
          <button
            onClick={() => navigateTo('/achievements')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#FF9900]/40 text-slate-300 hover:text-white transition-all group"
          >
            <AwsLogo className="w-3.5 h-3.5" />
            <span>Explore All Achievements &amp; AWS Milestones</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>

        <div className="flex items-center justify-center gap-4 mt-8 max-w-xl mx-auto opacity-75 text-center">
          <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          <p className="font-space italic text-xs text-slate-400 whitespace-nowrap">
            Constantly growing, always learning, forever building.
          </p>
          <span className="flex-1 h-[1px] bg-gradient-to-l from-transparent via-white/15 to-transparent" />
        </div>
      </section>

      {/* ─── 3. FEATURED PREVIEWS GRID ─── */}
      <section className="px-4 max-w-6xl mx-auto space-y-12">
        <div className="text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-violet-400 font-semibold block mb-1">EXPLORE THE PLATFORM</span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white">
            Discover <span className="gradient-text">My Work &amp; Story</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-8 rounded-3xl border border-white/10 flex flex-col justify-between group hover:border-violet-500/40 transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">🧠</span>
                <span className="font-mono text-xs text-violet-400">ABOUT ME</span>
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-2">
                Engineering student bridging software &amp; AI
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                Discover my authentic journey from foundational schooling to Computer Science Engineering (AI &amp; Data Science) at DYPCOEI Pune.
              </p>
            </div>
            <button
              onClick={() => navigateTo('/about')}
              className="text-xs font-bold text-violet-300 hover:text-white flex items-center gap-1.5 group-hover:translate-x-1 transition-all"
            >
              <span>Learn More About Me</span>
              <span>→</span>
            </button>
          </div>

          <div className="glass-card p-8 rounded-3xl border border-white/10 flex flex-col justify-between group hover:border-blue-500/40 transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">🛠️</span>
                <span className="font-mono text-xs text-blue-400">TECHNICAL CAPABILITIES</span>
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-2">
                Modern full-stack &amp; AI technologies
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                Interactive skill matrix across Python, React, Tailwind CSS, Google Gemini AI, SQL, and Developer Tools.
              </p>
            </div>
            <button
              onClick={() => navigateTo('/skills')}
              className="text-xs font-bold text-blue-300 hover:text-white flex items-center gap-1.5 group-hover:translate-x-1 transition-all"
            >
              <span>Explore All Skills &amp; Tools</span>
              <span>→</span>
            </button>
          </div>

          <div className="glass-card p-8 rounded-3xl border border-white/10 flex flex-col justify-between group hover:border-emerald-500/40 transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">💻</span>
                <span className="font-mono text-xs text-emerald-400">FEATURED WORK</span>
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-2">
                Wellness Healthcare, soilOsync &amp; GenAI Platforms
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                Real software built to solve human problems with digital wellness healthcare, precision agriculture, clean architecture, and performance.
              </p>
            </div>
            <button
              onClick={() => navigateTo('/projects')}
              className="text-xs font-bold text-emerald-300 hover:text-white flex items-center gap-1.5 group-hover:translate-x-1 transition-all"
            >
              <span>View All Featured Projects</span>
              <span>→</span>
            </button>
          </div>

          <div className="glass-card p-8 rounded-3xl border border-white/10 flex flex-col justify-between group hover:border-amber-500/40 transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">🏆</span>
                <span className="font-mono text-xs text-amber-400">LEADERSHIP &amp; EXPERIENCE</span>
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-2">
                Google Ambassador &amp; Full Stack Intern
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                Leading campus tech initiatives, driving Gemini AI sessions, and gaining applied engineering experience at Thiranex.
              </p>
            </div>
            <button
              onClick={() => navigateTo('/experience')}
              className="text-xs font-bold text-amber-300 hover:text-white flex items-center gap-1.5 group-hover:translate-x-1 transition-all"
            >
              <span>View Full Experience &amp; Timeline</span>
              <span>→</span>
            </button>
          </div>

          <div className="md:col-span-2 glass-card-aws p-8 sm:p-10 rounded-3xl border border-[#FF9900]/30 bg-gradient-to-br from-[#FF9900]/10 via-[#070c18] to-[#04060d] flex flex-col md:flex-row items-center justify-between gap-6 group hover:border-[#FF9900]/50 transition-all shadow-xl">
            <div className="space-y-3 max-w-2xl text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF9900]/15 border border-[#FF9900]/30 font-mono text-xs text-[#FFA724]">
                <AwsLogo className="w-3.5 h-3.5 inline-block" />
                <span>AWS STUDENT BUILDER GROUP · AY 2026–27</span>
              </div>
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                My <span className="gradient-text-aws">AWS Journey</span> &amp; Community Leadership
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Explore my progression from foundational cloud discovery to leading the <strong>AWS Student Builder Group at DYPCOEI Pune</strong>. Discover the 5-division core team, cloud roadmaps, technical workshops, hands-on architectures, and community initiatives.
              </p>
            </div>
            <button
              onClick={() => navigateTo('/aws-journey')}
              className="cta-aws px-7 py-3.5 rounded-xl text-xs sm:text-sm font-bold shrink-0 flex items-center gap-2.5 shadow-lg shadow-[#FF9900]/20 hover:scale-105 transition-transform cursor-pointer"
            >
              <AwsLogo className="w-5 h-5 shrink-0" />
              <span>Explore AWS Journey →</span>
            </button>
          </div>
        </div>
      </section>

      {/* ─── 4. BOTTOM CONNECT BANNER ─── */}
      <section className="px-4 max-w-5xl mx-auto pb-12">
        <div className="glass-card p-8 sm:p-12 rounded-3xl border-violet-500/40 text-center relative overflow-hidden bg-gradient-to-b from-violet-950/30 via-[#070b16] to-[#04060d]">
          <span className="font-mono text-xs uppercase tracking-widest text-violet-400 font-bold block mb-2">LET&apos;S CONNECT</span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white mb-4 tracking-tight">
            Ready to build something <span className="gradient-text">meaningful?</span>
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto mb-8 leading-relaxed">
            "I'm always excited to connect with people, explore new opportunities, collaborate on ideas, and learn from ambitious minds."
          </p>
          <button
            onClick={() => navigateTo('/contact')}
            className="cta-primary px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold shadow-xl shadow-violet-600/35"
          >
            Get In Touch →
          </button>
        </div>
      </section>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PAGE 2: ABOUT (DEDICATED ABOUT PAGE)
   ═══════════════════════════════════════════════════════════════════ */
function AboutPage({ navigateTo }) {
  return (
    <div className="page-container max-w-6xl mx-auto px-4 py-10 space-y-16">
      <div className="text-center reveal">
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-violet-500/60" />
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-violet-400 font-semibold">
            — WHO I AM —
          </span>
          <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-violet-500/60" />
        </div>
        <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight mt-2">
          About <span className="gradient-text">Me</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto mt-3 leading-relaxed">
          Engineering student bridging software development, AI fundamentals, and student community leadership.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-7 glass-card p-8 rounded-3xl flex flex-col justify-between">
          <div>
            <span className="font-mono text-xs text-violet-400 uppercase tracking-widest font-semibold block mb-2">
              BACKGROUND &amp; ASPIRATIONS
            </span>
            <h3 className="font-heading font-extrabold text-2xl text-white mb-4">
              Building software with intent, empathy, and AI curiosity.
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
              I am a B.Tech Computer Science Engineering student specializing in <strong>Artificial Intelligence &amp; Data Science</strong> at Dr. D. Y. Patil College of Engineering and Innovation, Varale, Pune (2025–2029).
            </p>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              My engineering philosophy revolves around solving human friction. Whether building wellness utilities like <em>FocusNext</em>, leading AI sessions as a <em>Google Student Ambassador</em>, or exploring full-stack web platforms, I strive to write code that makes a tangible difference.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-6 mt-6 border-t border-white/10 text-xs font-mono">
            <div>
              <p className="text-slate-500 uppercase text-[10px]">CURRENT FOCUS</p>
              <p className="text-white font-semibold mt-0.5">AI, Full-Stack &amp; Data</p>
            </div>
            <div>
              <p className="text-slate-500 uppercase text-[10px]">CAMPUS</p>
              <p className="text-white font-semibold mt-0.5">DYPCOEI, Pune</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-5 glass-card p-8 rounded-3xl flex flex-col justify-between bg-gradient-to-br from-violet-950/25 via-[#070b18] to-[#04060d]">
          <div>
            <span className="font-mono text-xs text-blue-400 uppercase tracking-widest font-semibold block mb-2">
              SPECIALIZATIONS
            </span>
            <h3 className="font-heading font-extrabold text-xl text-white mb-4">
              Key Focus Domains
            </h3>
            <ul className="space-y-3.5 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <span className="text-violet-400 text-sm mt-0.5 font-bold">✦</span>
                <span><strong>AI &amp; Data Science:</strong> Practical generative AI workflows, predictive models, data analysis with Python.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-blue-400 text-sm mt-0.5 font-bold">✦</span>
                <span><strong>Modern Web Development:</strong> Responsive client architectures using React, Tailwind CSS, and asynchronous APIs.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-cyan-400 text-sm mt-0.5 font-bold">✦</span>
                <span><strong>Tech Community Leadership:</strong> Organizing developer sessions and empowering student peers.</span>
              </li>
            </ul>
          </div>

          <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] text-emerald-400">
              ● Active GSA Ambassador (GID: 5314)
            </span>
            <span className="font-mono text-[11px] text-[#FFA724] inline-flex items-center gap-1.5">
              <AwsLogo className="w-3.5 h-3.5" /> AWS SBG Leader (AY 26-27)
            </span>
          </div>
        </div>

        <div className="md:col-span-12 glass-card p-8 rounded-3xl">
          <span className="font-mono text-xs text-purple-400 uppercase tracking-widest font-semibold block mb-3 text-center md:text-left">
            ENGINEERING PHILOSOPHY
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {coreBeliefs.map((b) => (
              <div key={b.title} className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                <span className="text-3xl block">{b.icon}</span>
                <h4 className="font-heading font-bold text-sm text-white">{b.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-8 pt-4">
        <div className="text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-violet-400 font-semibold block mb-1">PERSONAL TRAITS</span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
            More Than <span className="gradient-text">Just The Code</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {beyondTechData.map((item) => (
            <div key={item.title} className="glass-card p-6 rounded-3xl text-center flex flex-col justify-between items-center">
              <span className="text-4xl mb-3">{item.icon}</span>
              <div>
                <h3 className="font-heading font-bold text-sm text-white mb-2">{item.title}</h3>
                <p className="text-[11px] text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-8 text-center flex flex-wrap justify-center gap-4">
        <button
          onClick={() => navigateTo('/skills')}
          className="cta-primary px-7 py-3 rounded-xl text-xs font-bold"
        >
          Explore My Skills 🛠️ →
        </button>
        <button
          onClick={() => navigateTo('/projects')}
          className="cta-secondary px-7 py-3 rounded-xl text-xs font-semibold"
        >
          View My Projects 💻 →
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PAGE 3: SKILLS (DEDICATED SKILLS PAGE)
   ═══════════════════════════════════════════════════════════════════ */
function SkillsPage({ navigateTo }) {
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');

  const filteredCategories = skillCategories
    .filter((cat) => activeTab === 'all' || cat.id === activeTab)
    .map((cat) => ({
      ...cat,
      skills: cat.skills.filter(
        (s) =>
          s.name.toLowerCase().includes(search.toLowerCase()) ||
          s.tag.toLowerCase().includes(search.toLowerCase())
      )
    }))
    .filter((cat) => cat.skills.length > 0);

  return (
    <div className="page-container max-w-6xl mx-auto px-4 py-10 space-y-12">
      <div className="text-center reveal">
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-violet-500/60" />
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-violet-400 font-semibold">
            — TECHNICAL CAPABILITIES —
          </span>
          <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-violet-500/60" />
        </div>
        <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight mt-2">
          Skills &amp; <span className="gradient-text">Competencies</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto mt-3 leading-relaxed">
          A categorized exploration of my programming languages, frameworks, AI tools, and professional leadership skills.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-4 glass-card p-4 rounded-2xl border border-white/10">
        <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs font-mono">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'all'
                ? 'bg-violet-600 text-white font-bold shadow-md shadow-violet-600/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            All Categories
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTab === cat.id
                  ? 'bg-violet-600 text-white font-bold shadow-md shadow-violet-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="w-full md:w-64 relative">
          <input
            type="text"
            placeholder="Search skill (e.g. Python, React)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 font-mono"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-2 text-slate-400 hover:text-white text-xs"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <div className="space-y-10">
        {filteredCategories.map((cat) => (
          <div key={cat.id} className="glass-card p-8 rounded-3xl border border-white/10 space-y-6">
            <div>
              <h2 className="font-heading font-extrabold text-xl text-white">{cat.title}</h2>
              <p className="text-xs text-slate-400 mt-1">{cat.desc}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {cat.skills.map((s) => (
                <div
                  key={s.name}
                  className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-violet-500/40 hover:bg-white/10 transition-all group flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl group-hover:scale-110 transition-transform">{s.icon}</span>
                    <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded-full bg-violet-600/15 border border-violet-500/30 text-violet-300 font-semibold">
                      {s.level}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm text-white group-hover:text-violet-300 transition-colors">
                      {s.name}
                    </h3>
                    <p className="font-mono text-[11px] text-slate-400 mt-1">
                      {s.tag}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="text-center pt-6">
        <button
          onClick={() => navigateTo('/projects')}
          className="cta-primary px-8 py-3.5 rounded-xl text-xs sm:text-sm font-bold shadow-xl shadow-violet-600/30"
        >
          See Projects Built With These Skills 💻 →
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PAGE 4: EXPERIENCE (DEDICATED EXPERIENCE PAGE)
   ═══════════════════════════════════════════════════════════════════ */
function ExperiencePage({ navigateTo }) {
  return (
    <div className="page-container max-w-6xl mx-auto px-4 py-10 space-y-16">
      <div className="text-center reveal">
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-violet-500/60" />
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-violet-400 font-semibold">
            — CAREER PATHWAY —
          </span>
          <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-violet-500/60" />
        </div>
        <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight mt-2">
          Professional <span className="gradient-text">Experience</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto mt-3 leading-relaxed">
          Leadership milestones, applied software engineering internships, and tech community initiatives.
        </p>
      </div>

      <div className="glass-card p-8 sm:p-10 rounded-3xl border-violet-500/30 bg-gradient-to-br from-violet-950/30 via-[#070b16] to-[#04060d]">
        <div className="max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-widest text-blue-400 font-bold">FEATURED LEADERSHIP STORY</span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white mt-1 mb-4">
            Empowering student developers as a <span className="gradient-text">Google Ambassador</span>.
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
            Stepping up as a <strong>Google Student Ambassador (GID: 5314 · Silver Badge — The Navigator)</strong> transformed my perspective on technology. It taught me that impactful engineering is not only about writing clean code — it is about connecting with people, communicating possibilities, and empowering others to build.
          </p>
          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
            Through campus initiatives like <em>Fund My Crazy</em> and <em>Career Glow-up Night</em>, I organized sessions where students explored Google Gemini, discussed real project ideas, and learned how to leverage modern AI developer tools.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <p className="text-blue-400 font-bold">GID: 5314</p>
              <p className="text-slate-400 text-[11px] mt-0.5">Silver Badge Ambassador (The Navigator)</p>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <p className="text-violet-400 font-bold">Key Initiatives</p>
              <p className="text-slate-400 text-[11px] mt-0.5">Fund My Crazy · Glow-up Night</p>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <p className="text-cyan-400 font-bold">Core Focus</p>
              <p className="text-slate-400 text-[11px] mt-0.5">Gemini AI &amp; Developer Tools</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {experienceData.map((exp) => (
          <div
            key={exp.role}
            className="glass-card p-8 rounded-3xl border border-white/10 hover:border-violet-500/30 transition-all flex flex-col md:flex-row gap-6 items-start"
          >
            <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center shrink-0 ${
              exp.isAws
                ? 'bg-gradient-to-br from-[#FF9900]/25 via-amber-600/15 to-transparent border-[#FF9900]/40 shadow-lg shadow-[#FF9900]/20'
                : 'bg-gradient-to-br from-violet-600/20 via-blue-600/15 to-transparent border-white/10 text-2xl'
            }`}>
              {exp.isAws ? <AwsLogo className="w-8 h-8" /> : exp.icon}
            </div>

            <div className="flex-1 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white">{exp.role}</h3>
                  <p className="text-sm font-semibold text-violet-400 mt-0.5">{exp.company}</p>
                </div>
                <div className="flex flex-col items-end">
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-violet-600/15 border border-violet-500/30 text-violet-300 font-semibold">
                    {exp.badge}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 mt-1">{exp.period}</span>
                </div>
              </div>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                {exp.description}
              </p>

              <div className="space-y-1.5 text-xs text-slate-400">
                {exp.responsibilities.map((r, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-violet-400 font-bold">▸</span>
                    <span>{r}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {exp.skills.map((t) => (
                  <span key={t} className="tech-pill">{t}</span>
                ))}
              </div>

              {exp.ctaRoute && (
                <div className="pt-2">
                  <button
                    onClick={() => navigateTo(exp.ctaRoute)}
                    className="cta-aws px-5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 shadow-md shadow-[#FF9900]/20 hover:scale-105 transition-all cursor-pointer"
                  >
                    <span>{exp.ctaText || 'Explore More →'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="text-center pt-6">
        <button
          onClick={() => navigateTo('/contact')}
          className="cta-primary px-8 py-3.5 rounded-xl text-xs sm:text-sm font-bold shadow-xl shadow-violet-600/30"
        >
          Discuss Engineering Roles &amp; Opportunities →
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PAGE 4B: AWS JOURNEY (DEDICATED PREMIUM AWS & CLOUD SECTION)
   ═══════════════════════════════════════════════════════════════════ */
function AwsJourneyPage({ navigateTo }) {
  const [activeTab, setActiveTab] = useState('all');
  const [eventFilter, setEventFilter] = useState('all');
  const [selectedCertModal, setSelectedCertModal] = useState(null);

  const filteredEvents = awsEventsData.filter((ev) => {
    if (eventFilter === 'all') return true;
    if (eventFilter === 'upcoming') return ev.status === 'Upcoming';
    if (eventFilter === 'planning') return ev.status === 'In Planning';
    if (eventFilter === 'ongoing') return ev.status === 'Ongoing';
    return true;
  });

  return (
    <div className="page-container max-w-6xl mx-auto px-4 py-10 space-y-20">
      
      {/* ─── 1. HERO & STRATEGIC OVERVIEW ─── */}
      <div className="space-y-8 reveal">
        <div className="text-center space-y-4">
          <div className="flex justify-center mb-1">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#FF9900]/20 via-[#070c18] to-black border-2 border-[#FF9900]/40 shadow-[0_0_35px_rgba(255,153,0,0.3)] flex items-center justify-center p-3.5 group hover:scale-105 transition-transform duration-300">
              <AwsLogo className="w-full h-full drop-shadow-[0_2px_10px_rgba(255,153,0,0.4)]" />
            </div>
          </div>
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#FF9900]/60" />
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFA724] font-semibold">
              — AWS STUDENT BUILDER GROUP · DYPCOEI · AY 2026–27 —
            </span>
            <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#FF9900]/60" />
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight">
            My <span className="gradient-text-aws">AWS Journey</span>
          </h1>
          <p className="font-heading font-medium text-lg sm:text-xl text-slate-300 italic">
            Building, Leading, and Innovating in the Cloud.
          </p>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed pt-2">
            From discovering the fundamental architecture of cloud infrastructure to establishing and leading the <strong>AWS Student Builder Group at Dr. D. Y. Patil College of Engineering &amp; Innovation, Pune</strong>. This journey reflects a dedicated commitment to hands-on cloud skills, peer collaboration, and student community empowerment.
          </p>
        </div>

        {/* Quick Identity Pills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-4 rounded-2xl glass-card border border-[#FF9900]/25 bg-[#FF9900]/5 flex flex-col justify-between items-center">
            <div className="flex justify-center mb-1.5"><AwsLogo className="w-6 h-6" /></div>
            <span className="font-mono text-[10px] text-slate-400 uppercase font-semibold block">LEADERSHIP ROLE</span>
            <span className="font-heading font-bold text-xs sm:text-sm text-white">Student Builder Leader</span>
          </div>
          <div className="p-4 rounded-2xl glass-card border border-[#FF9900]/25 bg-[#FF9900]/5">
            <span className="text-2xl block mb-1">📅</span>
            <span className="font-mono text-[10px] text-slate-400 uppercase font-semibold block">ACADEMIC YEAR</span>
            <span className="font-heading font-bold text-xs sm:text-sm text-white">AY 2026–2027</span>
          </div>
          <div className="p-4 rounded-2xl glass-card border border-[#FF9900]/25 bg-[#FF9900]/5">
            <span className="text-2xl block mb-1">🏛️</span>
            <span className="font-mono text-[10px] text-slate-400 uppercase font-semibold block">CAMPUS CHAPTER</span>
            <span className="font-heading font-bold text-xs sm:text-sm text-white">DYPCOEI Pune</span>
          </div>
          <div className="p-4 rounded-2xl glass-card border border-[#FF9900]/25 bg-[#FF9900]/5">
            <span className="text-2xl block mb-1">🚀</span>
            <span className="font-mono text-[10px] text-slate-400 uppercase font-semibold block">TECHNICAL FOCUS</span>
            <span className="font-heading font-bold text-xs sm:text-sm text-white">Cloud Architecture &amp; AI</span>
          </div>
        </div>

        {/* Official Distinction & Integrity Notice */}
        <div className="p-4 rounded-2xl glass-card border border-white/10 bg-white/[0.02] flex items-start gap-3.5 text-xs text-slate-400 leading-relaxed">
          <span className="text-base text-amber-400 shrink-0 mt-0.5">ℹ️</span>
          <div>
            <strong className="text-slate-200">Campus Student Community Leadership:</strong> The AWS Student Builder Group at DYPCOEI is an authentic student-led technical chapter focused on peer learning, workshops, and student innovation. My role as Student Builder Group Leader represents campus student leadership and developer enablement, distinct from official AWS corporate employment or certification.
          </div>
        </div>

        {/* Interactive In-Page Navigation Strip */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs font-mono">
          {[
            { id: 'all', label: 'All Sections', icon: '✦' },
            { id: 'timeline', label: 'Timeline', icon: '⏳' },
            { id: 'leadership', label: 'Leadership', icon: '👑' },
            { id: 'team', label: 'Core Team', icon: '👥' },
            { id: 'events', label: 'Events', icon: '📅' },
            { id: 'skills', label: 'Cloud Skills', icon: '🛠️' },
            { id: 'credentials', label: 'Credentials', icon: '📜' },
            { id: 'impact', label: 'Impact', icon: '🌱' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === tab.id
                  ? 'bg-[#FF9900] text-black font-extrabold shadow-lg shadow-[#FF9900]/25 scale-105'
                  : 'bg-white/[0.04] border border-white/10 text-slate-400 hover:text-white hover:border-[#FF9900]/40'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ─── 2. THE PROGRESSION TIMELINE ─── */}
      {(activeTab === 'all' || activeTab === 'timeline') && (
        <section className="space-y-8">
          <div className="text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FFA724] font-semibold block mb-1">
              CHRONOLOGICAL EVOLUTION
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white">
              The <span className="gradient-text-aws">Progression Timeline</span>
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto mt-2">
              From discovering the cloud to establishing and leading an active campus community.
            </p>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l-2 border-[#FF9900]/30 space-y-8 max-w-4xl mx-auto">
            {awsProgressionTimeline.map((item) => (
              <div
                key={item.id}
                className="relative group"
              >
                {/* Node indicator */}
                <div className={`absolute -left-[31px] sm:-left-[39px] top-6 w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs transition-all ${
                  item.status === 'Completed'
                    ? 'bg-[#030508] border-emerald-400 text-emerald-400 shadow-lg shadow-emerald-500/20'
                    : item.status === 'Ongoing'
                    ? 'bg-[#030508] border-[#FF9900] text-[#FF9900] shadow-lg shadow-[#FF9900]/30 animate-pulse'
                    : 'bg-[#030508] border-cyan-400 text-cyan-400'
                }`}>
                  <span>{item.icon}</span>
                </div>

                <div className="glass-card-aws p-6 sm:p-7 rounded-2xl space-y-3 transition-all hover:translate-x-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300 font-bold">
                        PHASE {item.phase}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">{item.period}</span>
                    </div>
                    <span className={`font-mono text-[11px] px-2.5 py-0.5 rounded-full font-bold border ${
                      item.statusColor === 'emerald'
                        ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                        : item.statusColor === 'amber'
                        ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                        : 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300'
                    }`}>
                      {item.statusBadge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white">
                      {item.title}
                    </h3>
                    <p className="font-heading font-semibold text-xs sm:text-sm text-[#FFA724] mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tech-tag-aws">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ─── 3. AWS STUDENT BUILDER GROUP LEADERSHIP ─── */}
      {(activeTab === 'all' || activeTab === 'leadership') && (
        <section className="space-y-8">
          <div className="text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FFA724] font-semibold block mb-1">
              OFFICIAL MANDATE &amp; RESPONSIBILITIES
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white">
              Student Builder Group <span className="gradient-text-aws">Leadership</span>
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto mt-2">
              Empowering peers through technical vision, structured roadmaps, and sustainable builder culture.
            </p>
          </div>

          <div className="glass-card-aws p-8 sm:p-10 rounded-3xl border border-[#FF9900]/30 bg-gradient-to-br from-[#FF9900]/10 via-[#070c18] to-[#04060d] space-y-8 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF9900]/20 border border-[#FF9900]/40 text-xs font-mono text-[#FFA724] font-bold">
                  <span>👑</span>
                  <span>{awsLeadershipInfo.role} · {awsLeadershipInfo.academicYear}</span>
                </div>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                  Leading the Technical Community at <span className="text-[#FF9900]">DYPCOEI Pune</span>
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {awsLeadershipInfo.mission}
                </p>

                <div className="space-y-2 pt-2">
                  <h4 className="font-mono text-xs text-[#FFA724] uppercase font-bold tracking-wider">
                    Core Leadership Responsibilities:
                  </h4>
                  <div className="space-y-1.5 text-xs text-slate-300">
                    {awsLeadershipInfo.responsibilities.map((resp, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <span className="text-[#FF9900] font-bold">▸</span>
                        <span>{resp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Faculty Advisory Card */}
              <div className="lg:col-span-4 p-6 rounded-2xl bg-black/40 border border-white/10 space-y-4">
                <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                  <span className="text-lg">🏛️</span>
                  <div>
                    <h4 className="font-heading font-bold text-xs text-white uppercase tracking-wider">FACULTY ADVISORY</h4>
                    <p className="font-mono text-[10px] text-slate-400">Department of AI &amp; Data Science</p>
                  </div>
                </div>

                <div className="space-y-3 text-xs">
                  {awsLeadershipInfo.facultyAdvisors.map((fac) => (
                    <div key={fac.name} className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                      <p className="font-heading font-bold text-white text-xs">{fac.name}</p>
                      <p className="font-mono text-[11px] text-[#FFA724]">{fac.title}</p>
                      <p className="font-mono text-[10px] text-slate-400">{fac.dept}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 6 Core Mission Pillars */}
            <div className="pt-6 border-t border-white/10 space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-slate-400 font-bold block text-center">
                COMMUNITY MISSION &amp; STRATEGIC PILLARS
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {awsLeadershipInfo.pillars.map((pill) => (
                  <div key={pill.title} className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#FF9900]/30 transition-all">
                    <span className="text-2xl block mb-2">{pill.icon}</span>
                    <h4 className="font-heading font-bold text-sm text-white">{pill.title}</h4>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">{pill.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── 4. CORE TEAM AND COMMUNITY BUILDING ─── */}
      {(activeTab === 'all' || activeTab === 'team') && (
        <section className="space-y-8">
          <div className="text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FFA724] font-semibold block mb-1">
              LEADERSHIP STRUCTURE
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white">
              Core Team &amp; <span className="gradient-text-aws">Community Building</span>
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto mt-2">
              An elegant visual representation of the AWS Student Builder Group&apos;s organizational structure.
            </p>
          </div>

          <div className="space-y-6 max-w-5xl mx-auto">
            {/* Group Leader Node (Top of Hierarchy) */}
            <div className="flex justify-center">
              <div className="w-full max-w-xl glass-card-aws p-6 sm:p-7 rounded-3xl border-2 border-[#FF9900] bg-gradient-to-r from-[#FF9900]/15 via-[#070c18] to-[#FF9900]/10 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF9900]/15 rounded-full blur-2xl pointer-events-none" />
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
                  <div className="w-16 h-16 rounded-2xl bg-[#FF9900] flex items-center justify-center shrink-0 shadow-lg shadow-[#FF9900]/30 p-2">
                    <AwsLogo white={false} className="w-full h-full" />
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#FF9900]/20 text-[#FFA724] text-[10px] font-mono font-bold uppercase">
                      STUDENT BUILDER GROUP LEADER
                    </div>
                    <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
                      Mohit Mundke
                    </h3>
                    <p className="font-mono text-xs text-slate-300">
                      2nd Year · AI &amp; Data Science · DYPCOEI Pune
                    </p>
                    <p className="text-slate-400 text-xs leading-relaxed pt-1">
                      Directing community vision, coordinating the 5 functional divisions, liaising with faculty coordinators, and empowering campus builders.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Connector line */}
            <div className="flex justify-center">
              <div className="w-0.5 h-8 bg-gradient-to-b from-[#FF9900] to-white/20" />
            </div>

            {/* 5 Core Positions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {awsCoreTeamMembers.filter((m) => !m.isLeader).map((mem) => (
                <div
                  key={mem.name}
                  className="glass-card p-6 rounded-2xl border border-white/10 hover:border-[#FF9900]/40 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{mem.icon}</span>
                      <span className="font-mono text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300">
                        CORE LEAD
                      </span>
                    </div>

                    <div>
                      <span className="font-mono text-[11px] text-[#FFA724] font-bold block uppercase tracking-wider">
                        {mem.position}
                      </span>
                      <h4 className="font-heading font-extrabold text-base sm:text-lg text-white mt-0.5">
                        {mem.name}
                      </h4>
                      <p className="font-mono text-[11px] text-slate-400">
                        {mem.academicYear}
                      </p>
                    </div>

                    <p className="text-slate-300 text-xs leading-relaxed pt-1">
                      {mem.responsibilities}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 mt-4 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>{mem.institution}</span>
                    <span className="text-[#FF9900]">AY 2026–27</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── 5. EVENTS & INITIATIVES ─── */}
      {(activeTab === 'all' || activeTab === 'events') && (
        <section className="space-y-8">
          <div className="text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FFA724] font-semibold block mb-1">
              CAMPUS ACTIVITIES &amp; WORKSHOPS
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white">
              Events &amp; <span className="gradient-text-aws">Initiatives</span>
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto mt-2">
              Interactive technical workshops, hands-on bootcamps, and student innovation sprints.
            </p>
          </div>

          {/* Event Filter Pills */}
          <div className="flex items-center justify-center gap-2 text-xs font-mono">
            {[
              { id: 'all', label: 'All Initiatives' },
              { id: 'upcoming', label: 'Upcoming' },
              { id: 'planning', label: 'In Planning' },
              { id: 'ongoing', label: 'Ongoing Sprints' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setEventFilter(f.id)}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  eventFilter === f.id
                    ? 'bg-[#FF9900] text-black font-bold shadow-md shadow-[#FF9900]/20'
                    : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredEvents.map((ev) => (
              <div
                key={ev.id}
                className="glass-card-aws p-7 rounded-3xl border border-white/10 hover:border-[#FF9900]/40 transition-all flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[#FFA724] font-semibold uppercase">
                      {ev.category}
                    </span>
                    <span className={`font-mono text-[10px] px-2.5 py-0.5 rounded-full font-bold border ${
                      ev.statusColor === 'amber'
                        ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                        : ev.statusColor === 'cyan'
                        ? 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300'
                        : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                    }`}>
                      {ev.statusBadge}
                    </span>
                  </div>

                  <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white">
                    {ev.title}
                  </h3>

                  <div className="grid grid-cols-2 gap-2 text-xs font-mono text-slate-400 bg-white/[0.02] p-3 rounded-xl border border-white/5">
                    <div>
                      <span className="text-[10px] uppercase text-slate-500 block">TIMELINE</span>
                      <span className="text-slate-300 font-semibold">{ev.date}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-slate-500 block">VENUE</span>
                      <span className="text-slate-300 font-semibold">{ev.venue}</span>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs text-slate-300">
                    <p><strong className="text-white">Role:</strong> {ev.role}</p>
                    <p className="text-slate-400 leading-relaxed">{ev.description}</p>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 font-bold block">
                      KEY TOPICS:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {ev.keyTopics.map((top) => (
                        <span key={top} className="tech-tag-aws">{top}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-500">AY 2026–27 Series</span>
                  <span className="text-[#FFA724] font-semibold">{ev.linkText}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 rounded-2xl glass-card border border-white/10 text-center text-xs text-slate-400 max-w-2xl mx-auto">
            🚀 <strong>Dynamic Community Calendar:</strong> More technical workshops, guest speaker sessions, and cloud hackathons will be published here as they take place throughout the academic year.
          </div>
        </section>
      )}

      {/* ─── 6. AWS SKILLS & TECHNICAL GROWTH ─── */}
      {(activeTab === 'all' || activeTab === 'skills') && (
        <section className="space-y-8">
          <div className="text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FFA724] font-semibold block mb-1">
              HONEST PROFICIENCY MATRIX
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white">
              AWS Skills &amp; <span className="gradient-text-aws">Technical Growth</span>
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto mt-2">
              Distinguishing between foundational concepts, hands-on console experience, and continuous learning.
            </p>
          </div>

          <div className="space-y-8">
            {/* Category A: Cloud Computing */}
            <div className="glass-card-aws p-7 rounded-3xl border border-white/10 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">🏛️</span>
                <div>
                  <h3 className="font-heading font-extrabold text-lg text-white">Cloud Computing Foundations</h3>
                  <p className="font-mono text-xs text-slate-400">Core architectural concepts and global cloud paradigms</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {awsSkillsMatrix.cloudComputing.map((item) => (
                  <div key={item.name} className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#FF9900]/15 text-[#FFA724] font-bold">
                        {item.level}
                      </span>
                    </div>
                    <h4 className="font-heading font-bold text-sm text-white">{item.name}</h4>
                    <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Category B: Cloud Services */}
            <div className="glass-card-aws p-7 rounded-3xl border border-white/10 space-y-4">
              <div className="flex items-center gap-2.5">
                <AwsLogo className="w-7 h-7" />
                <div>
                  <h3 className="font-heading font-extrabold text-lg text-white">AWS Cloud Services</h3>
                  <p className="font-mono text-xs text-slate-400">Practically explored and utilized service components</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {awsSkillsMatrix.cloudServices.map((srv) => (
                  <div key={srv.name} className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xl">{srv.icon}</span>
                      <span className={`font-mono text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        srv.level === 'Hands-on'
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                          : srv.level === 'Learning'
                          ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                          : 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                      }`}>
                        {srv.level}
                      </span>
                    </div>
                    <h4 className="font-heading font-bold text-sm text-white">{srv.name}</h4>
                    <p className="text-slate-400 text-xs leading-relaxed">{srv.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Category C: Development & AI */}
            <div className="glass-card-aws p-7 rounded-3xl border border-white/10 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">⚡</span>
                <div>
                  <h3 className="font-heading font-extrabold text-lg text-white">Development &amp; AI Integration</h3>
                  <p className="font-mono text-xs text-slate-400">Languages, machine learning, and frontend integration stack</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {awsSkillsMatrix.developmentAi.map((dev) => (
                  <div key={dev.name} className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xl">{dev.icon}</span>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 font-bold">
                        {dev.level}
                      </span>
                    </div>
                    <h4 className="font-heading font-bold text-sm text-white">{dev.name}</h4>
                    <p className="text-slate-400 text-xs leading-relaxed">{dev.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── 7. CERTIFICATIONS, BADGES & ACHIEVEMENTS ─── */}
      {(activeTab === 'all' || activeTab === 'credentials') && (
        <section className="space-y-8">
          <div className="text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FFA724] font-semibold block mb-1">
              OFFICIAL VERIFIED CREDENTIALS
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white">
              Certifications &amp; <span className="gradient-text-aws">Achievements</span>
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto mt-2">
              Official learning certificates, campus appointments, and Skill Builder milestones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {awsCredentialsData.map((cred) => (
              <div
                key={cred.id}
                className="glass-card-aws p-7 rounded-3xl border border-white/10 hover:border-[#FF9900]/40 transition-all flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl flex items-center">{cred.id.includes('aws') || cred.id.includes('sbg') ? <AwsLogo className="w-8 h-8" /> : cred.icon}</span>
                    <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 font-bold">
                      {cred.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-heading font-extrabold text-base sm:text-lg text-white">
                      {cred.title}
                    </h3>
                    <p className="font-mono text-xs text-[#FFA724] mt-0.5">
                      {cred.issuer}
                    </p>
                    <p className="font-mono text-[10px] text-slate-400 mt-0.5">
                      {cred.date}
                    </p>
                  </div>

                  <p className="text-slate-300 text-xs leading-relaxed">
                    {cred.desc}
                  </p>

                  {/* Certificate Image Thumbnail Preview if available */}
                  {cred.image && (
                    <div
                      onClick={() => setSelectedCertModal(cred)}
                      className="relative rounded-xl overflow-hidden border border-white/15 bg-black/40 cursor-pointer group/img aspect-[16/10] flex items-center justify-center"
                    >
                      <img
                        src={getImageSrc(cred.image)}
                        alt={cred.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-mono font-bold">
                        <span>🔍 Inspect Certificate</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                  {cred.image ? (
                    <button
                      onClick={() => setSelectedCertModal(cred)}
                      className="text-[#FFA724] hover:text-white font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <span>View Verified Credential ✦</span>
                    </button>
                  ) : (
                    <span className="text-slate-400">{cred.type}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ─── 8. AWS COMMUNITY IMPACT ("BUILDING BEYOND MYSELF") ─── */}
      {(activeTab === 'all' || activeTab === 'impact') && (
        <section className="space-y-8">
          <div className="text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FFA724] font-semibold block mb-1">
              STUDENT COMMUNITY CONTRIBUTION
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white">
              Building <span className="gradient-text-aws">Beyond Myself</span>
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto mt-2">
              How student leadership contributes to peer learning, collaboration, and real community growth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {awsImpactHighlights.map((imp) => (
              <div
                key={imp.title}
                className="glass-card-aws p-7 rounded-3xl border border-white/10 hover:border-[#FF9900]/30 transition-all space-y-3"
              >
                <span className="text-3xl block">{imp.icon}</span>
                <h3 className="font-heading font-bold text-base sm:text-lg text-white">
                  {imp.title}
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {imp.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ─── 9. BOTTOM CONNECT & INVOLVEMENT BANNER ─── */}
      <section className="pt-6">
        <div className="glass-card-aws p-8 sm:p-12 rounded-3xl border border-[#FF9900]/30 bg-gradient-to-r from-[#FF9900]/15 via-[#070b16] to-[#04060d] text-center space-y-4 shadow-2xl relative overflow-hidden">
          <div className="flex justify-center mb-1">
            <div className="w-12 h-12 rounded-2xl bg-[#FF9900]/20 border border-[#FF9900]/40 flex items-center justify-center p-2 shadow-lg shadow-[#FF9900]/20">
              <AwsLogo className="w-full h-full" />
            </div>
          </div>
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FFA724] font-bold block">
              JOIN THE BUILDER COMMUNITY
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white tracking-tight">
              Ready to collaborate or <span className="gradient-text-aws">learn together?</span>
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Whether you are an engineering student at DYPCOEI looking to explore the cloud, a fellow developer, or an industry mentor interested in supporting student builders, let&apos;s connect!
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-4">
            <button
              onClick={() => navigateTo('/contact')}
              className="cta-aws px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold shadow-lg shadow-[#FF9900]/30 cursor-pointer flex items-center gap-2"
            >
              <AwsLogo className="w-4 h-4" />
              <span>Get in Touch Directly →</span>
            </button>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-secondary px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold hover:border-[#FF9900]/50"
            >
              Connect on LinkedIn ↗
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="px-6 py-3.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-slate-300 hover:text-white hover:bg-white/10 transition-all"
            >
              Email Mohit ✉️
            </a>
          </div>
        </div>
      </section>

      {/* ─── CERTIFICATE INSPECTION LIGHTBOX MODAL ─── */}
      {selectedCertModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedCertModal(null)}
        >
          <div
            className="relative max-w-4xl w-full glass-card p-6 sm:p-8 rounded-3xl border border-[#FF9900]/40 bg-[#060914] space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <AwsLogo className="w-4 h-4" />
                  <span className="font-mono text-xs text-[#FFA724] font-bold uppercase">
                    {selectedCertModal.issuer}
                  </span>
                </div>
                <h3 className="font-heading font-extrabold text-lg sm:text-2xl text-white mt-1">
                  {selectedCertModal.title}
                </h3>
                <p className="font-mono text-xs text-slate-400 mt-0.5">
                  Issued to: <strong>Mohit Mundke</strong> · {selectedCertModal.date}
                </p>
              </div>

              <button
                onClick={() => setSelectedCertModal(null)}
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white flex items-center justify-center text-lg transition-colors cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>

            {selectedCertModal.image && (
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/50 shadow-inner">
                <img
                  src={getImageSrc(selectedCertModal.image)}
                  alt={selectedCertModal.title}
                  decoding="async"
                  className="w-full h-auto object-contain max-h-[60vh] mx-auto"
                />
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <p className="text-xs text-slate-400">
                Official credential verified in Mohit&apos;s achievement portfolio.
              </p>

              <div className="flex items-center gap-3">
                {selectedCertModal.image && (
                  <a
                    href={getDownloadImageSrc(selectedCertModal.image, selectedCertModal.downloadName)}
                    download={selectedCertModal.downloadName || 'certificate.jpg'}
                    target="_blank"
                    className="cta-aws px-5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 shadow-md shadow-[#FF9900]/20"
                  >
                    <span>Download Official Image</span>
                    <span>📥</span>
                  </a>
                )}
                <button
                  onClick={() => setSelectedCertModal(null)}
                  className="cta-secondary px-5 py-2.5 rounded-xl text-xs font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PAGE 5: PROJECTS (DEDICATED PROJECTS PAGE)
   ═══════════════════════════════════════════════════════════════════ */
function ProjectsPage({ navigateTo }) {
  const [projectIndex, setProjectIndex] = useState(0);
  const [projectTab, setProjectTab] = useState('overview');

  const currentProject = projectsData[projectIndex] || projectsData[0];

  const handlePrev = () => {
    setProjectIndex((prev) => (prev - 1 + projectsData.length) % projectsData.length);
  };
  const handleNext = () => {
    setProjectIndex((prev) => (prev + 1) % projectsData.length);
  };

  return (
    <div className="page-container max-w-6xl mx-auto px-4 py-10 space-y-16">
      <div className="text-center reveal">
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-violet-500/60" />
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-violet-400 font-semibold">
            — FEATURED WORK —
          </span>
          <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-violet-500/60" />
        </div>
        <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight mt-2">
          Projects I&apos;ve <span className="gradient-text-pink">Built</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto mt-3 leading-relaxed">
          Real projects designed to solve meaningful problems through technology, AI, and user-centric thinking.
        </p>
      </div>

      <div className="glass-card rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-[#060914]/95">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[540px]">
          
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative bg-gradient-to-br from-[#070b18] via-[#050814] to-[#03050c] border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden group">
            <div className="corner-accent corner-tl" />
            <div className="corner-accent corner-tr" />
            <div className="corner-accent corner-bl" />
            <div className="corner-accent corner-br" />

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between text-xs font-mono relative z-10">
              <span className="px-3 py-1 rounded-full bg-violet-600/15 border border-violet-500/30 text-violet-300 font-semibold tracking-wide">
                {currentProject.badge1}
              </span>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-[11px] text-emerald-400 font-bold tracking-wider uppercase">FEATURED WORK</span>
              </div>
            </div>

            <div className="my-auto py-8 text-center relative z-10">
              <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-violet-600/30 to-blue-600/30 border border-violet-500/40 flex items-center justify-center text-5xl mb-5 shadow-2xl shadow-violet-600/30 group-hover:scale-105 transition-transform duration-500">
                {currentProject.visualIcon || '💻'}
              </div>
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
                {currentProject.name}
              </h3>
              <p className="font-space text-xs sm:text-sm text-slate-300 font-medium italic mt-2 max-w-md mx-auto">
                "{currentProject.tagline}"
              </p>
            </div>

            <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {currentProject.technologies.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] px-3 py-1 rounded-full bg-white/5 border border-white/10 text-violet-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                {currentProject.visualHighlight}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-[#080d1e]/90">
            <div>
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                <span className="font-space font-extrabold text-2xl sm:text-3xl gradient-text-pink tracking-tight">
                  0{projectIndex + 1} <span className="text-slate-600 text-lg font-normal">/ 0{projectsData.length}</span>
                </span>
                <span className="font-mono text-xs text-amber-300 px-2.5 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/20 font-bold">
                  {currentProject.badge2}
                </span>
              </div>

              <h4 className="font-heading font-extrabold text-xl sm:text-2xl text-white mb-3">
                {currentProject.name}
              </h4>

              <div className="flex gap-3 border-b border-white/10 pb-2 mb-4 text-xs font-mono">
                <button
                  onClick={() => setProjectTab('overview')}
                  className={`pb-1 transition-all ${
                    projectTab === 'overview'
                      ? 'text-white font-bold border-b-2 border-violet-500'
                      : 'text-slate-400 hover:text-white border-b-2 border-transparent'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setProjectTab('problem_solution')}
                  className={`pb-1 transition-all ${
                    projectTab === 'problem_solution'
                      ? 'text-white font-bold border-b-2 border-violet-500'
                      : 'text-slate-400 hover:text-white border-b-2 border-transparent'
                  }`}
                >
                  Problem &amp; Solution
                </button>
                <button
                  onClick={() => setProjectTab('features')}
                  className={`pb-1 transition-all ${
                    projectTab === 'features'
                      ? 'text-white font-bold border-b-2 border-violet-500'
                      : 'text-slate-400 hover:text-white border-b-2 border-transparent'
                  }`}
                >
                  Features
                </button>
              </div>

              {projectTab === 'overview' && (
                <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 animate-in fade-in duration-300">
                  <p>{currentProject.description}</p>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1 text-xs">
                    <p><strong className="text-violet-400 font-mono">🎯 Purpose:</strong> {currentProject.purpose}</p>
                    <p><strong className="text-blue-400 font-mono">👥 Users:</strong> {currentProject.targetUsers}</p>
                  </div>
                </div>
              )}

              {projectTab === 'problem_solution' && (
                <div className="space-y-3 text-xs sm:text-sm mb-6 animate-in fade-in duration-300">
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-slate-300">
                    <strong className="text-red-400 block mb-1 text-xs font-mono uppercase">Problem:</strong>
                    <p className="text-xs leading-relaxed">{currentProject.problem}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-slate-300">
                    <strong className="text-emerald-400 block mb-1 text-xs font-mono uppercase">Solution:</strong>
                    <p className="text-xs leading-relaxed">{currentProject.solution}</p>
                  </div>
                </div>
              )}

              {projectTab === 'features' && (
                <div className="space-y-2 text-xs text-slate-300 mb-6 animate-in fade-in duration-300">
                  {currentProject.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-violet-400 font-bold mt-0.5">✦</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3 mb-6">
                <a
                  href={currentProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-primary px-5 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-violet-600/30"
                >
                  View Project ↗
                </a>
                <a
                  href={currentProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-secondary px-5 py-2.5 rounded-xl text-xs font-semibold"
                >
                  GitHub Repository 🐙 ↗
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full glass-card border border-white/15 flex items-center justify-center text-white hover:border-violet-500 hover:bg-violet-600/20 transition-all text-sm"
                title="Previous Project"
              >
                ←
              </button>

              <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-600 via-pink-500 to-blue-500 transition-all duration-500 ease-out"
                  style={{
                    width: `${((projectIndex + 1) / projectsData.length) * 100}%`
                  }}
                />
              </div>

              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full glass-card border border-white/15 flex items-center justify-center text-white hover:border-violet-500 hover:bg-violet-600/20 transition-all text-sm"
                title="Next Project"
              >
                →
              </button>
            </div>
          </div>

        </div>
      </div>

      <div className="space-y-6 pt-4">
        <h3 className="font-heading font-bold text-xl text-white">All Project Case Studies</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectsData.map((p) => (
            <div key={p.id} className="glass-card p-6 rounded-3xl border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-3xl">{p.visualIcon}</span>
                <span className="font-mono text-xs text-violet-400 font-semibold">{p.badge1}</span>
              </div>
              <h4 className="font-heading font-bold text-lg text-white">{p.name}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{p.description}</p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {p.technologies.map((t) => (
                  <span key={t} className="tech-pill">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PAGE 6: EDUCATION — PREMIUM INTERACTIVE VERTICAL TIMELINE (120FPS GPU)
   ═══════════════════════════════════════════════════════════════════ */
function EducationPage({ navigateTo }) {
  const containerRef = useRef(null);
  const spineRef = useRef(null);
  const activeLineRef = useRef(null);
  const glowTipRef = useRef(null);

  // Cached layout metrics between first and last node centers
  const metricsRef = useRef({
    startY: 54,
    totalDistance: 600,
    firstNodeDocY: 0,
    lastNodeDocY: 0,
    nodeFractions: [0, 0.33, 0.66, 1.0]
  });

  useEffect(() => {
    let ticking = false;

    // Measure exact center positions of first and last nodes
    const measurePositions = () => {
      if (!containerRef.current) return;
      const milestoneEls = containerRef.current.querySelectorAll('.education-milestone-item');
      if (!milestoneEls || milestoneEls.length === 0) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const containerTopDoc = containerRect.top + window.scrollY;

      const firstEl = milestoneEls[0];
      const lastEl = milestoneEls[milestoneEls.length - 1];

      const firstCircle = firstEl.querySelector('.timeline-node-circle');
      const lastCircle = lastEl.querySelector('.timeline-node-circle');

      const firstCircleRect = firstCircle ? firstCircle.getBoundingClientRect() : { top: firstEl.getBoundingClientRect().top + 32, height: 44 };
      const lastCircleRect = lastCircle ? lastCircle.getBoundingClientRect() : { top: lastEl.getBoundingClientRect().top + 32, height: 44 };

      const firstNodeDocY = firstCircleRect.top + window.scrollY + (firstCircleRect.height / 2);
      const lastNodeDocY = lastCircleRect.top + window.scrollY + (lastCircleRect.height / 2);

      const startY = firstNodeDocY - containerTopDoc;
      const endY = lastNodeDocY - containerTopDoc;
      const totalDistance = Math.max(1, endY - startY);

      const nodeFractions = Array.from(milestoneEls).map((el) => {
        const circle = el.querySelector('.timeline-node-circle');
        const cRect = circle ? circle.getBoundingClientRect() : { top: el.getBoundingClientRect().top + 32, height: 44 };
        const docY = cRect.top + window.scrollY + (cRect.height / 2);
        return Math.min(1, Math.max(0, (docY - firstNodeDocY) / totalDistance));
      });

      metricsRef.current = {
        startY,
        totalDistance,
        firstNodeDocY,
        lastNodeDocY,
        nodeFractions
      };

      if (spineRef.current) {
        spineRef.current.style.top = `${startY}px`;
        spineRef.current.style.height = `${totalDistance}px`;
      }

      updateTimeline();
    };

    // Real-time zero-lag GPU progress update (Strict Point 0 -> Point 100%)
    const updateTimeline = () => {
      const { totalDistance, firstNodeDocY, lastNodeDocY, nodeFractions } = metricsRef.current;
      if (!totalDistance || totalDistance <= 1 || !containerRef.current) {
        ticking = false;
        return;
      }

      // Activation point when scrolling: reaches the center line of viewport
      const triggerY = window.scrollY + (window.innerHeight * 0.5);

      // Progress starts strictly at 0% at first node and reaches 100% at last node
      const rawProgress = (triggerY - firstNodeDocY) / (lastNodeDocY - firstNodeDocY);
      const progress = Math.min(1, Math.max(0, rawProgress));

      // Direct GPU transform update on DOM elements (zero lag, zero layout reflow!)
      if (activeLineRef.current) {
        activeLineRef.current.style.transform = `scaleY(${progress})`;
      }
      if (glowTipRef.current) {
        const tipY = progress * totalDistance;
        glowTipRef.current.style.transform = `translate3d(-50%, ${tipY}px, 0)`;
        glowTipRef.current.style.opacity = progress > 0 ? '1' : '0';
      }

      // Activate nodes & cards strictly when line reaches their real position
      const circles = containerRef.current.querySelectorAll('.timeline-node-circle');
      const cards = containerRef.current.querySelectorAll('.timeline-card-glass');
      for (let i = 0; i < circles.length; i++) {
        const isActive = progress >= (nodeFractions[i] || 0);
        circles[i].classList.toggle('active', isActive);
        if (cards[i]) {
          cards[i].classList.toggle('active', isActive);
        }
      }

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateTimeline);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', measurePositions, { passive: true });

    // Initial measurement
    const timer = setTimeout(measurePositions, 60);

    // One-time card reveal observer (GPU-accelerated, unobserves once visible)
    let cardObserver;
    if ('IntersectionObserver' in window && containerRef.current) {
      cardObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '40px 0px 40px 0px' }
      );
      const wrappers = containerRef.current.querySelectorAll('.timeline-card-wrapper');
      wrappers.forEach((w) => cardObserver.observe(w));
    }

    return () => {
      clearTimeout(timer);
      if (cardObserver) cardObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', measurePositions);
    };
  }, []);

  return (
    <div className="page-container max-w-6xl mx-auto px-4 py-10 space-y-20">
      
      {/* ─── 1. PAGE HEADER ─── */}
      <div className="text-center reveal">
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-violet-500/60" />
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-violet-400 font-semibold">
            — ACADEMIC JOURNEY —
          </span>
          <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-violet-500/60" />
        </div>
        <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight mt-2">
          My Education <span className="gradient-text">Timeline</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto mt-3 leading-relaxed">
          A journey of learning, growth, curiosity, and continuous improvement.
        </p>
      </div>

      {/* ─── 2. MAIN VERTICAL TIMELINE CONTAINER ─── */}
      <div ref={containerRef} className="relative max-w-5xl mx-auto py-8">
        
        {/* CENTER TIMELINE SPINE (Positioned strictly between First Node & Last Node) */}
        <div
          ref={spineRef}
          className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10 pointer-events-none w-[3px]"
          style={{
            top: '32px',
            bottom: '32px',
            minHeight: '200px',
          }}
        >
          {/* Subtle Base Line */}
          <div className="timeline-track-base" style={{ top: 0, bottom: 0, height: '100%' }} />
          
          {/* Progressive Scroll-Driven Active Line (Starts at Point 0 at Node 1) */}
          <div
            ref={activeLineRef}
            className="timeline-track-active"
            style={{ transform: 'scaleY(0)' }}
          />

          {/* Glowing Animated Tip (Begins at Node 1 center) */}
          <div
            ref={glowTipRef}
            className="timeline-active-glow-tip"
            style={{ opacity: 0 }}
          />
        </div>

        {/* MILESTONE ITEMS CONTAINER */}
        <div className="space-y-16 md:space-y-24">
          {educationMilestones.map((edu, idx) => {
            const isLeft = edu.position === 'left';

            return (
              <div
                key={edu.id}
                className="education-milestone-item relative flex flex-col md:flex-row items-start group"
              >
                
                {/* ─── GLOWING MILESTONE NODE ─── */}
                <div
                  className="timeline-node-wrap left-6 md:left-1/2"
                >
                  <div
                    className="timeline-node-circle"
                    title={`${edu.num}: ${edu.institution}`}
                  >
                    <span>{edu.icon}</span>
                    <div className="timeline-node-pulse-ring" />
                  </div>
                </div>

                {/* ─── DESKTOP CONNECTOR ARM ─── */}
                <div
                  className={`hidden md:block absolute top-10 h-[2px] pointer-events-none transition-all duration-300 ${
                    isLeft
                      ? 'right-1/2 mr-[22px] w-8 lg:w-12 bg-gradient-to-l from-violet-500/80 to-transparent'
                      : 'left-1/2 ml-[22px] w-8 lg:w-12 bg-gradient-to-r from-cyan-500/80 to-transparent'
                  }`}
                />

                {/* ─── EDUCATION CARD (One-time Hardware Accelerated Reveal) ─── */}
                <div
                  className={`w-full pl-16 md:pl-0 md:w-[calc(50%-48px)] timeline-card-wrapper ${
                    isLeft ? 'md:mr-auto text-left timeline-card-left' : 'md:ml-auto text-left timeline-card-right'
                  }`}
                >
                  <div
                    className={`timeline-card-glass p-6 sm:p-8 rounded-3xl relative overflow-hidden bg-gradient-to-br ${edu.accentGradient} ${edu.borderGlow}`}
                  >
                    
                    {/* Corner Accent Line */}
                    <div className="corner-accent corner-tl" />
                    <div className="corner-accent corner-tr" />
                    <div className="corner-accent corner-bl" />
                    <div className="corner-accent corner-br" />

                    {/* Top Metadata Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-violet-400 tracking-wider">
                          MILESTONE {edu.num}
                        </span>
                        <span className="text-slate-600">/</span>
                        <span className="font-mono text-[11px] uppercase text-slate-400 font-medium">
                          {edu.label}
                        </span>
                      </div>

                      {/* Status / Highlight Badges */}
                      {edu.isCurrent ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                          {edu.highlight}
                        </span>
                      ) : edu.highlight ? (
                        <span className="font-mono text-xs px-3 py-1 rounded-full bg-violet-600/20 border border-violet-500/30 text-violet-300 font-bold">
                          {edu.highlight}
                        </span>
                      ) : (
                        <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-400">
                          {edu.period}
                        </span>
                      )}
                    </div>

                    {/* Institution & Program */}
                    <div className="space-y-1 mb-3">
                      <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white tracking-tight group-hover:text-violet-300 transition-colors">
                        {edu.institution}
                      </h3>
                      <p className="font-semibold text-xs sm:text-sm text-blue-400">
                        {edu.program}
                      </p>
                      <p className="font-mono text-[11px] text-slate-500">
                        📅 {edu.period}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4 font-sans">
                      {edu.description}
                    </p>

                    {/* Technology & Academic Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                      {edu.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] sm:text-[11px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-slate-300 group-hover:border-violet-500/20 transition-all"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* ─── 3. FINAL EDUCATION PHILOSOPHY SECTION ─── */}
      <div className="max-w-4xl mx-auto pt-8 reveal">
        <div className="glass-card p-8 sm:p-12 rounded-3xl border border-violet-500/30 bg-gradient-to-b from-violet-950/25 via-[#070b18] to-[#04060d] text-center relative overflow-hidden shadow-2xl">
          
          <div className="absolute top-0 right-0 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Quote */}
          <span className="text-4xl text-violet-400 font-serif block mb-2 leading-none">“</span>
          <blockquote className="font-space text-lg sm:text-2xl text-white font-medium italic max-w-2xl mx-auto leading-relaxed">
            "Education is not the learning of facts, but the training of the mind to think."
          </blockquote>
          <p className="font-mono text-xs uppercase tracking-widest text-violet-400 font-bold mt-3">
            — Albert Einstein
          </p>

          {/* Divider */}
          <div className="flex items-center justify-center gap-4 my-8 max-w-sm mx-auto">
            <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <span className="text-slate-600 text-xs">✦ ✦ ✦</span>
            <span className="flex-1 h-[1px] bg-gradient-to-l from-transparent via-white/20 to-transparent" />
          </div>

          {/* Learning Philosophy Breakdown */}
          <div className="space-y-4 max-w-2xl mx-auto">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400 font-semibold block">
              MY LEARNING PHILOSOPHY
            </span>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              I believe real engineering excellence comes from combining structured academic fundamentals with continuous curiosity, hands-on experimentation, building meaningful open-source software, and sharing knowledge openly with the community.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left pt-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5">
                <p className="font-bold text-violet-400 font-mono mb-1">💡 Curiosity &amp; Foundations</p>
                <p className="text-slate-400 text-[11px] leading-relaxed">Mastering fundamental principles of algorithms, math, and software architecture.</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5">
                <p className="font-bold text-cyan-400 font-mono mb-1">🛠️ Applied Project Building</p>
                <p className="text-slate-400 text-[11px] leading-relaxed">Transforming theoretical concepts into functional tools and AI platforms.</p>
              </div>
            </div>
          </div>

          {/* Navigation CTA */}
          <div className="pt-8 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigateTo('/achievements')}
              className="cta-primary px-7 py-3 rounded-xl text-xs font-bold shadow-lg shadow-violet-600/30"
            >
              Explore Achievements &amp; Certifications 📜 →
            </button>
            <button
              onClick={() => navigateTo('/projects')}
              className="cta-secondary px-7 py-3 rounded-xl text-xs font-semibold"
            >
              View Featured Projects 💻 →
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PAGE 7: ACHIEVEMENTS (DEDICATED ACHIEVEMENTS PAGE)
   ═══════════════════════════════════════════════════════════════════ */
function AchievementsPage({ navigateTo }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  // Compute category counts
  const countAll = achievementsData.length;
  const countAws = achievementsData.filter(a => a.isAws || a.category === 'aws').length;
  const countGoogle = achievementsData.filter(a => a.isGoogle || a.category === 'google').length;
  const countCerts = achievementsData.filter(a => a.type.toLowerCase().includes('certification') || a.type.toLowerCase().includes('credential') || a.category === 'certification').length;
  const countLead = achievementsData.filter(a => a.type.toLowerCase().includes('leadership') || a.category === 'leadership').length;

  const filteredAchievements = achievementsData.filter(ach => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'aws') return ach.isAws || ach.category === 'aws';
    if (activeCategory === 'google') return ach.isGoogle || ach.category === 'google';
    if (activeCategory === 'certifications') return ach.type.toLowerCase().includes('certification') || ach.type.toLowerCase().includes('credential') || ach.category === 'certification';
    if (activeCategory === 'leadership') return ach.type.toLowerCase().includes('leadership') || ach.category === 'leadership';
    return true;
  });

  return (
    <div className="page-container max-w-6xl mx-auto px-4 py-10 space-y-14">
      {/* ── Header ── */}
      <div className="text-center reveal">
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-violet-500/60" />
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-violet-400 font-semibold">
            — CREDENTIALS &amp; HONORS —
          </span>
          <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-violet-500/60" />
        </div>
        <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight mt-2">
          Achievements &amp; <span className="gradient-text">Milestones</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto mt-3 leading-relaxed">
          Verified professional certifications, awards, AWS cloud leadership milestones, and campus technical initiatives.
        </p>
      </div>

      {/* ── Featured AWS Leadership Spotlight Banner ── */}
      <div className="glass-card-aws p-7 sm:p-9 rounded-3xl border border-[#FF9900]/30 bg-gradient-to-br from-[#FF9900]/12 via-[#070c18] to-[#04060d] relative overflow-hidden group hover:border-[#FF9900]/50 transition-all shadow-xl reveal">
        <div className="corner-accent corner-tl" />
        <div className="corner-accent corner-tr" />
        <div className="corner-accent corner-bl" />
        <div className="corner-accent corner-br" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF9900]/15 border border-[#FF9900]/30 font-mono text-xs text-[#FFA724]">
              <AwsLogo className="w-3.5 h-3.5 inline-block" />
              <span>AWS STUDENT BUILDER GROUP · CAMPUS CHAPTER</span>
            </div>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
              Leading AWS Community at <span className="gradient-text-aws">DYPCOEI Pune (AY 2026–27)</span>
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Spearheading the student technical chapter under Department of AI &amp; Data Science. Leading a 5-division core team (Events, Marketing, Technical, Multimedia, Documentation) to inspire hands-on cloud architecture, console walkthroughs, and peer innovation.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-2.5 py-1 rounded-lg bg-black/40 border border-[#FF9900]/30 text-[#FFA724] font-mono text-[11px] flex items-center gap-1.5">
                <AwsLogo className="w-3 h-3" />
                <span>Student Builder Group Leader</span>
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-black/40 border border-[#FF9900]/30 text-[#FFA724] font-mono text-[11px]">
                📜 AWS ML &amp; AI Verified Credential
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-black/40 border border-[#FF9900]/30 text-[#FFA724] font-mono text-[11px]">
                🏛️ 5 Specialized Divisions
              </span>
            </div>
          </div>
          <button
            onClick={() => navigateTo('/aws-journey')}
            className="cta-aws px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold shrink-0 flex items-center gap-2.5 shadow-lg shadow-[#FF9900]/20 hover:scale-105 transition-transform cursor-pointer"
          >
            <AwsLogo className="w-5 h-5 shrink-0" />
            <span>Explore Dedicated AWS Journey →</span>
          </button>
        </div>
      </div>

      {/* ── Journey in Numbers (Stats) ── */}
      <div className="space-y-6">
        <h3 className="font-heading font-bold text-xl text-white text-center">My Journey in Numbers</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {statsData.map((stat, i) => (
            <div
              key={stat.label}
              onClick={() => stat.route && navigateTo(stat.route)}
              className={`reveal-up delay-${(i + 1) * 100} ${
                stat.isAws
                  ? 'glass-card-aws border border-[#FF9900]/40 hover:border-[#FF9900]/70 hover:shadow-lg hover:shadow-[#FF9900]/15 bg-gradient-to-br from-[#FF9900]/10 via-[#070c18] to-[#04060d]'
                  : 'glass-card border border-white/10 hover:border-violet-500/40'
              } p-5 sm:p-6 rounded-3xl relative overflow-hidden group flex flex-col justify-between items-center text-center cursor-pointer transition-all duration-300`}
            >
              <div className="corner-accent corner-tl" />
              <div className="corner-accent corner-tr" />
              <div className="corner-accent corner-bl" />
              <div className="corner-accent corner-br" />

              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl mb-3 group-hover:scale-110 transition-all duration-300 ${
                stat.isAws
                  ? 'bg-gradient-to-br from-[#FF9900]/25 via-amber-600/15 to-transparent border border-[#FF9900]/40 shadow-sm shadow-[#FF9900]/20 p-2'
                  : 'bg-gradient-to-br from-violet-600/20 via-blue-600/15 to-transparent border border-white/10'
              }`}>
                {stat.isAws ? <AwsLogo className="w-6 h-6 inline-block" /> : stat.icon}
              </div>
              <span className={`font-space font-extrabold text-2xl sm:text-3xl tracking-tight my-0.5 ${
                stat.isAws ? 'text-white group-hover:text-[#FFA724] transition-colors' : 'text-white'
              }`}>
                {stat.value}
              </span>
              <h3 className={`font-heading font-bold text-xs ${
                stat.isAws ? 'text-[#FFA724]' : 'text-white'
              }`}>{stat.label}</h3>
              <p className="font-mono text-[11px] text-slate-400">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Category Filter Tabs ── */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <h3 className="font-heading font-bold text-xl text-white">
            Verified Certifications, AWS &amp; Leadership Milestones
          </h3>
          <span className="font-mono text-xs text-slate-400">
            Showing {filteredAchievements.length} of {achievementsData.length} entries
          </span>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap items-center gap-2 pb-2">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/30'
                : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
            }`}
          >
            <span>All Milestones</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-white/20">{countAll}</span>
          </button>

          <button
            onClick={() => setActiveCategory('aws')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeCategory === 'aws'
                ? 'bg-[#FF9900] text-black font-bold shadow-lg shadow-[#FF9900]/30'
                : 'bg-[#FF9900]/10 hover:bg-[#FF9900]/20 text-[#FFA724] border border-[#FF9900]/30'
            }`}
          >
            <AwsLogo className="w-3.5 h-3.5 inline-block" />
            <span>AWS Cloud &amp; Leadership</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/20 text-current">{countAws}</span>
          </button>

          <button
            onClick={() => setActiveCategory('google')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeCategory === 'google'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
            }`}
          >
            <span>Google &amp; AI</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-white/20">{countGoogle}</span>
          </button>

          <button
            onClick={() => setActiveCategory('certifications')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeCategory === 'certifications'
                ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30'
                : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
            }`}
          >
            <span>Certifications</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-white/20">{countCerts}</span>
          </button>

          <button
            onClick={() => setActiveCategory('leadership')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeCategory === 'leadership'
                ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30'
                : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
            }`}
          >
            <span>Leadership</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-white/20">{countLead}</span>
          </button>
        </div>

        {/* ── Milestones Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredAchievements.map((ach) => (
            <div
              key={ach.title}
              className={`p-6 sm:p-7 rounded-3xl flex flex-col justify-between transition-all duration-300 relative group overflow-hidden ${
                ach.isAws
                  ? 'glass-card-aws border border-[#FF9900]/30 hover:border-[#FF9900]/60 bg-gradient-to-br from-[#FF9900]/10 via-[#070c18] to-[#04060d] shadow-lg shadow-[#FF9900]/5'
                  : 'glass-card border border-white/10 hover:border-violet-500/40'
              }`}
            >
              <div className="corner-accent corner-tl" />
              <div className="corner-accent corner-tr" />
              <div className="corner-accent corner-bl" />
              <div className="corner-accent corner-br" />

              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110 ${
                    ach.isAws
                      ? 'bg-gradient-to-br from-[#FF9900]/25 via-amber-600/15 to-transparent border border-[#FF9900]/40 p-2 shadow-sm shadow-[#FF9900]/20'
                      : 'bg-gradient-to-br from-violet-600/20 via-blue-600/15 to-transparent border border-white/10'
                  }`}>
                    {ach.isAws ? <AwsLogo className="w-7 h-7" /> : ach.icon}
                  </div>
                  <span className={`font-mono text-[10px] uppercase px-3 py-1 rounded-full border font-bold ${
                    ach.isAws
                      ? 'bg-[#FF9900]/15 border-[#FF9900]/40 text-[#FFA724]'
                      : 'bg-white/5 border-white/10 text-slate-300'
                  }`}>
                    {ach.type}
                  </span>
                </div>

                <h4 className={`font-heading font-bold text-base sm:text-lg mb-1.5 transition-colors ${
                  ach.isAws ? 'text-white group-hover:text-[#FFA724]' : 'text-white group-hover:text-violet-300'
                }`}>
                  {ach.title}
                </h4>

                <p className={`text-xs font-semibold mb-3 flex items-center gap-1.5 ${
                  ach.isAws ? 'text-[#FFA724]' : 'text-violet-400'
                }`}>
                  {ach.isAws && <AwsLogo className="w-3.5 h-3.5 inline-block" />}
                  <span>{ach.issuer}</span>
                  <span>·</span>
                  <span className="font-mono text-slate-400">{ach.year}</span>
                </p>

                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {ach.desc}
                </p>

                {ach.highlights && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {ach.highlights.map(h => (
                      <span
                        key={h}
                        className={`font-mono text-[10px] px-2 py-0.5 rounded-md border ${
                          ach.isAws
                            ? 'bg-[#FF9900]/10 border-[#FF9900]/25 text-amber-200/90'
                            : 'bg-white/5 border-white/10 text-slate-400'
                        }`}
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>{ach.isAws ? 'AWS Credential Status' : 'Credential Status'}</span>
                  <span className={`font-bold flex items-center gap-1 ${
                    ach.isAws ? 'text-[#FFA724]' : 'text-emerald-400'
                  }`}>
                    {ach.badgeText || 'Verified ✓'}
                  </span>
                </div>

                {/* Action buttons (if has certificate or journey link) */}
                {(ach.hasCertificate || ach.ctaLink) && (
                  <div className="mt-3 pt-3 border-t border-white/5 flex flex-wrap items-center gap-2">
                    {ach.hasCertificate && (
                      <button
                        onClick={() => setSelectedCertificate(ach)}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#FF9900]/15 hover:bg-[#FF9900]/25 text-[#FFA724] border border-[#FF9900]/30 transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <AwsLogo className="w-3.5 h-3.5" />
                        <span>View Certificate 📜</span>
                      </button>
                    )}
                    {ach.ctaLink && (
                      <button
                        onClick={() => navigateTo(ach.ctaLink)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <span>{ach.ctaText || 'Learn More'}</span>
                        <span>→</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Interactive Certificate Lightbox Modal ── */}
      {selectedCertificate && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="bg-[#070c18] border border-[#FF9900]/40 rounded-3xl max-w-2xl w-full p-6 space-y-4 shadow-2xl relative animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FF9900]/15 border border-[#FF9900]/30 flex items-center justify-center p-2">
                  <AwsLogo className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-white text-base sm:text-lg">
                    {selectedCertificate.title}
                  </h3>
                  <p className="text-xs text-[#FFA724] font-mono">
                    {selectedCertificate.issuer} · Verified Credential
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedCertificate(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-300 hover:text-white transition-all text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/50 flex items-center justify-center p-2">
              <img
                src={getImageSrc(selectedCertificate.certificateImage || selectedCertificate.image)}
                alt={selectedCertificate.title}
                decoding="async"
                className="w-full h-auto max-h-[60vh] object-contain rounded-xl"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <p className="text-xs text-slate-400">
                Official AWS Training &amp; Certification credential issued to Mohit Mundke.
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setSelectedCertificate(null);
                    navigateTo('/gallery');
                  }}
                  className="cta-secondary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Inspect in Gallery 🎨
                </button>
                <button
                  onClick={() => {
                    setSelectedCertificate(null);
                    navigateTo('/aws-journey');
                  }}
                  className="cta-aws px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <AwsLogo className="w-3.5 h-3.5" />
                  <span>AWS Journey Hub</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Navigation Next Step CTA ── */}
      <div className="pt-6 flex flex-wrap justify-center gap-4 reveal">
        <button
          onClick={() => navigateTo('/aws-journey')}
          className="cta-aws px-7 py-3 rounded-xl text-xs font-bold shadow-lg shadow-[#FF9900]/20 flex items-center gap-2 cursor-pointer"
        >
          <AwsLogo className="w-4 h-4" />
          <span>Explore AWS Journey Hub</span>
          <span>→</span>
        </button>
        <button
          onClick={() => navigateTo('/gallery')}
          className="cta-primary px-7 py-3 rounded-xl text-xs font-bold shadow-lg shadow-violet-600/30 flex items-center gap-2 cursor-pointer"
        >
          <span>Explore Moments &amp; Gallery 🎨</span>
          <span>→</span>
        </button>
        <button
          onClick={() => navigateTo('/contact')}
          className="cta-secondary px-7 py-3 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer"
        >
          <span>Get in Touch ✉️</span>
          <span>→</span>
        </button>
      </div>

    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PAGE 8: GALLERY (DEDICATED VISUAL TIMELINE & MOMENTS ARCHIVE)
   ═══════════════════════════════════════════════════════════════════ */
function GalleryPage({ navigateTo }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState('all');
  const [zoomLevel, setZoomLevel] = useState(1);

  const filteredItems = activeFilter === 'all'
    ? galleryData
    : galleryData.filter(item => item.category === activeFilter);

  // Computed properties for selected lightbox item
  const hasMultiple = Boolean(selectedImage && selectedImage.galleryImages && selectedImage.galleryImages.length > 1);
  const currentImgObj = (hasMultiple && selectedImage.galleryImages[activeImageIndex])
    ? selectedImage.galleryImages[activeImageIndex]
    : (selectedImage ? { url: selectedImage.image, title: selectedImage.title, caption: selectedImage.caption } : {});
  const currentUrl = getImageSrc(currentImgObj.url || (selectedImage ? selectedImage.image : ''));
  const currentTitle = currentImgObj.title || (selectedImage ? selectedImage.title : '');
  const currentItemIndex = selectedImage ? filteredItems.findIndex(i => i.id === selectedImage.id) : -1;

  // Body scroll lock when lightbox is open
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedImage]);

  const openLightbox = (item, initialIndex = 0) => {
    setSelectedImage(item);
    setActiveImageIndex(initialIndex);
    setZoomLevel(1);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    setActiveImageIndex(0);
    setZoomLevel(1);
  };

  const handleNext = () => {
    if (!selectedImage || filteredItems.length === 0) return;
    if (selectedImage.galleryImages && selectedImage.galleryImages.length > 1) {
      if (activeImageIndex < selectedImage.galleryImages.length - 1) {
        setActiveImageIndex(prev => prev + 1);
      } else {
        const nextItemIndex = (currentItemIndex + 1) % filteredItems.length;
        setSelectedImage(filteredItems[nextItemIndex]);
        setActiveImageIndex(0);
      }
    } else {
      const nextItemIndex = (currentItemIndex + 1) % filteredItems.length;
      setSelectedImage(filteredItems[nextItemIndex]);
      setActiveImageIndex(0);
    }
    setZoomLevel(1);
  };

  const handlePrev = () => {
    if (!selectedImage || filteredItems.length === 0) return;
    if (selectedImage.galleryImages && selectedImage.galleryImages.length > 1) {
      if (activeImageIndex > 0) {
        setActiveImageIndex(prev => prev - 1);
      } else {
        const prevItemIndex = (currentItemIndex - 1 + filteredItems.length) % filteredItems.length;
        const prevItem = filteredItems[prevItemIndex];
        setSelectedImage(prevItem);
        setActiveImageIndex(prevItem.galleryImages && prevItem.galleryImages.length > 1 ? prevItem.galleryImages.length - 1 : 0);
      }
    } else {
      const prevItemIndex = (currentItemIndex - 1 + filteredItems.length) % filteredItems.length;
      const prevItem = filteredItems[prevItemIndex];
      setSelectedImage(prevItem);
      setActiveImageIndex(prevItem.galleryImages && prevItem.galleryImages.length > 1 ? prevItem.galleryImages.length - 1 : 0);
    }
    setZoomLevel(1);
  };

  // Keyboard navigation: ESC to close, Left/Right arrows to cycle
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedImage) return;
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, activeImageIndex, currentItemIndex, filteredItems]);

  return (
    <>
      <div className="page-container max-w-6xl mx-auto px-4 py-10 space-y-16">
      
      {/* ─── 1. PAGE HERO ─── */}
      <div className="text-center reveal">
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-violet-500/60" />
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-violet-400 font-semibold">
            — MY JOURNEY IN MOMENTS —
          </span>
          <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-violet-500/60" />
        </div>
        <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight mt-2">
          Moments &amp; <span className="gradient-text">Gallery</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto mt-3 leading-relaxed">
          A visual collection of competitions, achievements, events, experiences, and memorable moments from my journey.
        </p>
      </div>

      {/* ─── 2. CATEGORY FILTER TABS (PREMIUM CATEGORIZED SYSTEM) ─── */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 pt-2 max-w-4xl mx-auto">
        {galleryCategories.map((cat) => {
          const isActive = activeFilter === cat.id;
          const count = cat.id === 'all'
            ? galleryData.length
            : galleryData.filter(i => i.category === cat.id).length;

          return (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-2 shadow-sm ${
                isActive
                  ? 'bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 text-white border border-violet-400/50 shadow-lg shadow-violet-600/30 scale-105'
                  : 'bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:bg-white/[0.08] hover:border-white/20'
              }`}
            >
              <span className="text-sm sm:text-base">{cat.icon}</span>
              <span>{cat.label}</span>
              <span className={`text-[10px] sm:text-xs px-2 py-0.5 rounded-full font-mono font-bold ${
                isActive ? 'bg-white/20 text-white' : 'bg-white/10 text-slate-400'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* ─── 3. FEATURED GALLERY CARDS ─── */}
      <div className="space-y-8">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className={`glass-card p-6 sm:p-8 lg:p-10 rounded-3xl border border-white/15 bg-gradient-to-br ${item.cardBg || 'from-violet-950/20 via-[#070b19] to-[#030610]'} shadow-2xl relative overflow-hidden group ${item.cardBorder || 'hover:border-violet-500/40'} transition-all duration-500`}
          >
            {/* Ambient Background Glow */}
            <div className={`absolute top-0 right-0 w-96 h-96 ${item.topGlow || 'bg-violet-600/10'} rounded-full blur-3xl pointer-events-none`} />
            <div className={`absolute bottom-0 left-0 w-80 h-80 ${item.bottomGlow || 'bg-blue-600/10'} rounded-full blur-3xl pointer-events-none`} />

            {/* Corner Decorative Accents */}
            <div className="corner-accent corner-tl" />
            <div className="corner-accent corner-tr" />
            <div className="corner-accent corner-bl" />
            <div className="corner-accent corner-br" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
              
              {/* LEFT COLUMN: CERTIFICATE IMAGE SHOWCASE */}
              <div className="lg:col-span-6 flex flex-col items-center">
                <div
                  onClick={() => openLightbox(item, 0)}
                  className="w-full relative rounded-2xl overflow-hidden border border-white/20 bg-slate-950/80 shadow-2xl shadow-violet-950/50 group/img cursor-pointer transition-all duration-500 hover:scale-[1.015] hover:border-violet-400/60 hover:shadow-violet-500/25 select-none"
                  title="Click to view in high resolution lightbox"
                >
                  <img
                    src={getImageSrc(item.image)}
                    alt={item.imageAlt || item.title}
                    loading="lazy"
                    decoding="async"
                    onClick={() => openLightbox(item, 0)}
                    className="w-full h-auto object-contain rounded-2xl transition-all duration-500 cursor-pointer block"
                  />
                  
                  {/* Subtle Hover Action Overlay */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      openLightbox(item, 0);
                    }}
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover/img:opacity-100 transition-all duration-300 flex items-end justify-between p-4 cursor-pointer"
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openLightbox(item, 0);
                      }}
                      className="font-mono text-xs text-white font-semibold flex items-center gap-1.5 bg-violet-600 hover:bg-violet-500 active:scale-95 px-3 py-1.5 rounded-lg backdrop-blur-md shadow-lg shadow-violet-600/50 transition-all cursor-pointer"
                    >
                      <span>🔍</span> Click to Expand
                    </button>
                    <span className="font-mono text-[11px] text-cyan-300 bg-black/60 px-2.5 py-1 rounded-md">
                      {item.galleryImages ? `📸 ${item.galleryImages.length} Highlights` : 'Verified Credential ✓'}
                    </span>
                  </div>

                  {/* Corner Badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-mono text-slate-200 font-bold flex items-center gap-1.5 pointer-events-none">
                    {item.isAws ? <AwsLogo className="w-3.5 h-3.5" /> : <span className={`w-1.5 h-1.5 rounded-full ${item.pulseColor || 'bg-violet-400'} animate-pulse`} />}
                    {item.cornerBadge || (item.categoryBadge === 'CERTIFICATION' ? 'VERIFIED CERTIFICATION' : 'CERTIFICATE OF PARTICIPATION')}
                  </div>
                </div>

                {/* Multi-Image Supporting Thumbnails Strip */}
                {item.galleryImages && item.galleryImages.length > 1 && (
                  <div className="w-full mt-3 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span className="flex items-center gap-1 text-cyan-300 font-semibold">
                        <span>📸</span> {item.galleryImages.length} Highlight Photos &amp; Onboarding:
                      </span>
                      <span className="text-[10px] text-slate-500">Click any photo</span>
                    </div>
                    <div className="grid grid-cols-5 gap-2">
                      {item.galleryImages.map((gImg, idx) => (
                        <button
                          type="button"
                          key={idx}
                          onClick={() => openLightbox(item, idx)}
                          className="group/thumb relative rounded-xl overflow-hidden border border-white/15 bg-slate-900 aspect-square hover:border-cyan-400/80 transition-all hover:scale-105 cursor-pointer"
                          title={gImg.title}
                        >
                          <img src={getImageSrc(gImg.url)} alt={gImg.title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-300 group-hover/thumb:scale-110 pointer-events-none" />
                          <div className="absolute inset-0 bg-black/25 group-hover/thumb:bg-transparent transition-colors" />
                          <span className="absolute bottom-0.5 right-1 text-[8px] font-mono font-bold text-white/90 bg-black/70 px-1 rounded">
                            #{idx + 1}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <p className="font-mono text-[11px] text-slate-500 text-center mt-3 flex items-center gap-1.5">
                  <span>💡</span> Click image to view in high-resolution full screen lightbox
                </p>
              </div>

              {/* RIGHT COLUMN: DETAILED METADATA & STORY */}
              <div className="lg:col-span-6 space-y-5">
                
                {/* Category Badge & Date & Special Featured Badges */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${item.badgeStyle || 'bg-gradient-to-r from-violet-600/20 to-blue-600/20 border border-violet-500/40 text-violet-300'} text-xs font-mono font-bold tracking-wider`}>
                      {item.isAws ? <AwsLogo className="w-3.5 h-3.5" /> : <span className={`w-2 h-2 rounded-full ${item.pulseColor || 'bg-violet-400'} animate-ping`} />}
                      {item.categoryBadge}
                    </span>
                    {item.specialBadge && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-blue-500/20 via-violet-500/20 to-cyan-500/20 border border-cyan-400/40 text-cyan-200 text-xs font-mono font-bold shadow-sm shadow-cyan-500/20">
                        {item.specialBadge}
                      </span>
                    )}
                    {item.secondaryBadge && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[11px] font-mono font-bold">
                        {item.secondaryBadge}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {item.gidBadge && (
                      <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-lg bg-blue-500/20 border border-blue-400/40 text-blue-300">
                        {item.gidBadge}
                      </span>
                    )}
                    <span className="font-mono text-xs text-slate-400 font-semibold flex items-center gap-1">
                      <span>📅</span> {item.date}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <div>
                  <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight leading-snug">
                    {item.title}
                  </h2>
                </div>

                {/* Organization & Association Info */}
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 text-xs">
                  <div className="flex items-start gap-2.5">
                    <span className="text-sm mt-0.5">🏛️</span>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 block">ORGANIZATION</span>
                      <span className="text-slate-200 font-medium leading-relaxed">
                        {item.organization}
                      </span>
                    </div>
                  </div>
                  {item.role && (
                    <div className="flex items-start gap-2.5 pt-2 border-t border-white/5">
                      <span className="text-sm mt-0.5">🌟</span>
                      <div>
                        <span className="text-[10px] font-mono uppercase text-slate-400 block">APPOINTED ROLE</span>
                        <span className="text-blue-300 font-bold font-mono">
                          {item.role}
                        </span>
                      </div>
                    </div>
                  )}
                  {item.institution && (
                    <div className="flex items-start gap-2.5 pt-2 border-t border-white/5">
                      <span className="text-sm mt-0.5">🏫</span>
                      <div>
                        <span className="text-[10px] font-mono uppercase text-slate-400 block">INSTITUTION / CAMPUS</span>
                        <span className="text-slate-200 font-medium">
                          {item.institution}
                        </span>
                      </div>
                    </div>
                  )}
                  {item.issuedTo && (
                    <div className="flex items-start gap-2.5 pt-2 border-t border-white/5">
                      <span className="text-sm mt-0.5">🎓</span>
                      <div>
                        <span className="text-[10px] font-mono uppercase text-slate-400 block">ISSUED TO</span>
                        <span className="text-slate-200 font-bold font-mono">
                          {item.issuedTo}
                        </span>
                      </div>
                    </div>
                  )}
                  {item.association && (
                    <div className="flex items-start gap-2.5 pt-2 border-t border-white/5">
                      <span className="text-sm mt-0.5">🤝</span>
                      <div>
                        <span className="text-[10px] font-mono uppercase text-slate-400 block">IN ASSOCIATION WITH</span>
                        <span className="text-violet-300 font-bold font-mono">
                          {item.association}
                        </span>
                      </div>
                    </div>
                  )}
                  {item.sessionType && (
                    <div className="flex items-start gap-2.5 pt-2 border-t border-white/5">
                      <span className="text-sm mt-0.5">💻</span>
                      <div>
                        <span className="text-[10px] font-mono uppercase text-slate-400 block">SESSION FORMAT</span>
                        <span className="text-cyan-300 font-bold font-mono">
                          {item.sessionType}
                        </span>
                      </div>
                    </div>
                  )}
                  {item.shortDescription && (
                    <div className="flex items-start gap-2.5 pt-2 border-t border-white/5">
                      <span className="text-sm mt-0.5">📝</span>
                      <div>
                        <span className="text-[10px] font-mono uppercase text-slate-400 block">OVERVIEW</span>
                        <span className="text-slate-300 leading-relaxed font-sans text-xs">
                          {item.shortDescription}
                        </span>
                      </div>
                    </div>
                  )}
                  {item.highlightsList && (
                    <div className="pt-2 border-t border-white/5 space-y-1.5">
                      <span className="text-[10px] font-mono uppercase text-slate-400 block">KEY HIGHLIGHTS</span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {item.highlightsList.map((h) => (
                          <span key={h} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200 font-mono text-[10px] flex items-center gap-1">
                            <span className="text-cyan-400">✦</span> {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {item.scoreDetails && (
                    <div className="pt-2 border-t border-white/5 space-y-1.5">
                      <span className="text-[10px] font-mono uppercase text-slate-400 block">PERFORMANCE METRICS</span>
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="px-2.5 py-1 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 font-mono text-[11px] font-bold">
                          🏆 Score: {item.scoreDetails.consolidated}
                        </div>
                        <div className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300 font-mono text-[10px]">
                          Assignments: {item.scoreDetails.assignments}
                        </div>
                        <div className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300 font-mono text-[10px]">
                          Exam: {item.scoreDetails.proctoredExam}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Caption / Story */}
                <div className={`p-4 rounded-2xl ${item.captionBg || 'bg-violet-950/20 border border-violet-500/20'}`}>
                  <span className={`text-[10px] font-mono uppercase tracking-widest ${item.captionLabel || 'text-violet-400'} font-bold block mb-2`}>
                    HIGHLIGHT &amp; EXPERIENCE
                  </span>
                  <div className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans whitespace-pre-line">
                    {item.caption}
                  </div>
                </div>

                {/* Hashtags */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase text-slate-400 font-semibold block">
                    TAGS &amp; TOPICS
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`font-mono text-[11px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 ${item.tagColor || 'text-cyan-300 hover:border-violet-500/40'} transition-colors`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openLightbox(item, 0);
                    }}
                    className="cta-primary px-6 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-violet-600/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <span>{item.actionButtonText || 'View Full Image'}</span>
                    <span>↗</span>
                  </button>
                  <a
                    href={getDownloadImageSrc(item.image, item.downloadName)}
                    download={item.downloadName || `${item.id}.jpg`}
                    className="cta-secondary px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
                  >
                    <span>{item.categoryBadge === 'CERTIFICATION' ? 'Download Certificate' : 'Download Photo'}</span>
                    <span>📥</span>
                  </a>
                </div>

              </div>

            </div>
          </div>
        ))}
      </div>

      {/* ─── 4. FUTURE GALLERY ARCHIVE SECTION (FUTURE-READY SYSTEM) ─── */}
      <div className="pt-6 space-y-6">
        <div className="text-center">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400 font-semibold block mb-1">
            CONTINUOUS JOURNEY
          </span>
          <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
            Upcoming Moments &amp; <span className="gradient-text">Event Archives</span>
          </h3>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto mt-1 leading-relaxed">
            As new hackathons, Google Ambassador workshops, and engineering competitions take place, they will be cataloged directly into this gallery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="glass-card p-6 rounded-3xl border border-dashed border-white/15 bg-white/[0.02] flex flex-col justify-between items-center text-center group hover:border-violet-500/40 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center text-2xl mb-3 text-violet-400">
              🏆
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm text-white mb-1">Hackathons &amp; Competitions</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Reserved for upcoming team hackathon project showcases and competitive programming credentials.
              </p>
            </div>
            <span className="mt-4 font-mono text-[10px] text-violet-400 font-semibold bg-violet-500/10 px-3 py-1 rounded-full border border-violet-500/20">
              ✦ Ready for New Entries
            </span>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-dashed border-white/15 bg-white/[0.02] flex flex-col justify-between items-center text-center group hover:border-blue-500/40 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-2xl mb-3 text-blue-400">
              🌟
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm text-white mb-1">Google Ambassador Events</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Reserved for photographs and letters from campus developer workshops and Google Gemini sessions.
              </p>
            </div>
            <span className="mt-4 font-mono text-[10px] text-blue-400 font-semibold bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
              ✦ Active Ambassador Role
            </span>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-dashed border-white/15 bg-white/[0.02] flex flex-col justify-between items-center text-center group hover:border-cyan-500/40 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-cyan-600/10 border border-cyan-500/20 flex items-center justify-center text-2xl mb-3 text-cyan-400">
              📸
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm text-white mb-1">Campus Moments &amp; Demos</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Reserved for technical symposiums, research presentations, and engineering project showcases.
              </p>
            </div>
            <span className="mt-4 font-mono text-[10px] text-cyan-400 font-semibold bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
              ✦ Dynamic Grid System
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Next Step CTA */}
      <div className="pt-6 flex flex-wrap justify-center gap-4 reveal">
        <button
          onClick={() => navigateTo('/contact')}
          className="cta-primary px-7 py-3 rounded-xl text-xs font-bold shadow-lg shadow-violet-600/30 flex items-center gap-2"
        >
          <span>Get in Touch with Mohit ✉️</span>
          <span>→</span>
        </button>
        <button
          onClick={() => navigateTo('/achievements')}
          className="cta-secondary px-7 py-3 rounded-xl text-xs font-semibold flex items-center gap-2"
        >
          <span>← Back to Achievements 📜</span>
        </button>
      </div>

    </div>

    {/* ─── 5. FULL SCREEN LIGHTBOX / PREVIEW MODAL (PORTAL TO DOCUMENT.BODY) ─── */}
    {selectedImage && (
      typeof ReactDOM !== 'undefined' && ReactDOM.createPortal ? ReactDOM.createPortal(
        <div
          id="gallery-lightbox-modal"
          className="fixed inset-0 z-[999999] flex flex-col justify-between items-center bg-black/95 backdrop-blur-2xl animate-fadeIn select-none p-2 sm:p-4"
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, width: '100vw', height: '100vh', zIndex: 999999 }}
          onClick={closeLightbox}
        >
          {/* Top Bar: Title, Badge, Counter, Controls & Prominent Close Button */}
          <div
            className="w-full max-w-6xl flex items-center justify-between px-4 sm:px-8 py-3 bg-[#040714]/90 border border-white/10 backdrop-blur-xl z-20 gap-3 rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="px-2.5 py-1 rounded-lg bg-violet-600/30 border border-violet-500/50 text-violet-300 text-xs font-mono font-bold flex-shrink-0">
                {selectedImage.categoryBadge || 'GALLERY'}
              </span>
              <div className="flex flex-col min-w-0">
                <h3 className="font-heading font-bold text-xs sm:text-sm md:text-base text-white truncate leading-tight">
                  {currentTitle}
                </h3>
                <span className="font-mono text-[10.5px] text-slate-400 truncate">
                  {hasMultiple ? `Photo ${activeImageIndex + 1} of ${selectedImage.galleryImages.length} · ` : ''}{selectedImage.organization || selectedImage.date}
                </span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {/* Zoom In */}
              <button
                type="button"
                onClick={() => setZoomLevel(prev => Math.min(prev + 0.25, 2.5))}
                className="hidden sm:flex w-9 h-9 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white border border-white/10 items-center justify-center text-xs font-mono font-bold transition-all cursor-pointer"
                title="Zoom In"
              >
                🔍+
              </button>
              {/* Zoom Out */}
              <button
                type="button"
                onClick={() => setZoomLevel(prev => Math.max(prev - 0.25, 0.75))}
                className="hidden sm:flex w-9 h-9 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white border border-white/10 items-center justify-center text-xs font-mono font-bold transition-all cursor-pointer"
                title="Zoom Out"
              >
                🔍-
              </button>
              {/* Reset Zoom */}
              {zoomLevel !== 1 && (
                <button
                  type="button"
                  onClick={() => setZoomLevel(1)}
                  className="hidden sm:flex px-2.5 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-cyan-300 border border-cyan-400/30 items-center justify-center text-xs font-mono font-semibold transition-all cursor-pointer"
                  title="Reset Zoom"
                >
                  {Math.round(zoomLevel * 100)}%
                </button>
              )}
              {/* Download */}
              <a
                href={getDownloadImageSrc(currentUrl, selectedImage.downloadName)}
                download={selectedImage.downloadName || `${selectedImage.id}.jpg`}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-violet-600/20 hover:bg-violet-600/40 text-violet-300 hover:text-white border border-violet-500/40 flex items-center justify-center text-xs font-bold transition-all cursor-pointer"
                title="Download High-Resolution Image"
                onClick={(e) => e.stopPropagation()}
              >
                📥
              </a>
              {/* Prominent Close Button */}
              <button
                type="button"
                onClick={closeLightbox}
                className="w-10 h-10 rounded-xl bg-red-500/25 hover:bg-red-600 text-red-200 hover:text-white border border-red-500/50 flex items-center justify-center text-lg font-extrabold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-red-500/25 cursor-pointer"
                title="Close Lightbox (ESC or click outside)"
                aria-label="Close preview"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Center Stage: Full Screen Image with Previous / Next Arrows */}
          <div className="flex-1 w-full flex items-center justify-center p-2 sm:p-4 md:p-6 relative overflow-hidden">
            
            {/* Previous Image Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-2 sm:left-6 md:left-8 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-black/75 hover:bg-violet-600 active:scale-95 border border-white/20 hover:border-violet-400 text-white font-bold text-xl sm:text-2xl flex items-center justify-center backdrop-blur-md shadow-2xl transition-all hover:scale-110 cursor-pointer"
              title="Previous Image (← Left Arrow)"
              aria-label="Previous image"
            >
              ‹
            </button>

            {/* Clickable Backdrop Area for Image */}
            <div
              className="max-h-[82vh] max-w-[96vw] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={currentUrl}
                alt={currentTitle}
                decoding="async"
                style={{
                  transform: `scale(${zoomLevel})`,
                  transition: 'transform 0.2s ease-out',
                  maxHeight: '80vh',
                  maxWidth: '92vw'
                }}
                className="w-auto h-auto object-contain rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.9)] border border-white/15 select-none"
              />
            </div>

            {/* Next Image Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-2 sm:right-6 md:right-8 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-black/75 hover:bg-violet-600 active:scale-95 border border-white/20 hover:border-violet-400 text-white font-bold text-xl sm:text-2xl flex items-center justify-center backdrop-blur-md shadow-2xl transition-all hover:scale-110 cursor-pointer"
              title="Next Image (→ Right Arrow)"
              aria-label="Next image"
            >
              ›
            </button>
          </div>

          {/* Bottom Bar: Sub-image Thumbnail Strip & Footer Metadata */}
          <div
            className="w-full max-w-6xl px-4 sm:px-8 py-3 bg-[#040714]/90 border border-white/10 backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-2.5 z-20 text-xs font-mono rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sub-image Thumbnails if multi-photo */}
            {hasMultiple ? (
              <div className="flex items-center gap-2 overflow-x-auto max-w-full py-1">
                {selectedImage.galleryImages.map((gImg, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setActiveImageIndex(idx);
                      setZoomLevel(1);
                    }}
                    className={`relative rounded-xl overflow-hidden border transition-all h-10 w-14 sm:h-11 sm:w-16 flex-shrink-0 cursor-pointer ${
                      activeImageIndex === idx
                        ? 'border-cyan-400 ring-2 ring-cyan-400/50 scale-105 opacity-100'
                        : 'border-white/15 opacity-50 hover:opacity-100'
                    }`}
                    title={gImg.title}
                  >
                    <img src={getImageSrc(gImg.url)} alt={gImg.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                    <span className="absolute bottom-0 right-0.5 text-[8px] bg-black/80 px-1 rounded text-white font-bold">
                      #{idx + 1}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-slate-300 text-[11px] sm:text-xs">
                <span>🏆 {selectedImage.title}</span>
              </div>
            )}

            {/* Navigation & Dismissal Hint */}
            <div className="flex items-center gap-3 text-[11px] text-slate-400 flex-shrink-0">
              <span className="hidden sm:inline">Use <strong className="text-white">←</strong> and <strong className="text-white">→</strong> keys to navigate</span>
              <span className="hidden sm:inline">·</span>
              <span>Press <strong className="text-white">ESC</strong> or click outside to close</span>
            </div>
          </div>
        </div>,
        document.body
      ) : null
    )}
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PAGE 9: CONTACT (DEDICATED CONTACT PAGE)
   ═══════════════════════════════════════════════════════════════════ */
function ContactPage({ navigateTo }) {
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '', subject: '' });
  const [contactSending, setContactSending] = useState(false);
  const [contactError, setContactError] = useState('');

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;

    setContactSending(true);
    setContactError('');

    try {
      const res = await fetch('https://formsubmit.co/ajax/mohitmundke20@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          _subject: `⚡ Portfolio Contact from ${contactForm.name}`,
          _template: 'table',
          'Sender Name': contactForm.name,
          'Sender Email': contactForm.email,
          Subject: contactForm.subject || 'Portfolio Inquiry',
          Message: contactForm.message
        })
      });

      if (res.ok) {
        setContactSending(false);
        setContactSubmitted(true);
        setContactForm({ name: '', email: '', message: '', subject: '' });
      } else {
        throw new Error('FormSubmit network error');
      }
    } catch (err) {
      console.error('Email submission error:', err);
      const subject = encodeURIComponent(contactForm.subject || `Portfolio Contact from ${contactForm.name}`);
      const body = encodeURIComponent(`Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\nMessage:\n${contactForm.message}`);
      window.location.href = `mailto:mohitmundke20@gmail.com?subject=${subject}&body=${body}`;
      setContactSending(false);
      setContactSubmitted(true);
    }
  };

  return (
    <div className="page-container max-w-6xl mx-auto px-4 py-10 space-y-16">
      <div className="text-center reveal">
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-violet-500/60" />
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-violet-400 font-semibold">
            — GET IN TOUCH —
          </span>
          <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-violet-500/60" />
        </div>
        <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight mt-2">
          Let&apos;s <span className="gradient-text">build something meaningful.</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto mt-3 leading-relaxed">
          Open to opportunities, collaborations, innovative ideas, and meaningful conversations. Reach out directly through the form or via email and WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-3xl flex flex-col justify-between">
          <div>
            <span className="status-badge mb-4"><span className="status-dot" /> Open to Opportunities</span>
            
            <h3 className="font-heading font-bold text-xl text-white mb-2 mt-3">Open For</h3>
            <p className="text-xs text-slate-400 mb-4">I&apos;m always excited to explore and connect regarding:</p>
            
            <ul className="space-y-2.5 text-xs text-slate-300 mb-6 font-medium">
              <li className="flex items-center gap-2"><span className="text-violet-400 font-bold">✦</span> Software Engineering &amp; Full-Stack Projects</li>
              <li className="flex items-center gap-2"><span className="text-blue-400 font-bold">✦</span> AI &amp; Data Science Collaborations</li>
              <li className="flex items-center gap-2"><span className="text-cyan-400 font-bold">✦</span> Student Tech Community Initiatives &amp; Workshops</li>
              <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✦</span> Innovation, Hackathons &amp; Product Ideation</li>
            </ul>
          </div>

          <div className="space-y-3 pt-4 border-t border-white/10 text-xs text-slate-400 font-mono">
            <p>📧 <strong className="text-white">Email:</strong> <a href={`mailto:${personalInfo.email}`} className="text-violet-400 hover:underline">{personalInfo.email}</a></p>
            <p>📱 <strong className="text-white">Phone:</strong> <a href={`tel:${personalInfo.phone}`} className="text-violet-400 hover:underline">{personalInfo.phone}</a></p>
            <p>💬 <strong className="text-white">WhatsApp:</strong> <a href={personalInfo.social.whatsapp} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">Chat on WhatsApp ↗</a></p>
            <p>📍 <strong className="text-white">Location:</strong> {personalInfo.location}</p>
          </div>
        </div>

        <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl">
          {contactSubmitted ? (
            <div className="text-center py-12">
              <span className="text-4xl">✉️</span>
              <h3 className="font-heading font-bold text-xl text-white mt-3">Message Sent!</h3>
              <p className="text-xs text-slate-400 mt-1 mb-4">
                Thanks for reaching out! Your message has been forwarded to <strong>mohitmundke20@gmail.com</strong>. I&apos;ll get back to you shortly.
              </p>
              <button
                onClick={() => setContactSubmitted(false)}
                className="text-xs font-mono text-violet-400 hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 font-mono text-[10px] uppercase tracking-widest mb-1.5">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Recruiter or Collaborator"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="contact-input w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-mono text-[10px] uppercase tracking-widest mb-1.5">Your Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="collaborator@company.com"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="contact-input w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-mono text-[10px] uppercase tracking-widest mb-1.5">Subject</label>
                <input
                  type="text"
                  placeholder="Internship opportunity / Collaboration / Quick chat"
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  className="contact-input w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 text-xs"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-mono text-[10px] uppercase tracking-widest mb-1.5">Message *</label>
                <textarea
                  rows="4"
                  required
                  placeholder="Hi Mohit, let's discuss an engineering opportunity or collaboration..."
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className="contact-input w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 text-xs"
                />
              </div>

              {contactError && (
                <p className="text-red-400 text-xs font-mono text-center py-1">{contactError}</p>
              )}

              <button
                type="submit"
                disabled={contactSending}
                className="cta-primary w-full py-3.5 rounded-xl font-bold text-xs text-white disabled:opacity-60 disabled:cursor-not-allowed shadow-xl shadow-violet-600/30"
              >
                {contactSending ? '⏳ Sending Message...' : 'Send Message ✦'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PAGE 9: RECRUITER VIEW (DEDICATED RECRUITER PAGE)
   ═══════════════════════════════════════════════════════════════════ */
function RecruiterPage({ navigateTo }) {
  return (
    <div className="page-container max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div className="glass-card p-6 sm:p-8 rounded-3xl border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-violet-900/15 to-transparent">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="status-badge"><span className="status-dot" /> Open to Internships &amp; Roles</span>
              <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 font-bold">RECRUITER VIEW</span>
            </div>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
              Mohit Mundke — Executive Candidate Overview
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              AI &amp; Data Science Student @ DYPCOEI Pune · Google Student Ambassador · AWS Student Builder Group Leader (AY 2026-27).
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={getResumePdfSrc()}
              target="_blank"
              download="Mohit-Mundke-Resume.pdf"
              className="cta-primary px-5 py-2.5 rounded-xl text-xs font-bold"
            >
              📄 Download Resume (PDF)
            </a>
            <button
              onClick={() => navigateTo('/aws-journey')}
              className="cta-aws px-4 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-[#FF9900]/20 flex items-center gap-1.5"
            >
              <AwsLogo className="w-4 h-4" />
              <span>AWS Journey</span>
            </button>
            <button
              onClick={() => navigateTo('/')}
              className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-slate-300 hover:text-white"
            >
              Exit Recruiter View ✕
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <h3 className="font-heading font-bold text-base text-white mb-3">Contact &amp; Details</h3>
            <div className="space-y-2.5 text-xs text-slate-300 font-mono">
              <p>📍 <strong className="text-white">Location:</strong> {personalInfo.location}</p>
              <p>📧 <strong className="text-white">Email:</strong> <a href={`mailto:${personalInfo.email}`} className="text-violet-400 hover:underline">{personalInfo.email}</a></p>
              <p>📱 <strong className="text-white">Phone:</strong> <a href={`tel:${personalInfo.phone}`} className="text-violet-400 hover:underline">{personalInfo.phone}</a></p>
              <p>🎓 <strong className="text-white">Program:</strong> B.Tech CSE (AI &amp; DS)</p>
              <p>🏛️ <strong className="text-white">College:</strong> DYPCOEI, Pune (2025–29)</p>
              <p className="flex items-center gap-1.5"><AwsLogo className="w-3.5 h-3.5 shrink-0" /><span><strong className="text-white">Leadership:</strong> AWS SBG Leader AY 26-27</span></p>
              <p>🗣️ <strong className="text-white">Languages:</strong> English, Hindi, Marathi</p>
            </div>
          </div>
          <div className="pt-4 mt-4 border-t border-white/10 flex gap-2">
            <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex-1 py-2 text-center rounded-lg bg-white/5 border border-white/10 text-xs text-blue-400 hover:bg-white/10">LinkedIn</a>
            <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className="flex-1 py-2 text-center rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300 hover:bg-white/10">GitHub</a>
          </div>
        </div>

        <div className="md:col-span-2 glass-card p-6 rounded-2xl">
          <h3 className="font-heading font-bold text-base text-white mb-4">Core Technical Matrix</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/5">
              <p className="font-mono font-bold text-violet-400 mb-1.5 uppercase">Frontend &amp; Full-Stack</p>
              <p className="text-slate-300">React, JavaScript (ES6+), Tailwind CSS, HTML5, CSS3, REST APIs, Component Lifecycle</p>
            </div>
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/5">
              <p className="font-mono font-bold text-blue-400 mb-1.5 uppercase">AI &amp; Data Science</p>
              <p className="text-slate-300">Python, Google Gemini AI, SQL, Pandas, NumPy, Data Analysis, Machine Learning Foundations</p>
            </div>
            <div className="p-3.5 rounded-xl bg-white/5 border border-amber-500/20 bg-amber-500/5">
              <p className="font-mono font-bold text-amber-400 mb-1.5 uppercase">Cloud &amp; AWS Core</p>
              <p className="text-slate-300">Amazon EC2, S3, IAM, Cloud Architecture Foundations, AWS Academy, Serverless Basics</p>
            </div>
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/5">
              <p className="font-mono font-bold text-cyan-400 mb-1.5 uppercase">Verified Credentials</p>
              <p className="text-slate-300">AWS Machine Learning &amp; AI, Google Cybersecurity, Google Data Analytics, GSA Silver Badge (The Navigator)</p>
            </div>
            <div className="sm:col-span-2 p-3.5 rounded-xl bg-white/5 border border-white/5">
              <p className="font-mono font-bold text-emerald-400 mb-1.5 uppercase">Leadership &amp; Community Building</p>
              <p className="text-slate-300">Student Builder Group Leader (AWS SBG DYPCOEI), Google Ambassador, Campus Tech Advocacy, Mentoring</p>
            </div>
          </div>

          <h4 className="font-heading font-bold text-sm text-white mt-6 mb-3">Key Experience Highlights</h4>
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 flex justify-between items-start">
              <div>
                <p className="font-bold text-white flex items-center gap-1.5">
                  <AwsLogo className="w-4 h-4 inline-block" />
                  <span>Student Builder Group Leader</span>
                  <span className="text-[10px] text-amber-400 font-mono">✦ AY 2026-27</span>
                </p>
                <p className="text-amber-300/80">AWS Student Builder Group, DYPCOEI · May 2026 – Present</p>
                <p className="text-slate-300 mt-1">Founding leadership mandate, coordinating 5 division heads, designing cloud workshops &amp; hackathons.</p>
                <button
                  onClick={() => navigateTo('/aws-journey')}
                  className="mt-2 text-amber-300 hover:text-white font-mono text-[11px] font-bold inline-flex items-center gap-1"
                >
                  <span>Explore Dedicated AWS Journey Page →</span>
                </button>
              </div>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 font-bold">AWS Leader</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex justify-between items-start">
              <div>
                <p className="font-bold text-white">Google Student Ambassador (GID: 5314)</p>
                <p className="text-slate-400">Google · May 2026 – Present</p>
                <p className="text-slate-300 mt-1">Leading AI workshops on Gemini, executing campus developer initiatives.</p>
              </div>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-blue-400/15 text-blue-300 font-bold">Google GSA</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex justify-between items-start">
              <div>
                <p className="font-bold text-white">Full Stack Development Intern</p>
                <p className="text-slate-400">Thiranex</p>
                <p className="text-slate-300 mt-1">Hands-on frontend and backend tasks, applied debugging, component architecture.</p>
              </div>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-cyan-400/15 text-cyan-300 font-bold">Internship</span>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-6 sm:p-8 rounded-3xl border-violet-500/30 text-center">
        <h3 className="font-heading font-extrabold text-xl text-white mb-2">Interested in working with Mohit?</h3>
        <p className="text-slate-400 text-xs sm:text-sm max-w-lg mx-auto mb-6">
          Open to software engineering internships, AI/ML exploration roles, and high-impact developer collaborations.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => navigateTo('/contact')}
            className="cta-primary px-6 py-3 rounded-xl text-xs font-bold shadow-lg shadow-violet-600/30"
          >
            Send Direct Message →
          </button>
          <a
            href={`mailto:${personalInfo.email}`}
            className="cta-secondary px-6 py-3 rounded-xl text-xs font-semibold"
          >
            Email Directly ✉️
          </a>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   MAIN APP ROUTER COMPONENT
   ═══════════════════════════════════════════════════════════════════ */
function App() {
  const [loading, setLoading] = useState(false);
  const [route, setRoute] = useState('/');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [aiOpen, setAiOpen] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    { role: 'assistant', text: "Hi! I'm **Mohit's AI Assistant**. Ask me anything about Mohit's background, B.Tech education at DYPCOEI, Google Student Ambassador initiatives, FocusNext Wellness, or technical stack!" }
  ]);
  const [aiInput, setAiInput] = useState('');

  const getCleanRoute = () => {
    const hashOnly = (window.location.hash || '').split('?')[0];
    const raw = hashOnly.replace(/^#\/?/, '/');
    return raw === '' ? '/' : (raw.startsWith('/') ? raw : `/${raw}`);
  };

  useEffect(() => {
    setRoute(getCleanRoute());

    const handleHashChange = () => {
      const current = getCleanRoute();
      setRoute(current);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (newRoute) => {
    const clean = newRoute.startsWith('/') ? newRoute : `/${newRoute}`;
    window.location.hash = `#${clean}`;
    setRoute(clean);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
    try {
      if (typeof window !== 'undefined') {
        if (typeof window.va === 'function') window.va('pageview', { path: clean });
        if (typeof window.si === 'function') window.si('event', { name: 'route_change', path: clean });
      }
    } catch (_) {}
  };

  useScrollReveal(!loading, route);

  const handleAiSend = (customQuery) => {
    const q = (customQuery || aiInput).trim().toLowerCase();
    if (!q) return;

    setAiMessages((prev) => [...prev, { role: 'user', text: customQuery || aiInput }]);
    setAiInput('');

    setTimeout(() => {
      let reply = "Mohit is an AI & Data Science engineering student at DYPCOEI Pune, Google Student Ambassador (GID: 5314), and AWS Student Builder Group Leader (AY 2026-27). Reach out at mohitmundke20@gmail.com!";

      if (q.includes('aws') || q.includes('cloud') || q.includes('builder') || q.includes('sbg') || q.includes('suraj') || q.includes('banait') || q.includes('dhavale') || q.includes('thorve')) {
        reply = 
          "Mohit is the **Student Builder Group Leader** of the **AWS Student Builder Group at DYPCOEI Pune** for Academic Year 2026–27! ☁️\n\n" +
          "🏛️ **Campus Community**: Leading a student-driven technical community focused on AWS cloud computing education, hands-on architectural learning, and AI innovation.\n\n" +
          "👥 **Core Team Leadership (5 Divisions)**:\n" +
          "• **Mohit Mundke** — Student Builder Group Leader (2nd Year AI & DS)\n" +
          "• **Dnyanada Dhavale** — Director of Events (3rd Year Computer Eng)\n" +
          "• **Akanksha Mirge** — Director of Marketing (3rd Year Computer Eng)\n" +
          "• **Mayuresh Thorve** — Technical Lead (3rd Year Computer Eng)\n" +
          "• **Ishwari Bhope** — Multimedia Head (2nd Year AI-ML)\n" +
          "• **Vaishnavee Sutar** — Documentation Head (2nd Year AI-ML)\n\n" +
          "🎓 **Faculty Advisors**:\n" +
          "• **Mr. Suraj Bhoite** — Faculty Coordinator (Department of AI & Data Science)\n" +
          "• **Dr. Dipannita Mondal** — AWS Academy Educator (Faculty Advisor & Mentor)\n" +
          "• **Dr. Shweta Banait Ma’am** — Faculty Coordinator (Department of AI & Data Science)\n\n" +
          "📜 **AWS Credential**: Certified in *Fundamentals of Machine Learning and Artificial Intelligence* (AWS Training & Certification).\n\n" +
          "👉 Visit **#/aws-journey** to explore the complete AWS progression timeline, events, skills, credentials, and impact!";
      } else if (q.includes('google') || q.includes('ambassador') || q.includes('gsa')) {
        reply = "Mohit serves as a **Google Student Ambassador (GID: 5314 · Silver Badge — The Navigator)**. He has spearheaded campus initiatives like *Fund My Crazy* and *Career Glow-up Night*, leading workshops on Google Gemini AI and developer tools.";
      } else if (q.includes('project') || q.includes('focusnext') || q.includes('soilosync') || q.includes('soil') || q.includes('wellness')) {
        reply = 
          "Mohit's featured projects include:\n\n" +
          "1. 🧘‍♂️ **Wellness Healthcare (FocusNext)**: Flagship remote worker wellness healthcare platform engineered with React, Python/FastAPI, and automated 20-20-20 screen fatigue assistance.\n\n" +
          "2. 🌱 **soilOsync**: Smart soil monitoring platform designed to provide real-time soil insights and support technology-driven decision-making in agriculture (React, TypeScript, Vite, Tailwind CSS, Radix UI, Google Gemini AI).\n\n" +
          "3. 🚀 **Personal Portfolio & GenAI Assistant**: Interactive web portal with Recruiter Mode and client-side conversational AI.";
      } else if (q.includes('skill') || q.includes('tech') || q.includes('python')) {
        reply = "Mohit's primary stack includes **Python, Java, C/C++, JavaScript (ES6+), React, Tailwind CSS, Google Gemini AI, SQL, and Git**.";
      } else if (q.includes('education') || q.includes('college') || q.includes('score')) {
        reply = "Mohit is currently pursuing **B.Tech CSE (AI & Data Science)** at DYPCOEI Pune (2025–2029). He scored **87.00%** in 10th SSC and **77.50%** in 12th HSC Science.";
      } else if (q.includes('contact') || q.includes('email') || q.includes('phone')) {
        reply = "You can contact Mohit directly via Email (**mohitmundke20@gmail.com**), Phone (**+91 9767969701**), or on WhatsApp!";
      } else if (q.includes('gallery') || q.includes('pixel') || q.includes('nptel') || q.includes('aws') || q.includes('c++') || q.includes('imarticus') || q.includes('brain') || q.includes('research') || q.includes('thiranex') || q.includes('intern') || q.includes('fund') || q.includes('august') || q.includes('workshop') || q.includes('meet') || q.includes('tutorial') || q.includes('banana') || q.includes('certificate') || q.includes('competition') || q.includes('moments') || q.includes('event')) {
        reply = 
          "Mohit's **Gallery (🎨 #/gallery)** showcases verified achievements and milestones:\n\n" +
          "1. 🏆 **Pixel War 2k26 UI/UX Design Battle** (DYPCOEI & BRAIN)\n" +
          "2. 🌟 **GSA Silver Badge — The Navigator** (Official Google Milestone · GID: 5314)\n" +
          "3. 📜 **Fundamentals of ML & AI** (AWS Training & Certification)\n" +
          "4. 📜 **Python for Data Science** (NPTEL · IIT Madras · 52% Score)\n" +
          "5. 📜 **C & C++ Programming** (Imarticus Learning · Grade A)\n" +
          "6. 🌟 **Google Gemini AI Student Ambassador 2026** (Campus Ambassador · GID: 5314)\n" +
          "7. 🏛️ **BRAIN Foundation Membership 2026** (Academic Member · BRAIN-DRY261-S024)\n" +
          "8. 💼 **Internship in Full Stack Development** (Thiranex · Remote / Project-Based)\n" +
          "9. 🚀 **August 2026 Monthly Highlights — GSA** (Fund My Crazy & Leadership Growth)\n" +
          "10. 📸 **GSA Highlights — June & July 2026** (Community Milestones)\n" +
          "11. 🤝 **Team Collaboration & Learning Session** (Google Meet Community Session)\n" +
          "12. 💡 **Product Presentation & Team Discussion** (Interactive Workshop)\n" +
          "13. 🚀 **Nano Banana Tutorial Session** (Hands-on Tutorial Workshop)";
      }

      setAiMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    }, 350);
  };

  if (loading) {
    return <Preloader onComplete={() => setLoading(false)} />;
  }

  const isRecruiter = route === '/recruiter';

  return (
    <div className="relative min-h-screen text-slate-200 bg-[#0b1220] flex flex-col justify-between">
      <DynamicAtmosphere />
      <div className="boot-grid-persist" aria-hidden="true" />
      <ParticleBackground />

      {/* ═══ 1. STICKY NAVBAR (10/10 EXECUTIVE GLASS PANEL - BUTTERY SMOOTH) ═══ */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center pt-2.5 sm:pt-4 px-3 sm:px-6 pointer-events-none">
        <div className="nav-glass pointer-events-auto w-full max-w-7xl rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between gap-3 transition-all">
          
          {/* Left: Logo & Professional Identity */}
          <button
            onClick={() => navigateTo('/')}
            className="nav-brand-btn flex items-center gap-2.5 sm:gap-3 text-left focus:outline-none flex-shrink-0 cursor-pointer select-none"
            title="Mohit Mundke — Home"
          >
            <Monogram size={38} className="flex-shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="font-heading font-extrabold text-sm sm:text-[15px] text-white tracking-tight hover:text-violet-300 transition-colors duration-300 leading-tight whitespace-nowrap">
                Mohit Mundke
              </span>
              <span className="font-mono text-[10px] xl:text-[10.5px] text-slate-400 font-medium tracking-tight hidden md:block whitespace-nowrap">
                <span className="text-cyan-300 font-semibold">Google Ambassador</span>
                <span className="text-slate-600"> · </span>
                <span className="text-amber-400 font-semibold inline-flex items-center gap-1">
                  <AwsLogo className="w-3 h-3" />
                  <span>AWS Leader</span>
                </span>
              </span>
            </div>
          </button>

          {/* Center: Clean Desktop Navigation with Inset Capsule Track */}
          {!isRecruiter && (
            <nav className="nav-track hidden lg:flex items-center gap-0.5 xl:gap-1 p-1 rounded-xl flex-shrink-0">
              {navItems.map((item) => {
                const isActive = route === item.id;
                const isAws = item.isAws;
                return (
                  <button
                    key={item.id}
                    onClick={() => navigateTo(item.id)}
                    className={`nav-pill-btn px-2 xl:px-2.5 py-1.5 text-[11px] xl:text-xs font-medium tracking-tight rounded-lg cursor-pointer whitespace-nowrap flex-shrink-0 select-none ${
                      isActive
                        ? (isAws ? 'active-aws font-semibold text-amber-300 bg-amber-500/20 border border-amber-500/40 shadow-[0_0_12px_rgba(245,158,11,0.25)]' : 'active font-semibold')
                        : (isAws ? 'text-amber-400/90 hover:text-amber-300 hover:bg-amber-500/10' : 'text-slate-400 hover:text-white')
                    }`}
                  >
                    <span className="flex items-center gap-1.5 whitespace-nowrap">
                      {isAws && <AwsLogo className="w-3.5 h-3.5 shrink-0" />}
                      <span className="hidden xl:inline">{item.label}</span>
                      <span className="xl:hidden inline">{item.shortLabel || item.label}</span>
                    </span>
                    {isActive && <span className={isAws ? "nav-active-glow-bar-aws" : "nav-active-glow-bar"} />}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Right: Refined Mode Toggle + Glowing Connect CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
            {/* Simple Clean Mode Toggle */}
            <button
              onClick={() => navigateTo(isRecruiter ? '/' : '/recruiter')}
              className={`nav-mode-btn w-9 h-9 rounded-xl border flex items-center justify-center text-sm cursor-pointer flex-shrink-0 select-none ${
                isRecruiter
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.25)]'
                  : 'bg-white/[0.04] border-white/10 text-slate-300 hover:text-white'
              }`}
              title={isRecruiter ? "Switch to Normal Portfolio Mode" : "Switch to Recruiter Mode"}
            >
              <span>{isRecruiter ? '💼' : '💻'}</span>
            </button>

            {/* Lets Connect - Elevated Gradient CTA with Buttery Smooth Transition */}
            <button
              onClick={() => navigateTo('/contact')}
              className="nav-cta-smooth h-9 px-3.5 sm:px-4 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 flex-shrink-0 cursor-pointer select-none whitespace-nowrap"
            >
              <span>Let&apos;s Connect</span>
              <span className="text-[11px] animate-pulse">✨</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-300 hover:text-white transition-colors flex-shrink-0 cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden pointer-events-auto fixed inset-x-3 top-20 rounded-2xl p-5 border border-white/15 shadow-2xl bg-[#070c1a]/95 backdrop-blur-2xl flex flex-col gap-2 z-50 animate-fadeIn">
            {navItems.map((item) => {
              const isActive = route === item.id;
              const isAws = item.isAws;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    navigateTo(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium text-left flex items-center justify-between transition-all ${
                    isActive
                      ? (isAws ? 'bg-gradient-to-r from-amber-600/30 to-orange-600/30 border border-amber-500/40 text-amber-200 font-bold' : 'bg-gradient-to-r from-violet-600/30 to-blue-600/30 border border-violet-500/40 text-white font-bold')
                      : (isAws ? 'text-amber-300/90 hover:bg-amber-500/10' : 'text-slate-300 hover:bg-white/5')
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {isAws && <AwsLogo className="w-4 h-4 shrink-0" />}
                    <span>{item.label}</span>
                  </span>
                  {isActive && <span className={`text-xs ${isAws ? 'text-amber-400' : 'text-violet-400'}`}>✦</span>}
                </button>
              );
            })}
            <div className="pt-2 mt-2 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => {
                  navigateTo(isRecruiter ? '/' : '/recruiter');
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold text-left flex items-center gap-2"
              >
                <span>💼</span>
                <span>{isRecruiter ? 'Switch to Normal Mode' : 'Switch to Recruiter Mode'}</span>
              </button>
              <button
                onClick={() => {
                  navigateTo('/contact');
                  setMobileMenuOpen(false);
                }}
                className="cta-primary w-full py-3 rounded-xl text-xs font-bold text-center mt-1"
              >
                Let&apos;s Connect ✨
              </button>
              <a
                href="/resume.pdf"
                target="_blank"
                download
                className="px-4 py-2.5 rounded-xl bg-violet-600/15 border border-violet-500/30 text-violet-300 text-xs font-semibold text-center"
              >
                📄 Download Official Resume
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ═══ 2. MAIN DEDICATED PAGE ROUTER ═══ */}
      <main className="relative z-10 pt-28 pb-20 flex-1">
        {route === '/' && <HomePage navigateTo={navigateTo} />}
        {route === '/about' && <AboutPage navigateTo={navigateTo} />}
        {route === '/skills' && <SkillsPage navigateTo={navigateTo} />}
        {route === '/experience' && <ExperiencePage navigateTo={navigateTo} />}
        {route === '/aws-journey' && <AwsJourneyPage navigateTo={navigateTo} />}
        {route === '/projects' && <ProjectsPage navigateTo={navigateTo} />}
        {route === '/education' && <EducationPage navigateTo={navigateTo} />}
        {route === '/achievements' && <AchievementsPage navigateTo={navigateTo} />}
        {route === '/gallery' && <GalleryPage navigateTo={navigateTo} />}
        {route === '/contact' && <ContactPage navigateTo={navigateTo} />}
        {route === '/recruiter' && <RecruiterPage navigateTo={navigateTo} />}
      </main>

      {/* ═══ 3. COMPREHENSIVE MULTI-PAGE FOOTER ═══ */}
      <footer className="relative z-10 border-t border-white/10 bg-[#020408] pt-16 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-16">
          
          <div className="glass-card p-8 sm:p-12 rounded-3xl border border-white/15 bg-gradient-to-r from-violet-950/40 via-[#070b18] to-[#04060d] flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-xl text-center md:text-left relative z-10">
              <span className="font-mono text-xs uppercase tracking-widest text-violet-400 font-semibold block mb-2">READY TO CONNECT</span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white tracking-tight">
                Let&apos;s build something <span className="gradient-text">meaningful.</span>
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed">
                Open to opportunities, collaborations, innovative ideas, and meaningful conversations.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3.5 relative z-10">
              <button
                onClick={() => navigateTo('/contact')}
                className="cta-primary px-7 py-3 rounded-full text-xs sm:text-sm font-bold shadow-xl shadow-violet-600/35"
              >
                Get in touch →
              </button>
              <a
                href={`mailto:${personalInfo.email}`}
                className="cta-secondary px-7 py-3 rounded-full text-xs sm:text-sm font-semibold hover:border-violet-500/50"
              >
                Email me
              </a>
            </div>
          </div>

          <div className="glass-card p-6 sm:p-7 rounded-3xl border border-white/10 bg-[#050814]/90 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl border transition-all ${
                isRecruiter
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-400 shadow-lg shadow-amber-500/20'
                  : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400 shadow-lg shadow-emerald-500/20'
              }`}>
                {isRecruiter ? '💼' : '🟢'}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-heading font-bold text-sm sm:text-base text-white">
                    {isRecruiter ? 'Recruiter Mode Active' : 'Normal Portfolio Mode'}
                  </h3>
                  <span className={`font-mono text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${
                    isRecruiter
                      ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                      : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                  }`}>
                    {isRecruiter ? '🟠 Orange Mode' : '🟢 Green Mode'}
                  </span>
                </div>
                <p className="text-slate-400 text-xs mt-0.5">
                  {isRecruiter
                    ? 'Highlighting professional summary, skills matrix, verified credentials, and fast contact links.'
                    : 'Displaying complete interactive animations, bento storytelling, and deep project case studies.'}
                </p>
              </div>
            </div>

            <button
              onClick={() => navigateTo(isRecruiter ? '/' : '/recruiter')}
              className={`mode-pill ${isRecruiter ? 'mode-pill-recruiter' : 'mode-pill-normal'} whitespace-nowrap`}
              title={isRecruiter ? "Switch to Normal Mode" : "Switch to Recruiter Mode"}
            >
              {isRecruiter ? 'Switch to Normal Mode 🟢' : 'Switch to Recruiter Mode 💼'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pt-4">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Monogram size={38} />
                <div>
                  <h3 className="font-heading font-extrabold text-base text-white">Mohit Mundke</h3>
                  <p className="font-mono text-xs text-violet-400 font-semibold">AI &amp; Data Science Student</p>
                </div>
              </div>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Passionate about AI, software development, innovation, and building meaningful digital experiences through technology.
              </p>
              <div className="pt-2">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[11px] font-mono font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Available for Opportunities
                </span>
              </div>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400 font-bold block mb-4">
                EXPLORE
              </span>
              <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
                {navItems.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => navigateTo(link.id)}
                      className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1.5 transition-all duration-200 group text-left"
                    >
                      <span className="text-violet-500 opacity-0 group-hover:opacity-100 transition-opacity font-bold">▸</span>
                      <span>{link.label}</span>
                      {link.isAws && <AwsLogo className="w-3.5 h-3.5 ml-1 inline-block shrink-0" />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400 font-bold block mb-4">
                CONNECT
              </span>
              <ul className="space-y-3 text-xs text-slate-400 font-medium">
                <li>
                  <a
                    href={personalInfo.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 hover:text-blue-400 hover:translate-x-1 transition-all"
                  >
                    <span className="w-7 h-7 rounded-lg bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-blue-400 text-xs">in</span>
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href={personalInfo.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 hover:text-white hover:translate-x-1 transition-all"
                  >
                    <span className="w-7 h-7 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-white text-xs">🐙</span>
                    <span>GitHub</span>
                  </a>
                </li>
                <li>
                  <a
                    href={personalInfo.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 hover:text-pink-400 hover:translate-x-1 transition-all"
                  >
                    <span className="w-7 h-7 rounded-lg bg-pink-600/15 border border-pink-500/30 flex items-center justify-center text-pink-400 text-xs">📸</span>
                    <span>Instagram</span>
                  </a>
                </li>
                <li>
                  <a
                    href={personalInfo.social.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-emerald-400 hover:text-emerald-300 hover:translate-x-1 transition-all group font-semibold"
                  >
                    <span className="w-7 h-7 rounded-lg bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300 text-xs shadow-sm shadow-emerald-500/30">💬</span>
                    <span>WhatsApp (+91 9767969701)</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400 font-bold block mb-4">
                GET IN TOUCH
              </span>
              <ul className="space-y-3 text-xs text-slate-400 font-medium">
                <li className="flex items-start gap-2.5">
                  <span className="text-base mt-0.5">📧</span>
                  <div>
                    <span className="block text-[10px] font-mono uppercase text-slate-400">Email</span>
                    <a href={`mailto:${personalInfo.email}`} className="text-slate-300 hover:text-violet-400 break-all transition-colors font-mono">
                      {personalInfo.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-base mt-0.5">📱</span>
                  <div>
                    <span className="block text-[10px] font-mono uppercase text-slate-400">Phone</span>
                    <a href={`tel:${personalInfo.phone}`} className="text-slate-300 hover:text-violet-400 transition-colors font-mono">
                      {personalInfo.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-base mt-0.5">💬</span>
                  <div>
                    <span className="block text-[10px] font-mono uppercase text-slate-400">WhatsApp</span>
                    <a href={personalInfo.social.whatsapp} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline transition-colors font-mono">
                      Chat on WhatsApp
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-base mt-0.5">📄</span>
                  <div>
                    <span className="block text-[10px] font-mono uppercase text-slate-400">Resume</span>
                    <a href={getResumePdfSrc()} target="_blank" download="Mohit-Mundke-Resume.pdf" className="text-violet-400 hover:underline font-mono font-semibold">
                      Download Resume (PDF) ↗
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-base mt-0.5">📍</span>
                  <div>
                    <span className="block text-[10px] font-mono uppercase text-slate-400">Location</span>
                    <span className="text-slate-300 font-mono">{personalInfo.location}</span>
                  </div>
                </li>
              </ul>
            </div>

          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
            <p>© 2026 Mohit Mundke. All rights reserved.</p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 hover:border-violet-500/40 transition-all flex items-center gap-1.5"
              title="Back to top"
            >
              <span>Back to top</span>
              <span>↑</span>
            </button>
          </div>

        </div>
      </footer>

      {/* ═══ 4. FLOATING WHATSAPP SUPPORT BUTTON (BOTTOM LEFT) ═══ */}
      <div className="fixed bottom-6 left-6 z-40">
        <a
          href={personalInfo.social.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-float-btn"
          title="Chat with me on WhatsApp (+91 9767969701)"
        >
          <span className="text-base">💬</span>
          <span className="hidden sm:inline">Chat on WhatsApp</span>
        </a>
      </div>

      {/* ═══ 5. FLOATING AI ASSISTANT WIDGET (BOTTOM RIGHT) ═══ */}
      <div className="fixed bottom-6 right-6 z-50">
        {!aiOpen && (
          <button
            onClick={() => setAiOpen(true)}
            className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 text-white font-bold text-xs shadow-2xl shadow-violet-600/40 hover:scale-105 transition-all"
          >
            <span>✨ Ask Mohit</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          </button>
        )}

        {aiOpen && (
          <div className="w-80 sm:w-96 rounded-2xl glass-card border border-white/20 p-4 shadow-2xl bg-[#070b18]/95 flex flex-col h-[450px]">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="text-lg">🤖</span>
                <div>
                  <p className="font-heading font-bold text-xs text-white">Ask Mohit&apos;s AI Assistant</p>
                  <p className="text-[10px] text-emerald-400 font-mono">● Online &amp; Ready</p>
                </div>
              </div>
              <button onClick={() => setAiOpen(false)} className="text-slate-400 hover:text-white text-xs p-1">✕</button>
            </div>

            <div className="flex flex-wrap gap-1.5 py-2 border-b border-white/5 text-[10px]">
              <button onClick={() => handleAiSend('Tell me about your AWS Journey and SBG Leader role')} className="px-2 py-1 rounded bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1 font-medium"><AwsLogo className="w-3 h-3" /> AWS Journey?</button>
              <button onClick={() => handleAiSend('Tell me about your Google Ambassador role')} className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-slate-300">GSA Silver?</button>
              <button onClick={() => handleAiSend('What is FocusNext Wellness?')} className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-slate-300">FocusNext?</button>
              <button onClick={() => handleAiSend('What is your education background?')} className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-slate-300">Education?</button>
            </div>

            <div className="flex-1 overflow-y-auto py-3 space-y-2.5 text-xs">
              {aiMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] p-2.5 rounded-xl ${
                      msg.role === 'user'
                        ? 'bg-violet-600 text-white font-medium rounded-tr-none'
                        : 'bg-white/5 border border-white/10 text-slate-300 rounded-tl-none leading-relaxed'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2.5 border-t border-white/10 flex gap-2">
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAiSend()}
                placeholder="Ask about skills, education, projects..."
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
              />
              <button
                onClick={() => handleAiSend()}
                className="px-3.5 py-2 bg-gradient-to-r from-violet-600 to-blue-600 text-white font-bold rounded-lg text-xs hover:brightness-110"
              >
                Send
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}

const rootElement = document.getElementById('root');
if (rootElement) {
  const createRoot = (window.ReactDOM && window.ReactDOM.createRoot) || (typeof ReactDOM !== 'undefined' ? ReactDOM.createRoot : null);
  if (createRoot) {
    const root = createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = App;
}
