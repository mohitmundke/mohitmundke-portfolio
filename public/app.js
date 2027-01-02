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

/* ─── UNIFIED 16PX LINE ICON SET (STROKE 1.5) ─── */
function UiIcon({ name, className = "w-4 h-4 shrink-0" }) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": "true"
  };

  switch (name) {
    case 'folder':
      return (
        <svg {...props}>
          <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
        </svg>
      );
    case 'award':
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case 'graduation':
      return (
        <svg {...props}>
          <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
          <path d="M22 10v6" />
          <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
        </svg>
      );
    case 'code':
      return (
        <svg {...props}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case 'arrow-right':
      return (
        <svg {...props}>
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      );
    case 'arrow-up':
      return (
        <svg {...props}>
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
      );
    case 'arrow-up-right':
      return (
        <svg {...props}>
          <path d="M7 17 17 7" />
          <path d="M7 7h10v10" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...props}>
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    case 'phone':
      return (
        <svg {...props}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case 'message':
      return (
        <svg {...props}>
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        </svg>
      );
    case 'file':
      return (
        <svg {...props}>
          <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
          <path d="M14 2v4a2 2 0 0 0 2 2h4" />
        </svg>
      );
    case 'map-pin':
      return (
        <svg {...props}>
          <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case 'briefcase':
      return (
        <svg {...props}>
          <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          <rect width="20" height="14" x="2" y="6" rx="2" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...props}>
          <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
          <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
          <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
        </svg>
      );
    case 'terminal':
      return (
        <svg {...props}>
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" x2="20" y1="19" y2="19" />
        </svg>
      );
    case 'x':
      return (
        <svg {...props}>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      );
    case 'menu':
      return (
        <svg {...props}>
          <line x1="4" x2="20" y1="12" y2="12" />
          <line x1="4" x2="20" y1="6" y2="6" />
          <line x1="4" x2="20" y1="18" y2="18" />
        </svg>
      );
    case 'arrow-left':
      return (
        <svg {...props}>
          <path d="M19 12H5" />
          <path d="m12 19-7-7 7-7" />
        </svg>
      );
    case 'arrow-down':
      return (
        <svg {...props}>
          <path d="M12 5v14" />
          <path d="m19 12-7 7-7-7" />
        </svg>
      );
    case 'check':
      return (
        <svg {...props}>
          <path d="M20 6 9 17l-5-5" />
        </svg>
      );
    case 'calendar':
      return (
        <svg {...props}>
          <path d="M8 2v4" />
          <path d="M16 2v4" />
          <rect width="18" height="18" x="3" y="4" rx="2" />
          <path d="M3 10h18" />
        </svg>
      );
    case 'users':
      return (
        <svg {...props}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'building':
      return (
        <svg {...props}>
          <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
          <path d="M9 22v-4h6v4" />
          <path d="M8 6h.01" />
          <path d="M16 6h.01" />
          <path d="M12 6h.01" />
          <path d="M12 10h.01" />
          <path d="M12 14h.01" />
          <path d="M16 10h.01" />
          <path d="M16 14h.01" />
          <path d="M8 10h.01" />
          <path d="M8 14h.01" />
        </svg>
      );
    case 'cloud':
      return (
        <svg {...props}>
          <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
        </svg>
      );
    case 'cpu':
      return (
        <svg {...props}>
          <rect width="16" height="16" x="4" y="4" rx="2" />
          <rect width="6" height="6" x="9" y="9" rx="1" />
          <path d="M15 2v2" />
          <path d="M15 20v2" />
          <path d="M2 15h2" />
          <path d="M2 9h2" />
          <path d="M20 15h2" />
          <path d="M20 9h2" />
          <path d="M9 2v2" />
          <path d="M9 20v2" />
        </svg>
      );
    case 'globe':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </svg>
      );
    case 'camera':
      return (
        <svg {...props}>
          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
          <circle cx="12" cy="13" r="3" />
        </svg>
      );
    case 'download':
      return (
        <svg {...props}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" x2="12" y1="15" y2="3" />
        </svg>
      );
    case 'search':
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      );
    case 'target':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    case 'book':
      return (
        <svg {...props}>
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...props}>
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...props}>
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      );
    default:
      return null;
  }
}

const statsData = [
  {
    icon: <UiIcon name="folder" />,
    iconName: 'folder',
    value: '9+',
    label: 'Shipped projects',
    desc: 'Repos & live builds',
    color: 'blue',
    route: '/projects'
  },
  {
    icon: <UiIcon name="award" />,
    iconName: 'award',
    value: '2+',
    label: 'Hackathons',
    desc: 'Competed & presented',
    color: 'blue',
    route: '/gallery'
  },
  {
    icon: <UiIcon name="graduation" />,
    iconName: 'graduation',
    value: 'GID 5314',
    label: 'Google Ambassador',
    desc: 'Silver Navigator badge',
    color: 'blue',
    route: '/gallery'
  },
  {
    isAws: true,
    icon: 'aws',
    iconName: 'aws',
    value: 'AY 26–27',
    label: 'AWS SBG Leader',
    desc: 'DYPCOEI Pune chapter',
    color: 'aws',
    route: '/aws-journey'
  },
  {
    icon: <UiIcon name="code" />,
    iconName: 'code',
    value: '10+',
    label: 'Technologies',
    desc: 'Core languages & tools',
    color: 'blue',
    route: '/skills'
  }
];

const coreBeliefs = [
  {
    icon: 'target',
    title: 'Purpose-driven software',
    desc: 'Technology is at its best when it solves real human friction, protects focus, and simplifies everyday engineering workflows.'
  },
  {
    icon: 'users',
    title: 'Community empowerment',
    desc: 'Engineering leadership means lifting peers, sharing technical documentation openly, and running collaborative developer sessions.'
  },
  {
    icon: 'cpu',
    title: 'Adaptive curiosity',
    desc: 'Computer science shifts quickly. Grounding AI workflows in strong systems fundamentals is how durable tools get built.'
  }
];

const skillCategories = [
  {
    id: 'programming',
    title: 'Programming languages',
    desc: 'Core languages for algorithmic problem solving, application logic, and data workflows.',
    skills: [
      { name: 'Python', tag: 'AI, ML, backend & scripting', level: 'Advanced', icon: 'code' },
      { name: 'Java', tag: 'OOP & application logic', level: 'Intermediate', icon: 'code' },
      { name: 'C / C++', tag: 'System fundamentals & DSA', level: 'Intermediate', icon: 'terminal' },
      { name: 'JavaScript (ES6+)', tag: 'Modern web & async', level: 'Proficient', icon: 'code' }
    ]
  },
  {
    id: 'web',
    title: 'Web development',
    desc: 'Modern frontend and full-stack technologies for accessible, responsive interfaces.',
    skills: [
      { name: 'HTML5 & CSS3', tag: 'Semantic layouts & styling', level: 'Advanced', icon: 'globe' },
      { name: 'Tailwind CSS', tag: 'Utility-first design systems', level: 'Advanced', icon: 'layers' },
      { name: 'React', tag: 'Component architecture & hooks', level: 'Proficient', icon: 'layers' },
      { name: 'REST APIs', tag: 'Client-server integration', level: 'Proficient', icon: 'terminal' }
    ]
  },
  {
    id: 'ai-data',
    title: 'AI & Data Science',
    desc: 'Applied machine learning models, generative AI integrations, and data analysis.',
    skills: [
      { name: 'Artificial Intelligence', tag: 'Foundations & workflows', level: 'Specialization', icon: 'cpu' },
      { name: 'Machine Learning', tag: 'Supervised & unsupervised basics', level: 'Intermediate', icon: 'target' },
      { name: 'Data Science & Analytics', tag: 'Insights, EDA & statistics', level: 'Proficient', icon: 'layers' },
      { name: 'Google Gemini AI', tag: 'GenAI & prompt engineering', level: 'Advanced', icon: 'cpu' }
    ]
  },
  {
    id: 'tools',
    title: 'Tools & platforms',
    desc: 'Developer workflows, version control, and cloud developer environments.',
    skills: [
      { name: 'Git & GitHub', tag: 'Version control & open source', level: 'Advanced', icon: 'code' },
      { name: 'VS Code', tag: 'Primary development environment', level: 'Advanced', icon: 'terminal' },
      { name: 'Google Tech Tools', tag: 'Workspace & AI developer tools', level: 'Advanced', icon: 'globe' },
      { name: 'AI developer utilities', tag: 'Workflow acceleration', level: 'Proficient', icon: 'cpu' }
    ]
  },
  {
    id: 'leadership',
    title: 'Leadership & collaboration',
    desc: 'Community building, technical sessions, team coordination, and event execution.',
    skills: [
      { name: 'Leadership', tag: 'AWS SBG & Google Ambassador', level: 'Core role', icon: 'award' },
      { name: 'Public speaking', tag: 'Technical sessions & workshops', level: 'Active', icon: 'users' },
      { name: 'Event management', tag: 'Fund My Crazy, Career Glow-up Night', level: 'Delivered', icon: 'calendar' },
      { name: 'Community building', tag: 'Peer mentoring & advocacy', level: 'Active', icon: 'users' },
      { name: 'Problem solving', tag: 'Collaborative engineering', level: 'Core quality', icon: 'target' }
    ]
  },
  {
    id: 'cloud',
    title: 'Cloud computing & AWS',
    desc: 'Cloud infrastructure concepts, core AWS services, and architecture fundamentals.',
    skills: [
      { name: 'AWS Cloud Fundamentals', tag: 'Global infrastructure & virtualization', level: 'Intermediate', icon: 'cloud' },
      { name: 'Amazon EC2 & S3', tag: 'Compute & object storage', level: 'Hands-on', icon: 'cloud' },
      { name: 'AWS IAM & Security', tag: 'Access control & policies', level: 'Hands-on', icon: 'shield' },
      { name: 'AWS Lambda & Serverless', tag: 'Event-driven functions', level: 'Learning', icon: 'cpu' },
      { name: 'Cloud architecture basics', tag: 'High availability & fault tolerance', level: 'Foundational', icon: 'building' }
    ]
  }
];

const experienceData = [
  {
    role: 'Student Builder Group Leader',
    company: 'AWS Student Builder Group, DYPCOEI',
    period: 'AY 2026–2027 · Active',
    type: 'Leadership & technical community',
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
    ctaText: 'Explore Dedicated AWS Journey'
  },
  {
    role: 'Google Student Ambassador (GID: 5314)',
    company: 'Google',
    period: 'May 2026 – Present',
    type: 'Leadership & community advocacy',
    badge: 'Silver Badge Ambassador (The Navigator)',
    badgeColor: 'teal',
    icon: 'award',
    description: 'Leading technology awareness initiatives, organizing campus technical sessions on Google Gemini AI and modern developer tools, and driving student engagement through collaborative workshops.',
    responsibilities: [
      'Spearheaded campus initiatives including Fund My Crazy and Career Glow-up Night.',
      'Conducted hands-on student sessions exploring Google Gemini AI applications and prompt engineering.',
      'Represented the campus developer community to empower peers with modern technical skills.'
    ],
    skills: ['Community Leadership', 'Google Gemini AI', 'Public Speaking', 'Event Execution', 'Developer Advocacy']
  },
  {
    role: 'Full Stack Development Intern',
    company: 'Thiranex',
    period: '11 Aug – 10 Sept 2026',
    type: 'Technical internship',
    badge: 'Applied engineering',
    badgeColor: 'teal',
    icon: 'terminal',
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
    type: 'Peer network & tech growth',
    badge: 'Peer collaboration',
    badgeColor: 'neutral',
    icon: 'users',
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
    id: 'focusnext',
    repo: 'mohitmundke/FocusNext-Wellness',
    year: 'Oct 2026',
    track: 'deployed',
    name: 'FocusNext Health (FocusNext-Wellness)',
    category: 'Remote healthcare · Next.js & TypeScript',
    badge1: 'Next.js 14 · Live on Vercel',
    badge2: 'Featured build',
    featured: true,
    tagline: 'Remote healthcare, live telehealth clinic, AI clinical triage, and ergonomic posture/eye wellness built with Next.js 14 and TypeScript.',
    description: 'FocusNext Health delivers a unified typed workspace combining virtual doctor consultations, continuous vitals telemetry (BP, HR/ECG, SpO2, glucose), diagnostic EHR biomarker labs, prescription tracking, and 20-20-20 focus/eye wellness timers.',
    purpose: 'To unify clinical remote care, medication workflows, and everyday screen-fatigue ergonomics inside one calm TypeScript interface.',
    targetUsers: 'Patients, remote clinicians, students, and software engineers managing long screen sessions and chronic vitals.',
    problem: 'Telehealth consultations, diagnostic lab logs, prescription refills, and developer posture/eye break routines usually live across separate disconnected apps.',
    solution: 'Built a Next.js 14 App Router platform in strict TypeScript with Zod/React Hook Form auth, an interactive vitals and ECG hub, protocol-driven clinical triage, Web Audio alerts, and ABHA card tooling.',
    technologies: ['Next.js 14', 'TypeScript', 'React 18', 'Tailwind CSS', 'React Hook Form', 'Zod', 'Three.js', 'Web Audio API'],
    liveUrl: 'https://focusnextwellness.vercel.app',
    githubUrl: 'https://github.com/mohitmundke/FocusNext-Wellness',
    hasLiveDemo: true,
    visualIcon: 'heart',
    visualHighlight: 'Live on Vercel · TypeScript strict · 15+ portal modules',
    highlights: [
      'Virtual telehealth consultation workspace with in-call clinical notes and Rx generator',
      'Vitals dashboard tracking blood pressure, ECG heart rate, SpO2, and blood glucose',
      'Protocol-based AI symptom triage, EHR diagnostic biomarker charts, and emergency SOS view',
      'Integrated ergonomic focus timer, eye health 20-20-20 reminders, and posture guidance'
    ]
  },
  {
    id: 'savelq',
    repo: 'mohitmundke/SavelQ',
    year: 'Nov 2026',
    track: 'deployed',
    name: 'SaveIQ — AI Savings Goal Tracker (SavelQ)',
    category: 'Personal finance · AI & automation',
    badge1: 'Apps Script + FastAPI + Groq',
    badge2: 'Live on Vercel',
    featured: true,
    tagline: 'AI savings discipline platform combining Groq Llama-3.3-70B coaching, Google Sheets persistence, automated Gmail audits, and PDF reporting.',
    description: 'SaveIQ (repository: SavelQ) tracks personal savings milestones with real-time completion KPIs, behavioral pacing insights powered by Groq Cloud (Llama-3.3-70B), a Python FastAPI PDF service, and serverless Google Apps Script automation.',
    purpose: 'To help users establish structured savings targets, monitor portfolio progress, and catch approaching deadlines automatically.',
    targetUsers: 'Students, savers, and households planning milestone budgets for travel, devices, or emergency funds.',
    problem: 'Static spreadsheets lack automated pacing forecasts, approaching-deadline email reminders, and tailored behavioral coaching.',
    solution: 'Engineered a multi-mode architecture pairing a Vercel web frontend, Google Apps Script + Sheets storage with daily 8:00 AM Gmail triggers, and an optional FastAPI + ReportLab PDF microservice.',
    technologies: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Python', 'FastAPI', 'Google Apps Script', 'Google Sheets DB', 'Groq AI (Llama-3.3-70B)', 'ReportLab PDF'],
    liveUrl: 'https://savel-q.vercel.app',
    githubUrl: 'https://github.com/mohitmundke/SavelQ',
    hasLiveDemo: true,
    visualIcon: 'layers',
    visualHighlight: 'Live on Vercel · Groq Llama-3.3-70B · Automated Gmail audits',
    highlights: [
      'Serverless Google Apps Script controller synced with an auto-initialized Google Sheets Goals database',
      'Optional Python FastAPI microservice (app.py) generating ReportLab PDF progress reports',
      'Automated 8:00 AM Gmail audit trigger flagging 7-day approaching and overdue targets',
      'Real-time discipline dashboard tracking total target, total saved, completion %, and at-risk goals'
    ]
  },
  {
    id: 'soilosync',
    repo: 'mohitmundke/soilOsync',
    year: 'Aug 2026',
    track: 'deployed',
    name: 'soilOsync — Smart Soil Monitoring',
    category: 'Smart agriculture · IoT & telemetry',
    badge1: 'Smart agriculture & IoT',
    badge2: 'IoT & AI platform',
    featured: true,
    tagline: 'Smart soil monitoring platform built with React, TypeScript, Vite, Radix UI, Recharts, and a Google Gemini agricultural assistant.',
    description: 'soilOsync is a smart soil monitoring solution designed to help track and interpret soil conditions through structured telemetry. The project pairs analytical views with an integrated Gemini chatbox to make agricultural sensor data clearer.',
    shortDescription: 'A smart soil monitoring platform built to provide real-time soil insights and support data-driven agricultural decisions.',
    purpose: 'To equip farmers, researchers, and growers with clear soil telemetry for precision irrigation and sustainable field management.',
    targetUsers: 'Farmers, agronomists, precision agriculture practitioners, and sustainable farming communities.',
    problem: 'Manual estimation or delayed lab checks for moisture, temperature, and soil parameters frequently cause over-irrigation and inconsistent crop outcomes.',
    solution: 'soilOsync combines continuous soil condition monitoring, Recharts analytical dashboards, and an agricultural assistant powered by Google Gemini.',
    technologies: ['React 18', 'TypeScript', 'Vite 6', 'Tailwind CSS v4', 'Radix UI', 'MUI', 'Recharts', 'Google Gemini AI'],
    liveUrl: 'https://github.com/mohitmundke/soilOsync',
    githubUrl: 'https://github.com/mohitmundke/soilOsync',
    hasLiveDemo: false,
    visualIcon: 'globe',
    visualHighlight: 'Real-time soil telemetry · AI agricultural assistant',
    highlights: [
      'Real-time soil parameter tracking (moisture, temperature, soil condition metrics)',
      'Integrated agricultural chat assistant configurable with Google Gemini AI',
      'Responsive TypeScript interface built with React 18, Vite 6, Radix UI, and Recharts',
      'Decision support for targeted irrigation and sustainable cultivation'
    ]
  },
  {
    id: 'poromptwarr',
    repo: 'mohitmundke/poromptwarr',
    year: 'Oct 2026',
    track: 'deployed',
    name: 'CityPulse — Smart City & Safety Platform (poromptwarr)',
    category: 'Civic safety · Maps & AI routing',
    badge1: 'Express + Vite + Gemini + Leaflet',
    badge2: 'Hackathon MVP',
    featured: true,
    tagline: 'Full-stack Pune exploration and safety platform combining Leaflet hazard maps, OSRM safer bypass routes, multi-place comparison, and Gemini cultural guides.',
    description: 'CityPulse (repository: poromptwarr) unifies curated OpenStreetMap place discovery across 22+ Pune locations with citizen safety reporting, server-side Gemini severity classification, OSRM perimeter routing, and interactive heritage storytelling.',
    purpose: 'To help tourists, new students, and budget travelers explore cities safely while evaluating cleanliness, safety, affordability, and accessibility.',
    targetUsers: 'Tourists, relocating university students, solo travelers, and civic tech testers.',
    problem: 'Conventional navigation maps ignore hyperlocal street lighting, crowdsourced hazard reports, accessibility ratings, and cultural heritage context.',
    solution: 'Built a full-stack TypeScript Express + Vite application proxying @google/genai endpoints for report triage and heritage guides alongside OSRM perimeter detours around red zones.',
    technologies: ['TypeScript', 'React', 'Express', 'Vite', 'Google Gemini (@google/genai)', 'Leaflet', 'OpenStreetMap', 'OSRM Routing'],
    liveUrl: 'https://github.com/mohitmundke/poromptwarr',
    githubUrl: 'https://github.com/mohitmundke/poromptwarr',
    hasLiveDemo: false,
    visualIcon: 'map-pin',
    visualHighlight: '22+ Pune locations · OSRM detour engine · Gemini triage',
    highlights: [
      'Interactive Leaflet map syncing 22+ places across Heritage, Food, Budget Stays, and Sights',
      'Citizen safety report pipeline classified into low/medium/high severity via /api/gemini/classify-report',
      'OSRM safer-route engine avoiding high-severity incident buffers via perimeter avenues',
      '2-to-4 location comparison matrix scoring composite 0-100 ratings with AI verdict summaries'
    ]
  },
  {
    id: 'tv-girl-ascii',
    repo: 'mohitmundke/tv-girl-ascii',
    year: 'Dec 2026',
    track: 'creative',
    name: 'tv-girl-ascii — Audio-Reactive ASCII Visualizer',
    category: 'Creative coding · Canvas & audio DSP',
    badge1: 'HTML5 Canvas + Web Audio FFT',
    badge2: 'Zero-dependency',
    featured: true,
    tagline: 'Single-file HTML5 Canvas ASCII animation with 3x3 subpixel supersampling, dual spotlight sigmoid color grading, Gaussian bloom, and Web Audio FFT.',
    description: 'Transforms a monochrome crimson photograph into a breathing dual-lit pink and blue ASCII artwork inspired by TV Girl, complete with 12 fps film grain, quarter-resolution phosphor bloom, and a looping FFT-reactive MP3 soundtrack.',
    purpose: 'To build an offline-capable real-time ASCII shader and audio visualizer purely in native HTML5 Canvas and typed JavaScript arrays.',
    targetUsers: 'Creative coders, generative graphics learners, and music-visual web builders.',
    problem: 'Local file:// images often taint HTML5 Canvas reads, and slow animated ASCII frames flicker without subpixel supersampling and calibrated monospace metrics.',
    solution: 'Embedded source assets as Base64 data URIs inside index.html using Float32Array bilinear sampling grids, piecewise sigmoid lighting curves, Gaussian glow compositing, and a 64-bin Web Audio AnalyserNode.',
    technologies: ['HTML5 Canvas', 'Vanilla JS (ES6+)', 'Web Audio API (FFT)', 'Float32Array Buffers', 'Base64 Data URLs'],
    liveUrl: 'https://github.com/mohitmundke/tv-girl-ascii',
    githubUrl: 'https://github.com/mohitmundke/tv-girl-ascii',
    hasLiveDemo: false,
    visualIcon: 'cpu',
    visualHighlight: '3x3 subpixel sampling · 20s breathing loop · 64-bin FFT bloom',
    highlights: [
      'Logistic sigmoid split-spotlight shader toggling Pink & Blue and Original Red palettes (C key)',
      '3x3 subpixel supersampling calibrated to monospace glyph aspect metrics up to 2x DPR',
      'Seamless 20-second kinematic breathing and elliptical head-tilt loop via bilinear lookups',
      '64-bin Web Audio FFT analyser pulsing luminance and quarter-res Gaussian glow with M/Space controls'
    ]
  },
  {
    id: 'smart-inventory',
    repo: 'mohitmundke/Smart-Inventory-Manager-with-Persistent-Storage',
    year: 'May 2026',
    track: 'creative',
    name: 'Smart Inventory Manager with Persistent Storage',
    category: 'Systems programming · C & C++',
    badge1: 'C binary I/O + C++ CLI',
    badge2: 'Persistent flat-file',
    featured: false,
    tagline: 'Hybrid C/C++ CLI inventory manager persisting fixed-width structs in inventory.dat with duplicate ID rejection and soft-delete tombstones.',
    description: 'Pairs a C binary file-storage kernel (inventory.c / inventory.h) with an object-oriented C++ CLI controller (InventoryManager.cpp / main.cpp) compiled via GNU Make for reliable disk persistence across runs.',
    purpose: 'To engineer deterministic CRUD persistence in C/C++ without external database dependencies using binary record seeks and extern "C" linkage.',
    targetUsers: 'Computer science students and systems learners exploring C/C++ interoperability and flat-file binary storage.',
    problem: 'Basic terminal inventory programs lose state on exit, while naive full-file rewrites make in-place record updates and deletions error-prone.',
    solution: 'Separated low-level C fopen/fseek/fwrite storage with is_deleted tombstones from a C++ manager that filters active structs and sorts output by ID via std::sort.',
    technologies: ['C', 'C++', 'GNU Make', 'Binary File I/O (stdio.h)', 'STL Vector & Sort'],
    liveUrl: 'https://github.com/mohitmundke/Smart-Inventory-Manager-with-Persistent-Storage',
    githubUrl: 'https://github.com/mohitmundke/Smart-Inventory-Manager-with-Persistent-Storage',
    hasLiveDemo: false,
    visualIcon: 'terminal',
    visualHighlight: 'Binary inventory.dat · Soft-delete tombstones · Makefile build',
    highlights: [
      'Modular C storage layer linked via extern "C" into a C++ InventoryManager CLI class',
      'Duplicate active-ID rejection across restarts backed by binary inventory.dat',
      'In-place random-access record updates and soft deletes via fseek and is_deleted flag',
      'ID-sorted tabular output using std::vector and std::sort built via GNU Make'
    ]
  },
  {
    id: 'cinematic-portal',
    repo: 'mohitmundke/mohitmundke-portfolio',
    year: '2026',
    track: 'deployed',
    name: 'MONOLITH. Portal Architecture',
    category: 'Editorial motion & physical archive',
    badge1: 'Interactive scroll & deck',
    badge2: 'Featured build',
    featured: true,
    tagline: 'Scroll-driven portal with splitting wordmark, tactile throwable card deck, and hairline project ledger.',
    description: 'An obsidian editorial landing architecture built with custom scroll-linked portal physics, 60fps requestAnimationFrame orchestration, throwable card deck with pointer capture, and tabular schedule indices.',
    purpose: 'To establish an unmistakable engineering showcase with tactile interaction instead of generic template cards.',
    targetUsers: 'Technical recruiters, engineering hiring managers, and design-minded developers.',
    problem: 'Conventional portfolio landing pages repeat identical card grids and gradient badges without structural restraint.',
    solution: 'Engineered an original reversible portal interaction where obsidian slabs part on scroll to reveal the portrait frame alongside a keyboard-accessible throwable archive deck.',
    technologies: ['Syne Display Font', 'Sora Body Font', 'Vanilla JS (ES6+)', 'Pointer Capture API', 'IntersectionObserver', 'requestAnimationFrame', 'Tailwind CSS'],
    liveUrl: '/portal/',
    githubUrl: 'https://github.com/mohitmundke',
    hasLiveDemo: true,
    visualIcon: 'layers',
    visualHighlight: 'Reversible scroll portal · Throwable deck · Hairline roster',
    highlights: [
      'Signature portal stage parting on scroll to reveal full-bleed portrait',
      'Wordmark expansion, letter-spacing adjustment, and reversible panel translation',
      'Tactile throwable sleeve deck with pointer capture and keyboard navigation',
      'Minimalist hairline roster and responsive milestone schedule table'
    ]
  },
  {
    id: 'portfolio',
    repo: 'mohitmundke/mohitmundke-portfolio',
    year: '2026',
    track: 'deployed',
    name: 'Personal Portfolio & Local Q&A Index',
    category: 'Web engineering & digital identity',
    badge1: 'Interactive web & Q&A',
    badge2: 'Portal architecture',
    featured: false,
    tagline: 'Interactive portfolio built with React, Vite, Recruiter View mode, and a local Q&A assistant.',
    description: 'Designed and engineered with an obsidian editorial interface, dual portfolio/recruiter modes, dynamic project archives, and a zero-dependency client-side Q&A assistant.',
    purpose: 'To give recruiters and engineering teams rapid access to verified credentials, source repositories, and background details.',
    targetUsers: 'Technical recruiters, hiring leads, and student developer community peers.',
    problem: 'Static PDF resumes rarely organize project architecture, community leadership, and verifiable certificates in one navigable index.',
    solution: 'Built a single-page React archive pairing a fast Recruiter summary route with a conversational local index and /api/contact Gmail delivery.',
    technologies: ['React 18', 'Tailwind CSS', 'Vite', 'JavaScript (ES6+)', 'Node.js /api/contact'],
    liveUrl: '#/',
    githubUrl: 'https://github.com/mohitmundke',
    hasLiveDemo: true,
    visualIcon: 'code',
    visualHighlight: 'Obsidian portal · Recruiter summary · Local Q&A index',
    highlights: [
      'One-click Recruiter view for fast candidate verification',
      'Direct email delivery pipeline to mohitmundke20@gmail.com',
      'Client-side Q&A widget indexing certifications, projects, and AWS leadership',
      'Optimized static Vite bundle with WebP imagery'
    ]
  },
  {
    id: 'mohitmundke-profile',
    repo: 'mohitmundke/mohitmundke',
    year: 'Jan 2027',
    track: 'archive',
    name: 'mohitmundke — GitHub Profile & Engineering Hub',
    category: 'Developer profile & documentation',
    badge1: 'GitHub profile README',
    badge2: 'Identity & metrics',
    featured: false,
    tagline: 'Central GitHub profile repository showcasing engineering bio, active tech stack, featured repositories, GSA leadership, and analytics.',
    description: 'Special profile repository (mohitmundke/mohitmundke) structuring developer overview, technology matrix, featured project summaries, Google Gemini Student Ambassador involvement, and contribution metrics.',
    purpose: 'To give visiting collaborators and recruiters a structured engineering summary immediately upon opening github.com/mohitmundke.',
    targetUsers: 'Open-source peers, hackathon teammates, and engineering recruiters.',
    problem: 'Standard GitHub profiles display raw chronological repository feeds without summarizing active technical domains or campus leadership.',
    solution: 'Designed a structured Markdown profile README with technology focus tables, YAML availability declarations, and live GitHub stats graphs.',
    technologies: ['Markdown', 'YAML Manifest', 'GitHub Profile README', 'SVG Analytics Cards'],
    liveUrl: 'https://github.com/mohitmundke',
    githubUrl: 'https://github.com/mohitmundke/mohitmundke',
    hasLiveDemo: true,
    visualIcon: 'book',
    visualHighlight: 'github.com/mohitmundke overview · Pushed Jan 2027',
    highlights: [
      'Centralizes links to LinkedIn, email, featured platforms, and campus AI leadership',
      'Organizes skills across Full Stack Engineering, Data Science/Python, and AI integrations',
      'Publishes YAML learning roadmap and internship availability directly on GitHub'
    ]
  },
  {
    id: 'promptwar',
    repo: 'mohitmundke/PromptWar',
    year: 'Oct 2026',
    track: 'archive',
    name: 'PromptWar — Challenge Documentation Repository',
    category: 'Hackathon documentation · Archive',
    badge1: 'PromptWar README archive',
    badge2: 'Oct 2026 sprint',
    featured: false,
    tagline: 'Starter competition documentation repository paired with the PromptWar CityPulse hackathon build.',
    description: 'Public repository initialized during the October 2026 PromptWar sprint containing challenge documentation while the complete CityPulse web application was committed to mohitmundke/poromptwarr.',
    purpose: 'To document every public repository on github.com/mohitmundke transparently and point visitors directly to the full application source.',
    targetUsers: 'Event reviewers and recruiters inspecting GitHub repository history.',
    problem: 'Leaving an early sprint repository undocumented creates ambiguity alongside similarly named challenge repos.',
    solution: 'Cataloged with its exact repository metadata and linked cleanly to the completed Express + Vite + Gemini CityPulse repository (poromptwarr).',
    technologies: ['Markdown', 'Git', 'GitHub Repository'],
    liveUrl: 'https://github.com/mohitmundke/PromptWar',
    githubUrl: 'https://github.com/mohitmundke/PromptWar',
    hasLiveDemo: false,
    visualIcon: 'file',
    visualHighlight: 'Oct 2026 sprint repo · Companion to poromptwarr',
    highlights: [
      'Created during the October 9, 2026 PromptWar hackathon build window',
      'Links alongside mohitmundke/poromptwarr containing the full CityPulse MVP'
    ]
  },
  {
    id: 'prompt-war',
    repo: 'mohitmundke/prompt-war',
    year: 'Oct 2026',
    track: 'archive',
    name: 'prompt-war — Companion Scaffold Repository',
    category: 'Hackathon initialization · Archive',
    badge1: 'Empty Git scaffold',
    badge2: 'Oct 2026 sprint',
    featured: false,
    tagline: 'Empty public GitHub repository initialized during the October 2026 PromptWar setup prior to commits landing in poromptwarr.',
    description: 'Companion repository placeholder initialized on October 9, 2026 alongside PromptWar; active CityPulse engineering work and documentation live in mohitmundke/poromptwarr.',
    purpose: 'To keep the portfolio index strictly exhaustive across all public repositories visible on github.com/mohitmundke.',
    targetUsers: 'Recruiters and repository auditors reviewing complete account activity.',
    problem: 'Selective project lists omit companion or placeholder repos present on public GitHub accounts.',
    solution: 'Listed accurately as an initialized sprint scaffold with zero invented code or metrics, cross-referencing the active poromptwarr build.',
    technologies: ['Git', 'GitHub'],
    liveUrl: 'https://github.com/mohitmundke/prompt-war',
    githubUrl: 'https://github.com/mohitmundke/prompt-war',
    hasLiveDemo: false,
    visualIcon: 'folder',
    visualHighlight: 'Empty sprint placeholder · Full MVP in poromptwarr',
    highlights: [
      'Accounted for verbatim among all 9 public repositories under github.com/mohitmundke',
      'Full CityPulse application code resides in mohitmundke/poromptwarr'
    ]
  }
];

/* ─── 4 DETAILED EDUCATION MILESTONES WITH RICH METADATA ─── */
const educationMilestones = [
  {
    id: 'milestone-1',
    num: '01',
    label: 'Primary education',
    institution: 'Balkavi Thombare Primary School',
    period: '1st – 7th Standard',
    program: 'Foundational primary education',
    position: 'left',
    icon: 'book',
    accentColor: 'neutral',
    description: "Early schooling where foundational problem-solving, classroom discipline, and steady curiosity for mathematics and science took shape.",
    tags: ['Foundational learning', 'Mathematics & logic', 'Academic roots']
  },
  {
    id: 'milestone-2',
    num: '02',
    label: 'Secondary education',
    institution: 'Sarajai Kude Madhyamik Vidyalay, Dharangaon',
    period: '8th – 10th Standard',
    program: 'Secondary School Certificate (SSC)',
    highlight: 'SSC — 87.00%',
    position: 'right',
    icon: 'building',
    accentColor: 'teal',
    description: "Period of focused analytical preparation and academic rigor, graduating with 87.00% distinction while participating in science exhibitions.",
    tags: ['Distinction (87.00%)', 'Analytical foundation', 'Science & geometry']
  },
  {
    id: 'milestone-3',
    num: '03',
    label: 'Higher secondary education',
    institution: "P. R. High School Society's Arts, Commerce and Science College, Dharangaon",
    period: '11th – 12th Standard',
    program: 'Higher Secondary Certificate (HSC) · Science Stream',
    highlight: 'HSC — 77.50%',
    position: 'left',
    icon: 'layers',
    accentColor: 'teal',
    description: "Focused study of core sciences, calculus, physics, and introductory computing, setting up a clear path into Computer Science Engineering.",
    tags: ['HSC Science (77.50%)', 'Mathematics & physics', 'Computer fundamentals']
  },
  {
    id: 'milestone-4',
    num: '04',
    label: 'Current degree',
    institution: 'Dr. D. Y. Patil College of Engineering and Innovation, Pune',
    period: '2025 – 2029 (Undergraduate)',
    program: 'B.Tech — Artificial Intelligence & Data Science',
    isCurrent: true,
    highlight: 'Current program',
    position: 'right',
    icon: 'graduation',
    accentColor: 'amber',
    description: "Pursuing undergraduate engineering specializing in AI and Data Science. Focusing on algorithms, machine learning foundations, full-stack software development, and campus technical leadership with AWS SBG and Google Student Ambassadors.",
    tags: ['AI & Data Science', 'Machine learning', 'Full-stack software', 'AWS SBG Leader', 'Google Ambassador']
  }
];

const achievementsData = [
  {
    id: 'aws-sbg-leader',
    title: 'Student Builder Group Leader (AY 2026–27)',
    issuer: 'AWS Student Builder Group · DYPCOEI Pune',
    type: 'Community leadership milestone',
    category: 'aws',
    isAws: true,
    icon: 'aws',
    year: 'AY 2026–27',
    color: 'amber',
    badgeText: 'AWS Chapter Leader',
    desc: 'Appointed as Student Builder Group Leader at Dr. D. Y. Patil College of Engineering & Innovation, Pune under Department of AI & Data Science. Directing campus cloud adoption, technical initiatives, and 5-division core team operations.',
    highlights: ['Chapter inception', '5-division governance', 'DYPCOEI Pune'],
    ctaLink: '/aws-journey',
    ctaText: 'Explore AWS Hub'
  },
  {
    id: 'aws-ml-ai',
    title: 'Fundamentals of Machine Learning and Artificial Intelligence',
    issuer: 'AWS Training & Certification',
    type: 'Technical credential',
    category: 'aws',
    isAws: true,
    icon: 'aws',
    year: 'April 2026',
    color: 'amber',
    badgeText: 'Verified credential',
    desc: 'Course completion credential validating core concepts across machine learning pipelines, model evaluation, AI architectures, data preprocessing, and Amazon Web Services cloud AI primitives.',
    highlights: ['Machine learning pipelines', 'Cloud AI services', 'Deep learning basics'],
    hasCertificate: true,
    certificateImage: '/images/aws-ml-ai-certificate.webp',
    ctaLink: '/aws-journey',
    ctaText: 'View in AWS Hub'
  },
  {
    id: 'aws-skill-builder',
    title: 'AWS Skill Builder Learning Pathways & Cloud Foundations',
    issuer: 'AWS Skill Builder · Amazon Web Services',
    type: 'Digital learning credential',
    category: 'aws',
    isAws: true,
    icon: 'aws',
    year: 'Ongoing',
    color: 'amber',
    badgeText: 'Skill Builder track',
    desc: 'Continuous completion of AWS Skill Builder cloud modules covering AWS Global Infrastructure (Regions, Availability Zones, Edge Locations), Amazon EC2, Amazon S3, and AWS IAM permissions.',
    highlights: ['Global infrastructure', 'EC2 & S3 primitives', 'IAM & security'],
    ctaLink: '/aws-journey',
    ctaText: 'Explore cloud path'
  },
  {
    id: 'aws-chapter-charter',
    title: 'Established AWS SBG Chapter Charter & 5-Division Core Team',
    issuer: 'AWS Student Builder Group · DYPCOEI',
    type: 'Institutional leadership milestone',
    category: 'aws',
    isAws: true,
    icon: 'aws',
    year: 'AY 2026–27',
    color: 'amber',
    badgeText: 'Chapter charter',
    desc: 'Structured the chapter blueprint at DYPCOEI Pune and formed 5 core operational divisions (Technical, Events, Marketing, Multimedia, Documentation) across student leaders.',
    highlights: ['Core student team', '5 specialized divisions', 'Structured roadmaps'],
    ctaLink: '/aws-journey',
    ctaText: 'View 5-division team'
  },
  {
    id: 'aws-hands-on-curriculum',
    title: 'AWS Cloud & AI Hands-On Workshop Curriculum',
    issuer: 'AWS Student Builder Group · Technical Wing',
    type: 'Technical initiative milestone',
    category: 'aws',
    isAws: true,
    icon: 'aws',
    year: 'Active roadmap',
    color: 'amber',
    badgeText: 'Workshop curriculum',
    desc: 'Authored practical lab guides connecting AWS cloud infrastructure with Python tooling and Gemini AI concepts for undergraduate engineering peers on campus.',
    highlights: ['Terminal-first labs', 'Cloud + GenAI', 'Peer roadmaps'],
    ctaLink: '/aws-journey',
    ctaText: 'View workshops'
  },
  {
    id: 'gsa-silver-badge',
    title: 'Google Student Ambassador (Silver Badge — The Navigator)',
    issuer: 'Google',
    type: 'Leadership milestone',
    category: 'google',
    isGoogle: true,
    icon: 'award',
    year: '2026',
    color: 'teal',
    badgeText: 'Official GSA Silver Badge',
    desc: 'Awarded the official GSA Silver Badge — "The Navigator" (GID: 5314) for leading campus AI sessions, developer outreach, and student peer workshops.',
    highlights: ['GID: 5314', 'The Navigator', 'AI campus community'],
    ctaLink: '/gallery',
    ctaText: 'View in gallery'
  },
  {
    id: 'google-cybersecurity',
    title: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google',
    type: 'Professional certification',
    category: 'certification',
    isGoogle: true,
    icon: 'shield',
    year: 'Verified',
    color: 'teal',
    badgeText: 'Google certified',
    desc: 'Structured training across cybersecurity fundamentals, threat detection, network security, Linux command line tools, SQL, and security operations.',
    highlights: ['Threat detection', 'Network security', 'Linux & SQL']
  },
  {
    id: 'google-data-analytics',
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google',
    type: 'Professional certification',
    category: 'certification',
    isGoogle: true,
    icon: 'layers',
    year: 'Verified',
    color: 'teal',
    badgeText: 'Google certified',
    desc: 'Credential covering data cleaning, exploratory analysis, SQL querying, visualization, R programming, and analytical reporting.',
    highlights: ['Data cleaning', 'SQL & R', 'Data visualization']
  },
  {
    id: 'team-gemini-600',
    title: 'Team Gemini Explorer — 600 Points Milestone',
    issuer: 'Google Student Ambassadors · Team Gemini',
    type: 'Leadership milestone',
    category: 'google',
    isGoogle: true,
    icon: 'target',
    year: 'September 2026',
    color: 'teal',
    badgeText: '600 points achieved',
    desc: 'Crossed 600 points over 5 months of active participation as a Google Student Ambassador (GID: 5314), unlocking Team Gemini Bronze Explorer rewards.',
    highlights: ['600 points unlocked', 'Team Gemini rewards', 'Campus evangelism'],
    ctaLink: '/gallery',
    ctaText: 'View milestone'
  },
  {
    id: 'gsa-contributor-reward',
    title: 'GSA Contributor Reward — First Earned Milestone',
    issuer: 'Google Student Ambassadors (India)',
    type: 'Contributor recognition',
    category: 'google',
    isGoogle: true,
    icon: 'award',
    year: '2026',
    color: 'teal',
    badgeText: 'Official GSA reward',
    desc: 'Awarded an official contributor gift card recognition for active leadership, event execution, and community participation as a Google Student Ambassador (GID: 5314).',
    highlights: ['First earned milestone', 'Contributor award', 'Event execution'],
    ctaLink: '/gallery',
    ctaText: 'View award'
  },
  {
    id: 'campus-tech-contributor',
    title: 'Campus Technical Contributor',
    issuer: 'DYPCOEI Pune',
    type: 'Community recognition',
    category: 'leadership',
    icon: 'users',
    year: 'Active',
    color: 'neutral',
    badgeText: 'Campus contributor',
    desc: 'Recognized for contributing to college developer initiatives, AI workshops, hackathon participation, and peer academic collaboration.',
    highlights: ['Developer initiatives', 'Hackathons', 'Peer mentoring']
  }
];

/* ─── DEDICATED AWS JOURNEY & COMMUNITY BUILDER DATASETS ─── */
const awsLeadershipInfo = {
  role: 'Student Builder Group Leader',
  community: 'AWS Student Builder Group, DYPCOEI',
  academicYear: '2026–2027',
  institution: 'Dr. D. Y. Patil College of Engineering & Innovation, Pune',
  department: 'Department of Artificial Intelligence & Data Science',
  tagline: 'Building, leading, and learning cloud engineering together.',
  mission: 'Moving student developers from classroom theory to hands-on cloud architecture, AI workflows, and collaborative engineering.',
  disclaimer: 'Student Community Leadership Role — an independent student-led technical chapter at DYPCOEI Pune, not corporate AWS employment.',
  pillars: [
    { icon: 'cloud', title: 'AWS & cloud education', desc: 'Breaking down cloud infrastructure, access control fundamentals, and distributed systems for undergraduates.' },
    { icon: 'terminal', title: 'Hands-on technical labs', desc: 'Prioritizing live console and terminal sessions over passive slide presentations.' },
    { icon: 'cpu', title: 'AI & cloud workflows', desc: 'Connecting generative AI interfaces, ML basics, and reliable cloud backend services.' },
    { icon: 'users', title: 'Collaborative student building', desc: 'Bringing interdisciplinary teams together to turn software concepts into working prototypes.' },
    { icon: 'calendar', title: 'Workshops & learning sprints', desc: 'Scheduling recurring workshops, architecture walkthroughs, and skill-builder sprints.' },
    { icon: 'heart', title: 'Peer mentorship culture', desc: 'Maintaining an open learning culture where older students help junior peers ship practical projects.' }
  ],
  responsibilities: [
    'Established the AWS Student Builder Group chapter charter at DYPCOEI under Department of AI & Data Science.',
    'Coordinating the 5-division core team (Events, Marketing, Technical, Multimedia, Documentation).',
    'Serving as primary student liaison with college faculty advisors and mentors.',
    'Designing workshop roadmaps, lab exercises, and student hackathon frameworks.',
    'Encouraging peer participation in hands-on cloud learning across departments.'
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
    subtitle: 'Virtualization, global regions & core concepts',
    period: 'Foundation phase',
    status: 'Completed',
    statusBadge: 'Completed',
    statusColor: 'teal',
    icon: 'globe',
    desc: 'Studied foundational cloud architecture: AWS Global Infrastructure (Regions, Availability Zones, Edge Locations), virtualization models, compute instances, scalable object storage, and security boundaries.',
    tags: ['Global Infrastructure', 'Regions & AZs', 'Cloud Primitives', 'Virtualization']
  },
  {
    phase: '02',
    id: 'skills',
    title: 'Developing Applied Cloud & Technical Skills',
    subtitle: 'Hands-on services & AWS ML/AI coursework',
    period: 'Skill building phase',
    status: 'Completed',
    statusBadge: 'Completed',
    statusColor: 'teal',
    icon: 'file',
    desc: 'Completed "Fundamentals of Machine Learning and Artificial Intelligence" from AWS Training & Certification alongside practical configuration of Amazon S3 buckets, EC2 instances, and IAM policies.',
    tags: ['AWS ML & AI', 'Amazon S3', 'Amazon EC2', 'AWS IAM', 'Python Boto3']
  },
  {
    phase: '03',
    id: 'ecosystem',
    title: 'Engaging with the AWS Student Ecosystem',
    subtitle: 'Faculty mentorship & AWS Academy guidance',
    period: 'Ecosystem immersion',
    status: 'Completed',
    statusBadge: 'Completed',
    statusColor: 'teal',
    icon: 'users',
    desc: 'Connected with AWS Academy educators and departmental mentors at DYPCOEI while completing structured cloud learning modules via AWS Skill Builder.',
    tags: ['AWS Academy', 'AWS Skill Builder', 'Faculty Mentorship', 'Student Community']
  },
  {
    phase: '04',
    id: 'responsibility',
    title: 'Assuming Community Responsibility',
    subtitle: 'Identifying campus needs & drafting the charter',
    period: 'Leadership inception',
    status: 'Completed',
    statusBadge: 'Completed',
    statusColor: 'teal',
    icon: 'target',
    desc: 'Observed that undergraduate coursework often stays theoretical without cloud deployment practice. Drafted a focused community charter for hands-on cloud sessions at DYPCOEI.',
    tags: ['Community Charter', 'Student Empowerment', 'Needs Assessment', 'Leadership Initiative']
  },
  {
    phase: '05',
    id: 'establishment',
    title: 'Establishing AWS Student Builder Group at DYPCOEI',
    subtitle: 'Campus technical chapter launch',
    period: 'AY 2026–2027 · Milestone',
    status: 'Completed',
    statusBadge: 'Established',
    statusColor: 'amber',
    icon: 'building',
    desc: 'Launched the AWS Student Builder Group at Dr. D. Y. Patil College of Engineering & Innovation, Pune under the Department of Artificial Intelligence & Data Science with faculty advisory support.',
    tags: ['DYPCOEI Pune', 'AI & DS Dept', 'Student Builder Group', 'AY 2026-27']
  },
  {
    phase: '06',
    id: 'team',
    title: 'Structuring & Leading the Core Team',
    subtitle: '5 operational divisions & shared calendar',
    period: 'Active operations',
    status: 'Ongoing',
    statusBadge: 'Active',
    statusColor: 'amber',
    icon: 'layers',
    desc: 'Organized 5 leadership roles (Events, Marketing, Technical, Multimedia, Documentation) with dedicated student heads and structured weekly agendas.',
    tags: ['Core Team Leadership', 'Operations', 'Cross-Disciplinary Team', 'Planning']
  },
  {
    phase: '07',
    id: 'initiatives',
    title: 'Workshops, Learning Sprints & Hackathons',
    subtitle: 'Hands-on cloud labs & peer projects',
    period: 'Execution roadmap',
    status: 'Ongoing & planned',
    statusBadge: 'Rolling',
    statusColor: 'teal',
    icon: 'code',
    desc: 'Running practical cloud workshops, Skill Builder completion sprints, architecture reviews, and collaborative student hackathons through AY 2026–27.',
    tags: ['Cloud Bootcamps', 'Hackathons', 'Architecture Labs', 'Certification Sprints']
  }
];

const awsCoreTeamMembers = [
  {
    role: 'Student Builder Group Leader',
    position: 'Student Builder Group Leader',
    name: 'Mohit Mundke',
    academicYear: '2nd Year · AI & Data Science',
    institution: 'DYPCOEI Pune',
    color: '#E8913C',
    icon: 'award',
    responsibilities: 'Community vision, overall strategy, technical workshop curriculum, faculty liaison, and student developer empowerment across DYPCOEI.',
    isLeader: true
  },
  {
    role: 'Director of Events',
    position: 'Director of Events',
    name: 'Dnyanada Dhavale',
    academicYear: '3rd Year · Computer Engineering',
    institution: 'DYPCOEI Pune',
    color: '#5FA6AE',
    icon: 'calendar',
    responsibilities: 'Planning, scheduling, logistics, and operational execution for technical workshops, cloud bootcamps, and student hackathons.',
    isLeader: false
  },
  {
    role: 'Director of Marketing',
    position: 'Director of Marketing',
    name: 'Akanksha Mirge',
    academicYear: '3rd Year · Computer Engineering',
    institution: 'DYPCOEI Pune',
    color: '#5FA6AE',
    icon: 'globe',
    responsibilities: 'Directing community outreach, social presence, cross-departmental engagement, event registrations, and awareness campaigns.',
    isLeader: false
  },
  {
    role: 'Technical Lead',
    position: 'Technical Lead',
    name: 'Mayuresh Thorve',
    academicYear: '3rd Year · Computer Engineering',
    institution: 'DYPCOEI Pune',
    color: '#E8913C',
    icon: 'terminal',
    responsibilities: 'Leading hands-on cloud architecture demonstrations, code walkthroughs, technical labs, and assisting students with debugging.',
    isLeader: false
  },
  {
    role: 'Multimedia Head',
    position: 'Multimedia Head',
    name: 'Ishwari Bhope',
    academicYear: '2nd Year · AI-ML',
    institution: 'DYPCOEI Pune',
    color: '#9EA5A8',
    icon: 'camera',
    responsibilities: 'Designing visual event collateral, presentation graphics, short-form reels, and post-event visual documentation.',
    isLeader: false
  },
  {
    role: 'Documentation Head',
    position: 'Documentation Head',
    name: 'Vaishnavee Sutar',
    academicYear: '2nd Year · AI-ML',
    institution: 'DYPCOEI Pune',
    color: '#9EA5A8',
    icon: 'file',
    responsibilities: 'Maintaining event registries, minutes of meetings, student resource archives, guides, and official session records.',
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
    { name: 'Amazon S3', level: 'Hands-on', tag: 'Storage', icon: 'layers', desc: 'Creating buckets, managing object lifecycles, configuring bucket policies, and hosting static assets.' },
    { name: 'Amazon EC2', level: 'Hands-on', tag: 'Compute', icon: 'terminal', desc: 'Launching virtual machine instances, configuring security groups, SSH key pairs, and instance sizing.' },
    { name: 'AWS IAM', level: 'Hands-on', tag: 'Security & access', icon: 'shield', desc: 'Configuring IAM users, user groups, custom permission policies, and enforcing least privilege.' },
    { name: 'AWS Lambda', level: 'Learning', tag: 'Serverless', icon: 'cpu', desc: 'Exploring event-driven serverless functions for asynchronous compute and lightweight backend tasks.' },
    { name: 'Amazon CloudWatch', level: 'Learning', tag: 'Monitoring', icon: 'target', desc: 'Inspecting metrics, viewing application log streams, and tracking basic health alerts.' },
    { name: 'Amazon VPC', level: 'Foundational', tag: 'Networking', icon: 'globe', desc: 'Conceptual grasp of virtual private clouds, public/private subnets, internet gateways, and CIDR blocks.' }
  ],
  developmentAi: [
    { name: 'Python', level: 'Advanced', tag: 'Language', icon: 'code', desc: 'Primary programming language for data structures, machine learning pipelines, automation scripts, and AWS Boto3 SDK.' },
    { name: 'C / C++', level: 'Intermediate', tag: 'Systems', icon: 'terminal', desc: 'Foundation in algorithmic thinking, memory management, and data structures (Grade A Certified).' },
    { name: 'JavaScript & React', level: 'Proficient', tag: 'Frontend', icon: 'layers', desc: 'Developing responsive component architectures with React 18, state hooks, and client-side routing.' },
    { name: 'HTML5, CSS3 & Tailwind', level: 'Advanced', tag: 'UI & layout', icon: 'globe', desc: 'Crafting structured, dark-surface interfaces with predictable spacing, clean contrast, and accessible keyboard states.' },
    { name: 'Machine Learning & AI', level: 'Specialization', tag: 'Core discipline', icon: 'cpu', desc: 'B.Tech academic specialization at DYPCOEI covering supervised/unsupervised models, neural networks, and model evaluation.' },
    { name: 'Generative AI & Gemini', level: 'Advanced', tag: 'Intelligence', icon: 'cpu', desc: 'Google Gemini AI Ambassador expertise: prompt design, multimodal models, and integrating AI into practical software.' }
  ]
};

const awsCredentialsData = [
  {
    id: 'aws-ml-ai',
    title: 'Fundamentals of Machine Learning and Artificial Intelligence',
    issuer: 'AWS Training & Certification',
    issuedBy: 'Amazon Web Services (AWS)',
    date: 'Verified credential',
    type: 'Technical credential',
    status: 'Verified & completed',
    badge: 'AWS verified learning',
    badgeColor: 'amber',
    icon: 'file',
    image: '/images/aws-ml-ai-certificate.webp',
    downloadName: 'Mohit-Mundke-AWS-ML-AI-Certificate.jpg',
    desc: 'Course completion certificate validating fundamental concepts in machine learning pipelines, supervised and unsupervised algorithms, AI principles, and AWS cloud AI services.',
    verified: true
  },
  {
    id: 'sbg-leader-appointment',
    title: 'Student Builder Group Leader Appointment',
    issuer: 'AWS Student Builder Group · DYPCOEI Pune',
    issuedBy: 'Dr. D. Y. Patil College of Engineering & Innovation, Pune',
    date: 'AY 2026–2027',
    type: 'Campus leadership appointment',
    status: 'Active appointment',
    badge: 'Leadership milestone',
    badgeColor: 'amber',
    icon: 'cloud',
    image: null,
    desc: 'Appointed as Student Builder Group Leader for Academic Year 2026–2027, directing campus cloud initiatives, workshop coordination, and core team operations at DYPCOEI Pune.',
    verified: true
  },
  {
    id: 'skill-builder-badges',
    title: 'AWS Skill Builder Learning Pathways',
    issuer: 'AWS Skill Builder',
    issuedBy: 'Amazon Web Services (AWS)',
    date: 'Ongoing exploration',
    type: 'Digital learning track',
    status: 'Continuous learning',
    badge: 'Skill Builder track',
    badgeColor: 'teal',
    icon: 'graduation',
    image: null,
    desc: 'Ongoing coursework via AWS Skill Builder covering foundational cloud architecture, security essentials, and developer primitives.',
    verified: true
  }
];

const awsImpactHighlights = [
  {
    icon: 'globe',
    title: 'Demystifying cloud infrastructure',
    desc: 'Translating AWS concepts into straightforward practical guides and open discussions for 1st and 2nd-year engineering peers.'
  },
  {
    icon: 'terminal',
    title: 'Hands-on builder culture',
    desc: 'Replacing passive slide presentations with live deployments so students practice launching S3 buckets and compute workloads directly.'
  },
  {
    icon: 'users',
    title: 'Developing the 5-division team',
    desc: 'Supporting student leads in events, marketing, technical instruction, media design, and documentation as they run real chapter operations.'
  },
  {
    icon: 'layers',
    title: 'Cross-department student network',
    desc: 'Connecting students across AI & Data Science and Computer Engineering to collaborate on hackathon builds and peer mentoring.'
  }
];

/* ─── GALLERY DATA SOURCES (COMPETITIONS, CERTIFICATES, EVENTS & MEMORIES) ─── */
const galleryCategories = [
  { id: 'all', label: 'All moments', icon: 'layers' },
  { id: 'ambassador', label: 'Google Ambassador', icon: 'award' },
  { id: 'certificate', label: 'Certifications', icon: 'file' },
  { id: 'career', label: 'Career & memberships', icon: 'briefcase' },
  { id: 'competition', label: 'Competitions', icon: 'target' },
  { id: 'community', label: 'Workshops & community', icon: 'users' },
];

const galleryData = [
  {
    id: 'gsa-silver-badge-navigator',
    title: 'Google Student Ambassador — Silver Badge "The Navigator"',
    category: 'ambassador',
    categoryBadge: 'Official Google badge',
    specialBadge: 'Silver Badge Milestone',
    secondaryBadge: 'The Navigator',
    cornerBadge: 'Silver Badge · GID: 5314',
    gidBadge: 'GID: 5314',
    date: '2026 Milestone',
    dateFormatted: '2026 · Official Google recognition',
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
    isFeatured: true,
    shortDescription: 'Earned the official Silver Badge — "The Navigator" as a Google Student Ambassador (GID: 5314), recognizing peer guidance, Google Gemini AI workshops, and campus initiatives.',
    highlightsList: [
      'Official Google Student Ambassador milestone',
      'Silver Badge — The Navigator',
      'Issued to: Mohit Mundke',
      'GID: 5314 · Team Gemini',
      'AI & Machine Learning campus sessions',
      'Community guidance & mentorship',
      'Google Gemini AI developer workshops'
    ],
    caption: `Achieved the official Silver Badge — "The Navigator" in the Google Student Ambassador Program 2026.

This milestone reflects months of guiding peers in modern AI tools, Google Gemini, and developer workflows across campus.`,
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
    categoryBadge: 'Leadership & rewards',
    specialBadge: 'First earned milestone',
    secondaryBadge: 'Contributor reward',
    cornerBadge: 'Amazon Pay Reward · GID: 5314',
    gidBadge: 'GID: 5314',
    date: '2026 Milestone',
    dateFormatted: '2026 · Official contributor recognition',
    organization: 'Google Student Ambassadors India · Pine Labs',
    role: 'Google Student Ambassador (GID: 5314)',
    program: 'Google Student Ambassador Program 2026',
    institution: 'Dr. D. Y. Patil College of Engineering & Innovation (DYPCEI)',
    association: 'Team Gemini & Google Student Community',
    issuedTo: 'Mohit Yogeshkumar Mundke',
    actionButtonText: 'View reward details',
    image: '/images/gsa-amazon-gift-card-reward.webp',
    imageAlt: 'Google Student Ambassador Contributor Reward Amazon Gift Card — Mohit Yogeshkumar Mundke (GID: 5314)',
    downloadName: 'Mohit-Mundke-GSA-Amazon-Gift-Card-Reward.jpg',
    isFeatured: true,
    shortDescription: 'Received an Amazon Pay contributor reward for community leadership, technical sessions, and active participation as a Google Student Ambassador (GID: 5314).',
    highlightsList: [
      'Official GSA Contributor Reward',
      'First independent earned milestone',
      'Google Student Ambassador Program 2026',
      'Community contributions & event participation',
      'Issued to: Mohit Yogeshkumar Mundke',
      'Order: ARRS0000011847 via Pine Labs',
      'Team Gemini — GID: 5314'
    ],
    caption: `Received a ₹500 Amazon Gift Card as an official contributor reward for active participation in the Google Student Ambassador Program 2026 (GID: 5314).

It represents my first independent earned recognition stemming from consistent student community work, campus workshops with Google Gemini, and collaborative developer events.`,
    tags: [
      '#GoogleStudentAmbassador',
      '#TeamGemini',
      '#GoogleGemini',
      '#FirstIncome',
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
    categoryBadge: 'Leadership & ambassadorship',
    specialBadge: '600 points milestone',
    secondaryBadge: 'Explorer rewards',
    cornerBadge: 'Bronze Explorer · 600 pts',
    gidBadge: 'GID: 5314',
    date: 'September 2026',
    dateFormatted: 'September 2026 · 5-month ambassador milestone',
    organization: 'Google Student Ambassadors India · Team Gemini',
    role: 'Google Student Ambassador · Team Gemini Explorer',
    program: 'Google Student Ambassador Program 2026',
    institution: 'Dr. D. Y. Patil College of Engineering & Innovation (DYPCEI)',
    association: 'Team Gemini & Google Student Community',
    actionButtonText: 'View milestone',
    image: '/images/team-gemini-explorer-rewards-600-points.webp',
    imageAlt: 'Team Gemini Explorer 600 Points Milestone Rewards — Notebook, Pen & Bronze Box — Mohit Mundke (GID: 5314)',
    downloadName: 'Mohit-Mundke-Team-Gemini-Explorer-Rewards-600-Points.jpg',
    isFeatured: true,
    shortDescription: '600 points reached after 5 months of ambassadorship — Team Gemini Bronze Explorer kit recognizing hands-on AI experimentation and community impact.',
    highlightsList: [
      '600 points milestone achieved',
      '5 months as Google Student Ambassador',
      'Team Gemini Explorer rewards unlocked',
      'Official ambassador hardcover notebook',
      'Engraved 2026 ambassador pen',
      'Team Gemini — GID: 5314'
    ],
    caption: `Reached 600 points across 5 months as a Google Student Ambassador (GID: 5314), unlocking the Team Gemini Bronze Explorer kit.

Key areas throughout those months:
- Structuring project roadmaps with Gemini
- Exploring applied AI technologies with campus peers
- Refining development workflows and organizing campus activities`,
    tags: [
      '#GoogleStudentAmbassador',
      '#TeamGemini',
      '#GoogleGemini',
      '#GeminiAI',
      '#600Points',
      '#ExplorerRewards',
      '#BronzeExplorer',
      '#GSA2026',
      '#CampusLeadership'
    ]
  },
  {
    id: 'gsa-august-2026-highlights',
    title: 'August 2026 Monthly Highlights — Google Student Ambassador',
    category: 'ambassador',
    categoryBadge: 'Leadership & monthly highlights',
    specialBadge: 'Monthly impact',
    secondaryBadge: 'Fund My Crazy',
    cornerBadge: 'Fund My Crazy · GID: 5314',
    gidBadge: 'GID: 5314',
    date: 'August 2026',
    dateFormatted: 'August 2026 · Monthly highlights',
    organization: 'Google Student Ambassadors · Team Gemini',
    role: 'Google Student Ambassador',
    program: 'Google Student Ambassador Program 2026',
    monthBadge: 'August 2026',
    association: 'Team Gemini & Google Student Community',
    actionButtonText: 'View full highlights',
    image: '/images/gsa-august-2026-highlights.webp',
    imageAlt: 'Google Student Ambassador August 2026 Monthly Highlights — Fund My Crazy — Mohit Mundke (GID: 5314)',
    downloadName: 'Mohit-Mundke-GSA-August-2026-Highlights.jpg',
    isFeatured: true,
    shortDescription: 'August leadership highlights documenting the organization of Fund My Crazy, live student demos, and campus collaboration.',
    highlightsList: [
      'Organized and hosted Fund My Crazy',
      'Collaborated with students, creators, and builders',
      'Turned early ideas into live demos',
      'Event planning, communication, and execution',
      'Team Gemini — GID: 5314'
    ],
    caption: `August summary as a Google Gemini Student Ambassador (GID: 5314):

From organizing Fund My Crazy to coordinating student creators and builders, turning an event concept into live student demos required structured planning, clear communication, and adaptability.

Key takeaway: leadership is bringing peers together and giving strong ideas a real environment to ship.`,
    tags: [
      '#GoogleGeminiStudentAmbassador',
      '#GoogleStudentAmbassador',
      '#GSA2026',
      '#TeamGemini',
      '#MonthlyHighlights',
      '#CampusLeadership',
      '#FundMyCrazy',
      '#GoogleGemini'
    ]
  },
  {
    id: 'thiranex-internship-offer',
    title: 'Internship in Full Stack Development',
    category: 'career',
    categoryBadge: 'Career & professional experience',
    specialBadge: 'Career milestone',
    secondaryBadge: 'Remote internship',
    cornerBadge: 'Full Stack Development',
    gidBadge: 'THX-AUG1126-479',
    date: '11 Aug 2026 — 10 Sept 2026',
    dateFormatted: '11 August 2026 — 10 September 2026',
    organization: 'Thiranex',
    role: 'Intern — Full Stack Development',
    program: 'Full Stack Development Internship',
    association: 'Thiranex Engineering Team · Remote / Project-Based',
    actionButtonText: 'View offer letter',
    image: '/images/thiranex-internship-offer-letter.webp',
    imageAlt: 'Thiranex Offer Letter for Internship in Full Stack Development — Mohit Yogeshkumar Mundke (THX-AUG1126-479)',
    downloadName: 'Mohit-Mundke-Thiranex-Internship-Offer-Letter.jpg',
    isFeatured: true,
    shortDescription: 'Selected for the Internship in Full Stack Development at Thiranex — building industry-oriented web features, component architectures, and practical API integrations.',
    highlightsList: [
      'Role: Intern — Full Stack Development',
      'Organization: Thiranex',
      'Work mode: Remote / project-based',
      'Commencement: 11 August 2026',
      'Completion: 10 September 2026',
      'Hands-on full-stack software deliverables'
    ],
    caption: `Selected for the Full Stack Development Internship at Thiranex.

Role: Intern — Full Stack Development
Organization: Thiranex
Duration: 11 August 2026 — 10 September 2026
Mode: Remote / project-based

Focused on translating coursework into practical web components and structured codebases under engineering mentorship.`,
    tags: [
      '#Internship',
      '#FullStackDevelopment',
      '#Thiranex',
      '#WebDevelopment',
      '#SoftwareDevelopment',
      '#RemoteInternship'
    ]
  },
  {
    id: 'gsa-july-2026-highlights',
    title: 'Google Student Ambassador Highlights — July 2026',
    category: 'ambassador',
    categoryBadge: 'Leadership & ambassadorship',
    specialBadge: 'Bronze badge milestone',
    secondaryBadge: 'July highlights',
    cornerBadge: 'Bronze Badge · GID: 5314',
    gidBadge: 'GID: 5314',
    date: 'July 2026',
    dateFormatted: 'July 2026 · Monthly highlights',
    organization: 'Google Student Ambassadors India · Team Gemini',
    role: 'Google Student Ambassador · Bronze Badge',
    program: 'Google Student Ambassador Program 2026',
    institution: 'Dr. D. Y. Patil College of Engineering & Innovation (DYPCEI)',
    association: 'Team Gemini & Google Student Community',
    actionButtonText: 'View July highlights',
    image: '/images/gsa-july-2026-highlights.webp',
    imageAlt: 'Google Student Ambassador July Monthly Highlights — Bronze Badge — Mohit Yogeshkumar Mundke (GID: 5314)',
    downloadName: 'Mohit-Mundke-GSA-July-2026-Highlights.jpg',
    isFeatured: true,
    shortDescription: 'July progress summary covering product trials, content creation, analytics review, and earning the Bronze Badge.',
    highlightsList: [
      'Google Student Ambassador — July 2026',
      'Bronze Badge earned',
      'Product trials & testing',
      'Technical video walkthroughs',
      'Monthly progress analytics',
      'Team Gemini — GID: 5314'
    ],
    caption: `July highlights representing Team Gemini (GID: 5314): completed product trials, technical walkthroughs, and analytics tracking while earning the Bronze Badge milestone.`,
    tags: [
      '#GoogleStudentAmbassador',
      '#TeamGemini',
      '#GoogleGemini',
      '#BronzeBadge',
      '#GSA2026',
      '#JulyHighlights'
    ]
  },
  {
    id: 'brain-foundation-member',
    title: 'Bharat Research in AI and NextGen Foundation Membership 2026',
    category: 'career',
    categoryBadge: 'Membership & community',
    specialBadge: 'Community recognition',
    secondaryBadge: 'Member 2026',
    cornerBadge: 'Certificate of membership',
    gidBadge: 'BRAIN-DRY261-S024',
    date: '02 July 2026',
    dateFormatted: '02 July 2026 · Valid until 31 Dec 2026',
    organization: 'Bharat Research in AI and NextGen Foundation (BRAIN)',
    role: 'Official Member',
    membership: 'BRAIN Academic Institution Membership',
    institution: 'Dr. D. Y. Patil College of Engineering & Innovation (DYPCEI)',
    association: 'AI & NextGen Research Community',
    actionButtonText: 'View certificate',
    image: '/images/brain-certificate-membership.webp',
    imageAlt: 'Bharat Research in AI and NextGen Foundation Certificate of Membership — Mohit Yogeshkumar Mundke',
    downloadName: 'Mohit-Mundke-BRAIN-Membership-2026.jpg',
    isFeatured: true,
    shortDescription: 'Academic Institution Membership with Bharat Research in AI and NextGen Foundation (BRAIN) supporting AI research collaboration and student technology initiatives.',
    highlightsList: [
      'Official BRAIN Member',
      'Bharat Research in AI and NextGen Foundation',
      'AI, Innovation & Technology Community',
      'Membership ID: BRAIN-DRY261-S024',
      'Issued: 02 July 2026 · Valid until: 31 Dec 2026',
      'Dr. D. Y. Patil College of Engineering & Innovation'
    ],
    caption: `Official member of the Bharat Research in AI and NextGen Foundation (BRAIN · ID: BRAIN-DRY261-S024), collaborating with student peers on applied AI research discussions and initiatives.`,
    tags: [
      '#ArtificialIntelligence',
      '#AI',
      '#MachineLearning',
      '#BRAIN',
      '#AIResearch'
    ]
  },
  {
    id: 'gsa-june-2026-insights',
    title: 'Google Student Ambassador Highlights — June 2026',
    category: 'ambassador',
    categoryBadge: 'Leadership & ambassadorship',
    specialBadge: 'Featured journey',
    secondaryBadge: 'Monthly highlights',
    cornerBadge: '5 highlights & photos',
    gidBadge: 'GID: 5314',
    date: 'June 2026',
    dateFormatted: 'June 2026 · Monthly milestone',
    organization: 'Google Student Ambassadors India · Team Gemini',
    role: 'Student Ambassador',
    program: 'Google Student Ambassador Program 2026',
    institution: 'Dr. D. Y. Patil College of Engineering & Innovation (DYPCEI)',
    association: 'Team Gemini & Google Student Community',
    actionButtonText: 'View journey',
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
    isFeatured: true,
    shortDescription: 'Documented record of my first month as a Google Student Ambassador — running Gemini demos, creating educational content, and collaborating with fellow ambassadors.',
    highlightsList: [
      'Google Student Ambassador — June 2026',
      'AI Demo Event — Gemini & Lyria Showcase',
      'Connections with fellow ambassadors',
      'Video content creation',
      'Welcome kit received',
      'Team Gemini — GID: 5314'
    ],
    caption: `First month summary as a Google Student Ambassador (GID: 5314): from Gemini & Lyria technical demos to onboarding milestones and connecting with student builders across India.`,
    tags: [
      '#GoogleStudentAmbassador',
      '#GSA2026',
      '#TeamGemini',
      '#GoogleGemini',
      '#GeminiAI',
      '#CampusLeadership'
    ]
  },
  {
    id: 'google-gemini-ambassador-2026',
    title: 'Google Gemini AI Student Ambassador Program 2026',
    category: 'ambassador',
    categoryBadge: 'Leadership & ambassadorship',
    specialBadge: 'Featured achievement',
    cornerBadge: 'Official GSA appointment',
    gidBadge: 'GID: 5314',
    date: 'May 2026 – Present',
    dateFormatted: 'May 2026 · Official appointment',
    organization: 'Google Student Ambassadors India · Google Gemini',
    role: 'Campus Ambassador — 2026',
    institution: 'Dr. D. Y. Patil College of Engineering & Innovation (DYPCEI)',
    association: 'Google Gemini & Student Developer Community',
    image: '/images/google-gemini-ambassador-2026.webp',
    imageAlt: 'Google Gemini AI Student Ambassador Program 2026 Announcement Poster — Mohit Mundke (GID: 5314)',
    downloadName: 'Mohit-Mundke-Google-Gemini-Ambassador-2026.jpg',
    isFeatured: true,
    highlights: [
      { label: 'Role', value: 'Campus Ambassador' },
      { label: 'Identity', value: 'GID: 5314' },
      { label: 'Focus', value: 'Google Gemini & AI Projects' }
    ],
    caption: `Joined the Google Gemini AI Student Ambassador Program 2026 as Campus Ambassador (GID: 5314) representing DYPCOEI Pune and building campus developer workshops around Gemini AI.`,
    tags: [
      '#GoogleStudentAmbassador',
      '#GSA2026',
      '#TeamGemini',
      '#GoogleGemini',
      '#GeminiAI',
      '#CampusAmbassador'
    ]
  },
  {
    id: 'imarticus-c-cpp-cert',
    title: 'C & C++ Programming',
    category: 'certificate',
    categoryBadge: 'Certification',
    cornerBadge: 'Certificate of proficiency',
    date: '08 May 2026',
    dateFormatted: '08 May 2026',
    organization: 'Imarticus Learning',
    association: 'NSDC & Skill India Certified',
    issuedTo: 'Mohit Mundke',
    image: '/images/imarticus-c-cpp-certificate.webp',
    imageAlt: 'C & C++ Programming Certificate of Proficiency — Imarticus Learning — Grade A — Mohit Mundke',
    downloadName: 'Mohit-Mundke-Imarticus-C-CPP-Certificate.jpg',
    isFeatured: false,
    scoreDetails: {
      consolidated: 'Grade: A',
      assignments: 'Certificate ID: 5RSQBQIZVOH',
      proctoredExam: 'NSDC & Skill India'
    },
    caption: `Completed the C & C++ Programming certification from Imarticus Learning with Grade A (NSDC & Skill India · Certificate ID: 5RSQBQIZVOH), covering pointers, memory model fundamentals, OOP, and core data structures.`,
    tags: [
      '#CProgramming',
      '#CPP',
      '#ImarticusLearning',
      '#DYPCEOI'
    ]
  },
  {
    id: 'aws-ml-ai-cert',
    isAws: true,
    title: 'Fundamentals of Machine Learning and Artificial Intelligence',
    category: 'certificate',
    categoryBadge: 'AWS Certification',
    cornerBadge: 'AWS verified credential',
    specialBadge: 'AWS credential',
    date: 'April 13, 2026',
    dateFormatted: 'April 13, 2026',
    organization: 'AWS Training & Certification',
    association: 'Amazon Web Services (AWS)',
    issuedTo: 'Mohit Mundke',
    image: '/images/aws-ml-ai-certificate.webp',
    imageAlt: 'Fundamentals of Machine Learning and Artificial Intelligence Completion Certificate — AWS Training & Certification — Mohit Mundke',
    downloadName: 'Mohit-Mundke-AWS-ML-AI-Certificate.jpg',
    isFeatured: false,
    caption: `Completed "Fundamentals of Machine Learning and Artificial Intelligence" from AWS Training & Certification, reinforcing supervised/unsupervised modeling fundamentals and cloud AI services.`,
    tags: [
      '#AWS',
      '#MachineLearning',
      '#ArtificialIntelligence',
      '#AI',
      '#ML'
    ]
  },
  {
    id: 'pixel-war-2k26',
    title: 'Pixel War 2k26 — UI/UX Design Battle',
    category: 'competition',
    categoryBadge: 'Competition',
    date: '7th March 2026',
    dateFormatted: 'March 7, 2026',
    organization: 'Department of Artificial Intelligence & Data Science, Dr. D. Y. Patil College of Engineering & Innovation',
    association: 'BRAIN Student Chapter',
    image: '/images/pixel-war-2k26.webp',
    imageAlt: 'Pixel War 2k26 UI/UX Design Battle Certificate of Participation — Mohit Mundke',
    downloadName: 'Mohit-Mundke-Pixel-War-2k26.jpg',
    isFeatured: true,
    caption: `Participated in the Pixel War 2k26 UI/UX Design Battle held on 7th March at DYPCOEI Pune, organized by the BRAIN Student Chapter. Reviewed design workflows across Figma, Framer, Stitch, and rapid prototyping tools.`,
    tags: [
      '#DYPCOEI',
      '#UIUX',
      '#Pune',
      '#Design',
      '#PIXEL_WAR'
    ]
  },
  {
    id: 'team-collaboration-session',
    title: 'Team Collaboration & Learning Session',
    category: 'community',
    categoryBadge: 'Community & collaboration',
    cornerBadge: 'Live Google Meet session',
    date: 'March 2026',
    dateFormatted: 'March 2026 · Online session',
    sessionType: 'Google Meet session',
    organization: 'DYPCOEI Student Tech Community',
    association: 'Student Peers & Project Collaborators',
    image: '/images/google-meet-team-collaboration.webp',
    imageAlt: 'Team Collaboration & Learning Session on Google Meet with Student Peers',
    downloadName: 'Mohit-Mundke-Team-Collaboration-Session.jpg',
    isFeatured: false,
    shortDescription: 'Collaborative online peer session focused on technical discussion, shared coursework insights, and project planning.',
    highlightsList: [
      'Team collaboration',
      'Online learning session',
      'Knowledge sharing',
      'Community interaction',
      'Peer learning'
    ],
    caption: `Collaborative Google Meet session with student teammates exchanging implementation approaches and organizing upcoming campus activities.`,
    tags: [
      '#Collaboration',
      '#Community',
      '#Teamwork',
      '#GoogleMeet',
      '#StudentCommunity'
    ]
  },
  {
    id: 'product-presentation-discussion',
    title: 'Product Presentation & Team Discussion',
    category: 'community',
    categoryBadge: 'Workshops & sessions',
    cornerBadge: 'Product presentation & demo',
    date: 'March 2026',
    dateFormatted: 'March 2026 · Interactive session',
    sessionType: 'Interactive learning session',
    organization: 'DYPCOEI Tech & Design Discussion',
    association: 'Design & Innovation Group',
    image: '/images/product-presentation-discussion.webp',
    imageAlt: 'Product Presentation & Team Discussion during Online Session',
    downloadName: 'Mohit-Mundke-Product-Presentation-Discussion.jpg',
    isFeatured: false,
    shortDescription: 'Interactive session reviewing product presentations, UI walkthroughs, and collaborative engineering feedback with student peers.',
    highlightsList: [
      'Product presentation',
      'Interactive discussion',
      'Team participation',
      'Collaborative learning',
      'Knowledge exchange'
    ],
    caption: `Walked through product structure and frontend implementation tradeoffs with student peers during a collaborative design discussion.`,
    tags: [
      '#Workshop',
      '#Presentation',
      '#TeamCollaboration',
      '#Discussion'
    ]
  },
  {
    id: 'nano-banana-tutorial-session',
    title: 'Nano Banana Tutorial Session',
    category: 'community',
    categoryBadge: 'Workshops & tutorials',
    cornerBadge: 'Hands-on tutorial & workshop',
    date: 'March 2026',
    dateFormatted: 'March 2026 · Practical workshop',
    sessionType: 'Tutorial & knowledge sharing session',
    organization: 'DYPCOEI AI & Tools Workshop',
    association: 'AI & Creative Tech Exploration',
    image: '/images/nano-banana-tutorial-session.webp',
    imageAlt: 'Nano Banana Tutorial Presentation Session during Online Workshop',
    downloadName: 'Mohit-Mundke-Nano-Banana-Tutorial-Session.jpg',
    isFeatured: false,
    shortDescription: 'Hands-on tutorial session demonstrating Nano Banana image workflow use cases and practical prompts for fellow student builders.',
    highlightsList: [
      'Nano Banana tutorial',
      'Live demonstration',
      'Practical learning',
      'Knowledge sharing',
      'Interactive session'
    ],
    caption: `Conducted a practical tutorial session walking peers through Nano Banana image generation workflows and reproducible prompt patterns.`,
    tags: [
      '#NanoBanana',
      '#Tutorial',
      '#Workshop',
      '#TechCommunity'
    ]
  },
  {
    id: 'nptel-python-data-science',
    title: 'Python for Data Science',
    category: 'certificate',
    categoryBadge: 'Certification',
    cornerBadge: 'NPTEL online certification',
    date: 'Jan–Feb 2026',
    dateFormatted: 'Jan–Feb 2026 · 4-week course',
    organization: 'NPTEL Online Certification · IIT Madras · SWAYAM',
    association: 'Ministry of Education (Govt. of India) & IIT Madras',
    issuedTo: 'Mohit Yogeshkumar Mundke',
    image: '/images/nptel-python-data-science.webp',
    imageAlt: 'Python for Data Science NPTEL Online Certification — IIT Madras — Mohit Yogeshkumar Mundke',
    downloadName: 'Mohit-Mundke-NPTEL-Python-Data-Science.jpg',
    isFeatured: false,
    scoreDetails: {
      consolidated: '52%',
      assignments: '21.67 / 25',
      proctoredExam: '30 / 75',
      duration: 'Jan–Feb 2026 (4-week course)'
    },
    caption: `Completed the NPTEL Online Certification in Python for Data Science offered by IIT Madras (52% consolidated score · Assignments 21.67/25 · Proctored Exam 30/75), covering Python data handling and core data science foundations.`,
    tags: [
      '#NPTEL',
      '#Python',
      '#DataScience',
      '#IITMadras',
      '#SkillDevelopment'
    ]
  }
];

/* ─── BRAND LOGO COMPONENT ─── */
function Monogram({ size = 30, className = "" }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`inline-flex items-center justify-center rounded-[6px] overflow-hidden border border-[#EDE7DC]/15 bg-[#000000] flex-shrink-0 ${className}`}
      style={{ width: size, height: size, minWidth: size, minHeight: size }}
    >
      {!failed ? (
        <img
          src={getImageSrc('/images/mohit-mundke-logo-cropped-112.png')}
          alt="Mohit Mundke MM monogram"
          width={size}
          height={size}
          decoding="async"
          className="w-full h-full object-contain"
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
        <span className="font-heading font-semibold text-[#EDE7DC]" style={{ fontSize: `${Math.round(size * 0.4)}px` }}>
          M.
        </span>
      )}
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
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0C0E] text-[#EDE7DC]">
      <Monogram size={56} className="mb-4" />
      <span className="font-heading font-medium text-base text-[#EDE7DC] mb-3">
        Mohit Mundke
      </span>
      <div className="w-48 h-1 bg-[#161A20] rounded-[4px] overflow-hidden mb-2">
        <div
          className="h-full bg-[#E8913C] transition-[width] duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="font-mono text-xs text-[#9EA5A8] tabular-nums">{progress}%</span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PAGE 1: HOME (CINEMATIC PORTAL ARCHITECTURE — MATCHING MONOLITH.)
   ═══════════════════════════════════════════════════════════════════ */
function DeckGraphicArtwork({ type, color }) {
  if (type === 'geometric-rings') {
    return (
      <svg className="w-full h-full" viewBox="0 0 400 400" fill="none" aria-hidden="true">
        <circle cx="200" cy="200" r="158" stroke={color} strokeWidth="1.5" strokeDasharray="4 8" opacity="0.55" />
        <circle cx="200" cy="200" r="108" stroke={color} strokeWidth="1.5" opacity="0.4" />
        <circle cx="200" cy="200" r="58" stroke={color} strokeWidth="2" opacity="0.75" />
        <line x1="40" y1="200" x2="360" y2="200" stroke={color} strokeWidth="1" opacity="0.45" />
      </svg>
    );
  }
  if (type === 'waveform-grid') {
    return (
      <svg className="w-full h-full" viewBox="0 0 400 400" fill="none" aria-hidden="true">
        <path d="M40 200 Q 100 120, 160 200 T 280 200 T 360 200" stroke={color} strokeWidth="2" opacity="0.65" />
        <path d="M40 220 Q 100 160, 160 220 T 280 220 T 360 220" stroke={color} strokeWidth="1" opacity="0.4" />
        <path d="M40 180 Q 100 80, 160 180 T 280 180 T 360 180" stroke={color} strokeWidth="1" opacity="0.3" />
        <circle cx="200" cy="200" r="136" stroke={color} strokeWidth="1" strokeDasharray="2 6" opacity="0.3" />
      </svg>
    );
  }
  if (type === 'architectural-lines') {
    return (
      <svg className="w-full h-full" viewBox="0 0 400 400" fill="none" aria-hidden="true">
        <rect x="64" y="64" width="272" height="272" stroke={color} strokeWidth="1" opacity="0.5" />
        <line x1="64" y1="64" x2="336" y2="336" stroke={color} strokeWidth="1.5" opacity="0.65" />
        <line x1="64" y1="336" x2="336" y2="64" stroke={color} strokeWidth="1" opacity="0.3" />
        <circle cx="200" cy="200" r="78" stroke={color} strokeWidth="1.5" opacity="0.55" />
      </svg>
    );
  }
  if (type === 'concentric-arcs') {
    return (
      <svg className="w-full h-full" viewBox="0 0 400 400" fill="none" aria-hidden="true">
        <path d="M80 320 A 160 160 0 0 1 320 320" stroke={color} strokeWidth="2" opacity="0.65" />
        <path d="M120 320 A 120 120 0 0 1 280 320" stroke={color} strokeWidth="1.5" opacity="0.5" />
        <path d="M160 320 A 80 80 0 0 1 240 320" stroke={color} strokeWidth="1" opacity="0.35" />
      </svg>
    );
  }
  return (
    <svg className="w-full h-full" viewBox="0 0 400 400" fill="none" aria-hidden="true">
      <line x1="88" y1="104" x2="88" y2="296" stroke={color} strokeWidth="2" opacity="0.65" />
      <line x1="128" y1="140" x2="128" y2="260" stroke={color} strokeWidth="3" opacity="0.55" />
      <line x1="168" y1="84" x2="168" y2="316" stroke={color} strokeWidth="1.5" opacity="0.45" />
      <line x1="208" y1="120" x2="208" y2="280" stroke={color} strokeWidth="4" opacity="0.75" />
      <line x1="248" y1="160" x2="248" y2="240" stroke={color} strokeWidth="2" opacity="0.45" />
      <line x1="288" y1="92" x2="288" y2="308" stroke={color} strokeWidth="1.5" opacity="0.55" />
      <line x1="324" y1="132" x2="324" y2="268" stroke={color} strokeWidth="2" opacity="0.65" />
    </svg>
  );
}

function HomePage({ navigateTo }) {
  const heroTrackRef = useRef(null);
  const panelLeftRef = useRef(null);
  const panelRightRef = useRef(null);
  const bgPhotoRef = useRef(null);
  const duotoneRef = useRef(null);
  const wordmarkWrapRef = useRef(null);
  const wordmarkTextRef = useRef(null);
  const wordmarkLeftRef = useRef(null);
  const wordmarkRightRef = useRef(null);
  const dotAmberRef = useRef(null);
  const dotTealRef = useRef(null);
  const statementRef = useRef(null);

  const catalogueTrackRef = useRef(null);
  const deckRef = useRef(null);
  const deckCardRefs = useRef([]);
  const deckProgressFillRef = useRef(null);
  const deckSyncRef = useRef(null);
  const activeIdxRef = useRef(0);
  const dragStateRef = useRef({ active: false, pointerId: null, startX: 0, startY: 0 });
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  const focusNextProj = projectsData.find((p) => p.id === 'focusnext');
  const savelqProj = projectsData.find((p) => p.id === 'savelq');
  const soilOsyncProj = projectsData.find((p) => p.id === 'soilosync');
  const monolithProj = projectsData.find((p) => p.id === 'cinematic-portal');

  const catalogueDeck = [
    {
      id: 'focusnext',
      catalogueNumber: 'PRJ-01',
      year: 'Oct 2026',
      genre: 'Remote healthcare & Next.js',
      title: 'FocusNext Health',
      subtitle: 'Telehealth clinic, vitals telemetry & posture focus',
      specLeft: 'Next.js 14, TypeScript, Zod',
      specRight: 'Live on Vercel',
      accentColor: '#E8913C',
      palette: '#121519',
      coverGraphic: 'geometric-rings',
      route: '/projects',
      externalUrl: focusNextProj?.liveUrl || 'https://focusnextwellness.vercel.app'
    },
    {
      id: 'savelq',
      catalogueNumber: 'PRJ-02',
      year: 'Nov 2026',
      genre: 'Personal finance & Groq AI',
      title: 'SaveIQ (SavelQ)',
      subtitle: 'Savings tracker, FastAPI PDF & automated Gmail audits',
      specLeft: 'Apps Script, Python, Groq AI',
      specRight: 'Live on Vercel',
      accentColor: '#5FA6AE',
      palette: '#111519',
      coverGraphic: 'architectural-lines',
      route: '/projects',
      externalUrl: savelqProj?.liveUrl || 'https://savel-q.vercel.app'
    },
    {
      id: 'soilosync',
      catalogueNumber: 'PRJ-03',
      year: 'Aug 2026',
      genre: 'Smart agriculture & IoT',
      title: 'soilOsync Telemetry',
      subtitle: 'Real-time soil monitoring and Gemini assistant',
      specLeft: 'React, TypeScript, Vite',
      specRight: 'Gemini AI & Radix',
      accentColor: '#5FA6AE',
      palette: '#101517',
      coverGraphic: 'waveform-grid',
      route: '/projects',
      externalUrl: soilOsyncProj?.githubUrl || 'https://github.com/mohitmundke/soilOsync'
    },
    {
      id: 'cinematic-portal',
      catalogueNumber: 'PRJ-04',
      year: '2026',
      genre: 'Editorial motion portal',
      title: 'MONOLITH. Portal',
      subtitle: 'Scroll-driven aperture and throwable deck',
      specLeft: 'Syne, Sora, rAF engine',
      specRight: 'Live demo (/portal/)',
      accentColor: '#E8913C',
      palette: '#121417',
      coverGraphic: 'architectural-lines',
      route: null,
      externalUrl: monolithProj?.liveUrl || '/portal/'
    },
    {
      id: 'aws-sbg',
      catalogueNumber: 'LDR-05',
      year: 'AY 26–27',
      genre: 'Campus cloud chapter',
      title: 'AWS Student Builder Group',
      subtitle: 'DYPCOEI Pune chapter leadership',
      specLeft: '5 core divisions',
      specRight: '3 faculty mentors',
      accentColor: '#E8913C',
      palette: '#121418',
      coverGraphic: 'concentric-arcs',
      route: '/aws-journey',
      externalUrl: null
    },
    {
      id: 'google-ambassador',
      catalogueNumber: 'AMB-06',
      year: '2026',
      genre: 'Campus AI initiatives',
      title: 'Google Student Ambassador',
      subtitle: 'Gemini AI workshops and peer sessions',
      specLeft: 'DYPCOEI Pune campus',
      specRight: 'Community archive',
      accentColor: '#EDE7DC',
      palette: '#111418',
      coverGraphic: 'spectral-bars',
      route: '/gallery',
      externalUrl: null
    }
  ];

  const rosterItems = [
    {
      category: 'Engineering profile',
      title: 'About & focus',
      metaLeft: 'B.Tech AI & Data Science · DYPCOEI Pune',
      metaRight: '01 Overview',
      route: '/about'
    },
    {
      category: 'Technical stack',
      title: 'Skills matrix',
      metaLeft: 'Python, Java, C/C++, React, Gemini AI, SQL',
      metaRight: '10+ tools',
      route: '/skills'
    },
    {
      category: 'Applied experience',
      title: 'Thiranex & community work',
      metaLeft: 'Full Stack Intern · Google Ambassador · BRAIN',
      metaRight: '3 roles',
      route: '/experience'
    },
    {
      category: 'Cloud leadership',
      title: 'AWS Student Builder Group',
      metaLeft: '5-division core governance · AY 2026–27',
      metaRight: 'Chapter lead',
      route: '/aws-journey'
    },
    {
      category: 'Academic pathway',
      title: 'Education timeline',
      metaLeft: 'Dharangaon (SSC 87%, HSC 77.5%) to Pune',
      metaRight: '2025–2029',
      route: '/education'
    },
    {
      category: 'Verified evidence',
      title: 'Gallery & certificates',
      metaLeft: 'NPTEL IIT Madras, AWS ML/AI, Imarticus, Pixel War',
      metaRight: 'Archive',
      route: '/gallery'
    }
  ];

  const milestoneSchedule = [
    {
      period: 'AY 2026–27',
      code: 'AWS-SBG',
      title: 'Student Builder Group Leader',
      org: 'AWS SBG · DYPCOEI Pune',
      scope: '5-division cloud chapter governance',
      status: 'Active',
      route: '/aws-journey'
    },
    {
      period: '2026',
      code: 'AMB-2026',
      title: 'Google Student Ambassador',
      org: 'Google · Campus Program',
      scope: 'Gemini AI workshops & peer programs',
      status: 'Campus lead',
      route: '/gallery'
    },
    {
      period: '2026',
      code: 'THRNX-DEV',
      title: 'Full Stack Development Internship',
      org: 'Thiranex',
      scope: 'Frontend architecture & REST APIs',
      status: 'Completed',
      route: '/experience'
    },
    {
      period: '2026',
      code: 'AWS-ML-AI',
      title: 'Fundamentals of ML & AI',
      org: 'AWS Training & Certification',
      scope: 'Cloud AI services & pipelines',
      status: 'Verified',
      route: '/achievements'
    },
    {
      period: 'Jan–Feb 2026',
      code: 'NPTEL-PY',
      title: 'Python for Data Science',
      org: 'NPTEL · IIT Madras',
      scope: 'Data handling & analytics (52%)',
      status: 'Certified',
      route: '/gallery'
    },
    {
      period: '2025–2029',
      code: 'BTECH-AIDS',
      title: 'B.Tech CSE (AI & Data Science)',
      org: 'Dr. D. Y. Patil COEI, Pune',
      scope: 'Algorithms, ML & full-stack engineering',
      status: 'In progress',
      route: '/education'
    }
  ];

  // Reversible Scroll-Driven Portal Engine (60fps rAF)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let ticking = false;

    const updatePortal = () => {
      ticking = false;
      const track = heroTrackRef.current;
      if (!track) return;

      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const trackTop = track.offsetTop;
      const trackHeight = track.offsetHeight;
      const winH = window.innerHeight || 900;
      const winW = window.innerWidth || 1200;
      const dist = Math.max(1, trackHeight - winH);
      const progress = Math.max(0, Math.min(1, (scrollTop - trackTop) / dist));

      const panelShift = progress * 105;
      if (panelLeftRef.current) panelLeftRef.current.style.transform = `translateX(-${panelShift.toFixed(2)}%)`;
      if (panelRightRef.current) panelRightRef.current.style.transform = `translateX(${panelShift.toFixed(2)}%)`;

      const photoScale = 1.14 - 0.14 * progress;
      if (bgPhotoRef.current) bgPhotoRef.current.style.transform = `scale(${photoScale.toFixed(4)})`;
      if (duotoneRef.current) duotoneRef.current.style.opacity = (progress * 0.36).toFixed(3);

      const wmScale = 1.0 + 0.05 * progress;
      const wmSpacing = 0.01 - 0.01 * progress;
      const mobileDropY = winW < 768 ? progress * 17 : 0;
      if (wordmarkWrapRef.current) wordmarkWrapRef.current.style.transform = `translate(-50%, calc(-50% + ${mobileDropY.toFixed(2)}vh)) scale(${wmScale.toFixed(4)})`;
      if (wordmarkTextRef.current) wordmarkTextRef.current.style.letterSpacing = `${wmSpacing.toFixed(4)}em`;

      const maxHalf = winW >= 1024 ? 12 : (winW >= 640 ? 8 : 4);
      const halfShift = progress * maxHalf;
      if (wordmarkLeftRef.current) wordmarkLeftRef.current.style.transform = `translateX(-${halfShift.toFixed(2)}vw)`;
      if (wordmarkRightRef.current) wordmarkRightRef.current.style.transform = `translateX(${halfShift.toFixed(2)}vw)`;

      const dotX = progress * 40;
      const dotY = progress * 36;
      if (dotAmberRef.current) dotAmberRef.current.style.transform = `translate(-50%, -50%) translate(-${dotX.toFixed(2)}vw, -${dotY.toFixed(2)}vh)`;
      if (dotTealRef.current) dotTealRef.current.style.transform = `translate(-50%, -50%) translate(${dotX.toFixed(2)}vw, ${dotY.toFixed(2)}vh)`;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updatePortal);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updatePortal();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // System B: One-Time Reveal Animations
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const nodes = document.querySelectorAll('.reveal-item');
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((n) => n.classList.add('revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.08 }
    );
    nodes.forEach((n) => observer.observe(n));

    return () => observer.disconnect();
  }, []);

  // Bidirectional Scroll-Driven Deck Flip Helper (60fps GPU)
  const computeCardFrame = (offset) => {
    if (offset <= -1) {
      return {
        transform: 'translate3d(-118%, -32px, -160px) rotateY(-56deg) rotateZ(-14deg) scale(0.84)',
        opacity: 0,
        pointerEvents: 'none'
      };
    }
    if (offset < 0) {
      const t = -offset;
      const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const txPct = -ease * 118;
      const tyPx = -Math.sin(t * Math.PI) * 34 - ease * 18;
      const tzPx = -ease * 150;
      const rotY = -ease * 56;
      const rotZ = -1 - ease * 13;
      const sc = 1 - ease * 0.14;
      const op = t < 0.52 ? 1 : Math.max(0, 1 - (t - 0.52) / 0.48);
      return {
        transform: `translate3d(${txPct.toFixed(2)}%, ${tyPx.toFixed(2)}px, ${tzPx.toFixed(2)}px) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${sc.toFixed(4)})`,
        opacity: Number(op.toFixed(3)),
        pointerEvents: t < 0.35 ? 'auto' : 'none'
      };
    }

    const stops = [
      { x: 0, y: 0, r: -1, s: 1, o: 1 },
      { x: 14, y: 10, r: 2.5, s: 0.95, o: 0.9 },
      { x: -12, y: 18, r: -3, s: 0.9, o: 0.76 },
      { x: 8, y: 26, r: 1.5, s: 0.85, o: 0.58 },
      { x: -6, y: 34, r: -1.5, s: 0.8, o: 0.38 }
    ];
    const clamped = Math.min(offset, stops.length - 1);
    const lo = Math.floor(clamped);
    const hi = Math.min(stops.length - 1, lo + 1);
    const frac = clamped - lo;
    const a = stops[lo];
    const b = stops[hi];

    const x = a.x + (b.x - a.x) * frac;
    const y = a.y + (b.y - a.y) * frac;
    const r = a.r + (b.r - a.r) * frac;
    const s = a.s + (b.s - a.s) * frac;
    const o = a.o + (b.o - a.o) * frac;

    return {
      transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0px) rotateY(0deg) rotateZ(${r.toFixed(2)}deg) scale(${s.toFixed(4)})`,
      opacity: Number(o.toFixed(3)),
      pointerEvents: offset < 0.35 ? 'auto' : 'none'
    };
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let deckTicking = false;

    const updateDeckFromScroll = () => {
      deckTicking = false;
      const track = catalogueTrackRef.current;
      if (!track) return;

      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const trackTop = track.offsetTop;
      const winH = window.innerHeight || 900;
      const dist = Math.max(1, track.offsetHeight - winH);
      const rawProgress = Math.max(0, Math.min(1, (scrollTop - trackTop) / dist));
      const totalSteps = Math.max(1, catalogueDeck.length - 1);
      const exactStep = rawProgress * totalSteps;

      if (deckProgressFillRef.current) {
        deckProgressFillRef.current.style.width = `${Math.max(8, rawProgress * 100).toFixed(2)}%`;
      }

      catalogueDeck.forEach((_, idx) => {
        const el = deckCardRefs.current[idx];
        if (!el) return;
        if (dragStateRef.current.active && idx === activeIdxRef.current) return;
        const frame = computeCardFrame(idx - exactStep);
        el.style.transform = frame.transform;
        el.style.opacity = String(frame.opacity);
        el.style.zIndex = String(Math.max(2, 30 - idx));
        el.style.pointerEvents = frame.pointerEvents;
      });

      const nearestIdx = Math.max(0, Math.min(catalogueDeck.length - 1, Math.round(exactStep)));
      if (nearestIdx !== activeIdxRef.current) {
        activeIdxRef.current = nearestIdx;
        setActiveCardIndex(nearestIdx);
      }
    };

    const onDeckScroll = () => {
      if (!deckTicking) {
        deckTicking = true;
        window.requestAnimationFrame(updateDeckFromScroll);
      }
    };

    deckSyncRef.current = updateDeckFromScroll;

    window.addEventListener('scroll', onDeckScroll, { passive: true });
    window.addEventListener('resize', onDeckScroll, { passive: true });
    updateDeckFromScroll();

    return () => {
      deckSyncRef.current = null;
      window.removeEventListener('scroll', onDeckScroll);
      window.removeEventListener('resize', onDeckScroll);
    };
  }, [catalogueDeck.length]);

  const scrollToCard = (targetIdx) => {
    const total = catalogueDeck.length;
    const clamped = Math.max(0, Math.min(total - 1, targetIdx));
    const track = catalogueTrackRef.current;
    const reduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (track && !reduced && typeof window !== 'undefined') {
      const winH = window.innerHeight || 900;
      const dist = Math.max(1, track.offsetHeight - winH);
      const targetY = track.offsetTop + (clamped / Math.max(1, total - 1)) * dist;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      activeIdxRef.current = clamped;
      setActiveCardIndex(clamped);
    }
  };

  // Tactile Card Deck Interactions (Synced with Scroll Runway)
  const advanceDeck = (step) => {
    const total = catalogueDeck.length;
    const nextIdx = (activeIdxRef.current + step + total) % total;
    scrollToCard(nextIdx);
  };

  const handleDeckPointerDown = (e) => {
    if (e.target && e.target.closest('a, button')) return;
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY
    };
    const activeEl = deckCardRefs.current[activeIdxRef.current];
    if (activeEl) activeEl.classList.add('dragging');
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (_) {}
  };

  const handleDeckPointerMove = (e) => {
    if (!dragStateRef.current.active || e.pointerId !== dragStateRef.current.pointerId) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    const activeEl = deckCardRefs.current[activeIdxRef.current];
    if (activeEl) {
      const tilt = -1 + dx * 0.08;
      activeEl.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotateY(${(-dx * 0.06).toFixed(2)}deg) rotateZ(${tilt.toFixed(2)}deg) scale(1.03)`;
    }
  };

  const handleDeckPointerUp = (e) => {
    if (!dragStateRef.current.active || (dragStateRef.current.pointerId !== null && e.pointerId !== dragStateRef.current.pointerId)) {
      return;
    }
    const dx = e.clientX - dragStateRef.current.startX;
    dragStateRef.current.active = false;
    dragStateRef.current.pointerId = null;

    const activeEl = deckCardRefs.current[activeIdxRef.current];
    if (activeEl) activeEl.classList.remove('dragging');

    const width = deckRef.current?.offsetWidth || 400;
    if (Math.abs(dx) > width * 0.1) {
      advanceDeck(dx < 0 ? 1 : -1);
    } else if (deckSyncRef.current) {
      deckSyncRef.current();
    } else if (activeEl) {
      const frame = computeCardFrame(0);
      activeEl.style.transform = frame.transform;
    }
  };

  const scrollToStatement = () => {
    const el = statementRef.current;
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#0A0C0E] text-[#EDE7DC]">
      {/* ─── 1. PORTAL HERO (220svh Scroll Track & Splitting Monolith Slabs) ─── */}
      <section id="hero" ref={heroTrackRef} className="hero-scroll-track" aria-label="Mohit Mundke Portal Hero">
        <div className="hero-sticky-stage">
          {/* Layer 1: Full-Bleed Portrait Behind Portal */}
          <img
            ref={bgPhotoRef}
            src={getImageSrc('/images/mohit-hero-portal.jpg')}
            alt="Mohit Mundke — AI and Data Science Engineering Student at DYPCOEI Pune"
            className="hero-bg-photo"
            width="576"
            height="1024"
            fetchpriority="high"
            decoding="sync"
            onError={(e) => {
              const target = e.currentTarget;
              if (target.src.indexOf('mohit-profile.webp') === -1 && target.src.indexOf('mohit-avatar-fallback.svg') === -1) {
                target.src = getImageSrc('/images/mohit-profile.webp');
              } else if (target.src.indexOf('mohit-avatar-fallback.svg') === -1) {
                target.src = getImageSrc('/images/mohit-avatar-fallback.svg');
              }
            }}
          />

          {/* Layer 2 & 3: Duotone Treatment & Vignette */}
          <div ref={duotoneRef} className="hero-duotone-layer" aria-hidden="true" />
          <div className="hero-vignette-layer" aria-hidden="true" />

          {/* Layer 4 & 5: Solid Obsidian Architectural Panels */}
          <div ref={panelLeftRef} className="hero-panel-left" aria-hidden="true" />
          <div ref={panelRightRef} className="hero-panel-right" aria-hidden="true" />

          {/* Layer 6: Accent Dots */}
          <div ref={dotAmberRef} className="hero-dot hero-dot-amber" aria-hidden="true" />
          <div ref={dotTealRef} className="hero-dot hero-dot-teal" aria-hidden="true" />

          {/* Layer 7: Split Display Wordmark (Syne) */}
          <div ref={wordmarkWrapRef} className="hero-wordmark-container">
            <h1 ref={wordmarkTextRef} className="hero-wordmark-text">
              <span ref={wordmarkLeftRef} className="wordmark-half-left">MOHIT</span>
              <span className="inline-block w-[0.18em]" aria-hidden="true" />
              <span ref={wordmarkRightRef} className="wordmark-half-right">
                MUNDKE<span className="wordmark-period">.</span>
              </span>
            </h1>
          </div>

          {/* Layer 8: Perimeter Corner Metadata (Readable at y=0 and opened portal) */}
          <div className="hero-corner-meta corner-top-left">
            <span className="label-mono label-amber block mb-1">Identity</span>
            <span className="text-xs text-[#EDE7DC] font-medium leading-tight block">
              AI &amp; Data Science · Software Engineer
            </span>
          </div>

          <div className="hero-corner-meta corner-top-right">
            <span className="label-mono label-teal block mb-1">Campus &amp; location</span>
            <span className="text-xs text-[#EDE7DC] font-medium leading-tight block">
              DYPCOEI · Pune, India
            </span>
          </div>

          <div className="hero-corner-meta corner-bottom-left">
            <span className="label-mono text-[#9EA5A8] block mb-1">Leadership</span>
            <span className="text-xs text-[#EDE7DC] font-medium leading-tight block">
              AWS SBG Leader · AY 26–27 · B.Tech AI &amp; DS
            </span>
          </div>

          <div className="hero-corner-meta corner-bottom-right space-y-2">
            <div className="flex items-center justify-end gap-3 text-xs font-mono">
              <button
                type="button"
                onClick={() => navigateTo('/projects')}
                className="text-[#EDE7DC] hover:text-[#E8913C] transition-colors cursor-pointer"
              >
                Projects
              </button>
              <span className="text-[#8A9196]" aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => navigateTo('/contact')}
                className="text-[#EDE7DC] hover:text-[#E8913C] transition-colors cursor-pointer"
              >
                Contact
              </button>
            </div>
            <button
              type="button"
              onClick={scrollToStatement}
              className="label-mono label-amber hover:opacity-80 transition-opacity inline-flex items-center gap-1.5 ml-auto cursor-pointer whitespace-nowrap"
            >
              <span>Scroll to open portal</span>
              <UiIcon name="arrow-down" className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* ─── 2. STATEMENT FOLD (01) + MILESTONES STRIP ─── */}
      <section id="statement" ref={statementRef} className="statement-section px-4 sm:px-8">
        <div className="max-w-7xl mx-auto w-full relative z-10 space-y-12">
          <div className="flex items-baseline justify-between reveal-item revealed">
            <span className="label-mono label-amber">Engineering focus</span>
            <span className="statement-numeral">01</span>
          </div>

          <div className="max-w-3xl space-y-8">
            <h2 className="statement-lead-text reveal-item revealed delay-100">
              Turning sharp ideas into <span className="statement-highlight">shipped software</span> — engineering full-stack apps, applied AI systems, and developer communities.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 reveal-item revealed delay-200">
              <div className="border-t border-hairline pt-4">
                <span className="label-mono label-amber block mb-1.5">Applied full-stack &amp; AI</span>
                <p className="text-xs text-[#9EA5A8] leading-relaxed">
                  Shipping 9+ GitHub repositories including FocusNext Health, SaveIQ (Groq + FastAPI), soilOsync telemetry, CityPulse Pune routing, tv-girl-ascii shaders, and C/C++ persistent storage.
                </p>
              </div>
              <div className="border-t border-hairline pt-4">
                <span className="label-mono label-teal block mb-1.5">Cloud &amp; community leadership</span>
                <p className="text-xs text-[#9EA5A8] leading-relaxed">
                  Leading the 5-division AWS Student Builder Group at DYPCOEI (AY 2026–27) and facilitating Gemini AI developer workshops as a Google Student Ambassador.
                </p>
              </div>
            </div>
          </div>

          {/* Hairline Tabular Milestone Row */}
          <div className="grid grid-cols-2 lg:grid-cols-5 border border-hairline rounded-[12px] overflow-hidden divide-y lg:divide-y-0 sm:divide-x divide-[#EDE7DC]/13 bg-[#101317] reveal-item revealed">
            {[
              { label: 'Shipped projects', value: '9+', desc: 'Repos & live builds', route: '/projects' },
              { label: 'Hackathons', value: '2+', desc: 'Competed & presented', route: '/gallery' },
              { label: 'Internship', value: 'Thiranex', desc: 'Full-stack engineering', route: '/experience' },
              { label: 'AWS SBG Leader', value: 'AY 26–27', desc: 'DYPCOEI Pune chapter', isAws: true, route: '/aws-journey' },
              { label: 'Technologies', value: '10+', desc: 'Core languages & tools', route: '/skills' }
            ].map((stat, idx) => (
              <button
                type="button"
                key={stat.label}
                onClick={() => stat.route && navigateTo(stat.route)}
                className={`p-5 text-left flex flex-col justify-between gap-2 hover:bg-[#161A20] transition-colors cursor-pointer ${
                  idx === 4 ? 'col-span-2 lg:col-span-1' : ''
                }`}
              >
                <span className={`font-mono text-xs ${stat.isAws ? 'text-[#E8913C]' : 'text-[#8A9196]'}`}>
                  {stat.label}
                </span>
                <span className={`font-heading font-semibold text-2xl tabular-nums ${stat.isAws ? 'text-[#E8913C]' : 'text-[#EDE7DC]'}`}>
                  {stat.value}
                </span>
                <span className="text-xs text-[#9EA5A8]">
                  {stat.desc}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. CATALOGUE & SCROLL-DRIVEN CARD FLIP RUNWAY ─── */}
      <section id="catalogue" ref={catalogueTrackRef} className="catalogue-scroll-track" aria-label="Shipped software card deck">
        <div className="catalogue-sticky-stage px-4 sm:px-8">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-center">
              {/* Left Editorial Info & Controls */}
              <div className="lg:col-span-5 space-y-4 sm:space-y-6 reveal-item revealed">
                <div className="flex items-center justify-between gap-4">
                  <span className="label-mono label-amber">Catalogue · 2026 archive</span>
                  <span className="font-mono text-xs text-[#8A9196] tabular-nums lg:hidden">
                    {String(activeCardIndex + 1).padStart(2, '0')} / {String(catalogueDeck.length).padStart(2, '0')}
                  </span>
                </div>
                <h2 className="heading-display text-2xl sm:text-4xl font-semibold text-[#EDE7DC] leading-tight">
                  Shipped software and key initiatives
                </h2>
                <p className="text-xs sm:text-sm text-[#9EA5A8] leading-relaxed max-w-lg hidden sm:block">
                  Each sleeve documents a complete software project or campus engineering initiative. Scroll down to flip forward through all cards, or scroll up to reverse back before continuing.
                </p>

                <div className="space-y-3 pt-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => advanceDeck(-1)}
                      className="deck-btn-prev inline-flex items-center gap-2"
                      aria-label="Previous sleeve"
                    >
                      <UiIcon name="arrow-left" className="w-4 h-4" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => advanceDeck(1)}
                      className="deck-btn-next inline-flex items-center gap-2"
                      aria-label="Next sleeve"
                    >
                      <span>Next</span>
                      <UiIcon name="arrow-right" className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Scroll Runway Progress Track */}
                  <div className="w-full max-w-xs space-y-1.5 pt-2">
                    <div className="h-[2px] w-full bg-[#161A20] rounded-[2px] overflow-hidden">
                      <div
                        ref={deckProgressFillRef}
                        className="h-full bg-[#E8913C]"
                        style={{ width: `${Math.max(8, (activeCardIndex / Math.max(1, catalogueDeck.length - 1)) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>

                <p className="label-mono text-[#8A9196] pt-3 border-t border-hairline hidden sm:block">
                  Scroll up/down to flip sequence · Drag or use arrow keys
                </p>
              </div>

              {/* Right Tactile Scroll-Flip Card Deck */}
              <div className="lg:col-span-7 flex flex-col items-center">
                <div
                  ref={deckRef}
                  className="deck-container"
                  tabIndex={0}
                  role="region"
                  aria-roledescription="Scroll-driven card deck"
                  aria-label="Shipped portfolio project sleeves"
                  onPointerDown={handleDeckPointerDown}
                  onPointerMove={handleDeckPointerMove}
                  onPointerUp={handleDeckPointerUp}
                  onPointerCancel={handleDeckPointerUp}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                      e.preventDefault();
                      advanceDeck(1);
                    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                      e.preventDefault();
                      advanceDeck(-1);
                    }
                  }}
                >
                  {catalogueDeck.map((item, idx) => {
                    const total = catalogueDeck.length;
                    const frame = computeCardFrame(idx - activeCardIndex);
                    const zIndex = Math.max(2, 30 - idx);

                    return (
                      <div
                        key={item.id}
                        ref={(el) => {
                          deckCardRefs.current[idx] = el;
                        }}
                        className="sleeve-card"
                        role="group"
                        aria-label={`Archive ${idx + 1} of ${total}: ${item.title}`}
                        style={{
                          backgroundColor: item.palette,
                          transform: frame.transform,
                          zIndex,
                          opacity: frame.opacity,
                          pointerEvents: frame.pointerEvents
                        }}
                      >
                        <div className="card-cover-artwork">
                          <DeckGraphicArtwork type={item.coverGraphic} color={item.accentColor} />
                        </div>

                        <div className="card-content-wrap">
                          <div className="flex items-center justify-between border-b border-hairline pb-3">
                            <span className="label-mono tabular-nums" style={{ color: item.accentColor }}>{item.catalogueNumber}</span>
                            <span className="label-mono text-[#9EA5A8] tabular-nums">{item.year}</span>
                          </div>

                          <div className="my-auto py-3 sm:py-5 space-y-2">
                            <span className="label-mono text-[#8A9196] block">{item.genre}</span>
                            <h3 className="font-display font-semibold text-xl sm:text-3xl text-[#EDE7DC] tracking-tight leading-tight">
                              {item.title}
                            </h3>
                            <p className="font-display font-normal text-xs sm:text-sm text-[#9EA5A8]">
                              {item.subtitle}
                            </p>
                            <div className="pt-2 flex flex-wrap gap-2">
                              {item.route && (
                                <button
                                  type="button"
                                  onClick={() => navigateTo(item.route)}
                                  className="px-3 py-1.5 rounded-[8px] text-xs font-medium border border-hairline text-[#EDE7DC] hover:border-[#E8913C] hover:text-[#E8913C] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                                >
                                  <span>Inspect page</span>
                                  <UiIcon name="arrow-right" className="w-3.5 h-3.5" />
                                </button>
                              )}
                              {item.externalUrl && (
                                <a
                                  href={item.externalUrl}
                                  target={item.externalUrl.startsWith('/') ? undefined : '_blank'}
                                  rel={item.externalUrl.startsWith('/') ? undefined : 'noopener noreferrer'}
                                  className="px-3 py-1.5 rounded-[8px] text-xs font-medium border border-hairline text-[#9EA5A8] hover:text-[#EDE7DC] hover:border-[#EDE7DC] transition-colors inline-flex items-center gap-1.5"
                                >
                                  <span>{item.externalUrl.startsWith('/') ? 'Open demo' : 'GitHub'}</span>
                                  <UiIcon name="arrow-up-right" className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </div>
                          </div>

                          <div className="border-t border-hairline pt-3 flex items-center justify-between text-xs font-body text-[#9EA5A8]">
                            <span>{item.specLeft}</span>
                            <span className="label-mono" style={{ color: item.accentColor }}>{item.specRight}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="w-full max-w-[350px] lg:max-w-[440px] flex items-center justify-between mt-5 px-2">
                  <span className="label-mono text-[#9EA5A8] tabular-nums">
                    {String(activeCardIndex + 1).padStart(2, '0')} / {String(catalogueDeck.length).padStart(2, '0')}
                  </span>

                  <div className="flex items-center gap-2">
                    {catalogueDeck.map((c, i) => (
                      <button
                        type="button"
                        key={c.id}
                        onClick={() => scrollToCard(i)}
                        className={`deck-indicator-dot ${i === activeCardIndex ? 'active' : ''}`}
                        aria-label={`View sleeve ${i + 1}`}
                      />
                    ))}
                  </div>

                  <span className="label-mono label-amber">Scroll to flip deck</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. HAIRLINE-SEPARATED INDEX ROSTER ─── */}
      <section id="roster" className="roster-section px-4 sm:px-8">
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-hairline reveal-item revealed">
            <div>
              <span className="label-mono label-teal block mb-1">Domain index</span>
              <h2 className="heading-display text-2xl sm:text-3xl font-semibold text-[#EDE7DC]">
                Capabilities, cloud leadership, and background
              </h2>
            </div>
            <span className="label-mono text-[#8A9196] tabular-nums">6 dedicated pages</span>
          </div>

          <div className="divide-y divide-[#EDE7DC]/13">
            {rosterItems.map((row) => (
              <button
                type="button"
                key={row.route}
                onClick={() => navigateTo(row.route)}
                className="roster-row"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <span className="label-mono label-amber w-48 shrink-0">{row.category}</span>
                  <h3 className="roster-artist-name">{row.title}</h3>
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-xs text-[#9EA5A8] hidden md:inline-block">{row.metaLeft}</span>
                  <span className="label-mono text-[#EDE7DC] inline-flex items-center gap-1.5 tabular-nums">
                    <span>{row.metaRight}</span>
                    <UiIcon name="arrow-right" className="w-3.5 h-3.5 text-[#E8913C]" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. CREDENTIALS & MILESTONES SCHEDULE TABLE ─── */}
      <section id="dates" className="dates-section px-4 sm:px-8">
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-hairline reveal-item revealed">
            <div>
              <span className="label-mono label-amber block mb-1">Verified record</span>
              <h2 className="heading-display text-2xl sm:text-3xl font-semibold text-[#EDE7DC]">
                Academic, certification, and leadership timeline
              </h2>
            </div>
            <span className="label-mono text-[#8A9196] tabular-nums">2025 – 2029 roadmap</span>
          </div>

          <div className="overflow-x-auto">
            <table className="dates-table">
              <thead>
                <tr>
                  <th>Period</th>
                  <th>Record ID</th>
                  <th>Milestone</th>
                  <th>Organization</th>
                  <th>Scope</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {milestoneSchedule.map((row) => (
                  <tr
                    key={row.code}
                    onClick={() => navigateTo(row.route)}
                    className="cursor-pointer"
                  >
                    <td className="label-mono label-amber whitespace-nowrap tabular-nums">{row.period}</td>
                    <td className="label-mono text-[#9EA5A8] whitespace-nowrap tabular-nums">{row.code}</td>
                    <td>
                      <span className="date-title">{row.title}</span>
                    </td>
                    <td className="font-display font-medium text-[#EDE7DC]">{row.org}</td>
                    <td className="text-xs text-[#9EA5A8]">{row.scope}</td>
                    <td>
                      <span className="date-status-pill">{row.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─── 6. CLOSING SECTION & ARCHITECTURAL CROPPED WORDMARK ─── */}
      <section className="closing-section px-4 sm:px-8">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
            <div className="lg:col-span-8 space-y-4">
              <span className="label-mono label-amber block">Direct access</span>
              <h2 className="closing-headline">
                Building practical software for real-world workflows
              </h2>
              <p className="text-sm text-[#9EA5A8] max-w-xl leading-relaxed">
                Open to software engineering internships, AI product development, and campus developer collaborations in Pune and remotely.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 pt-2 lg:items-end">
              <button
                type="button"
                onClick={() => navigateTo('/contact')}
                className="closing-btn-primary"
              >
                <span>Start a conversation</span>
                <UiIcon name="arrow-right" className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigateTo('/projects')}
                className="closing-btn-secondary"
              >
                <span>Open project archive</span>
              </button>
              <p className="text-xs text-[#8A9196] max-w-xs mt-1 lg:text-right font-mono tabular-nums">
                {personalInfo.email} · {personalInfo.phone}
              </p>
            </div>
          </div>
        </div>

        <div className="closing-wordmark-wrap" aria-hidden="true">
          <span className="closing-wordmark-text">
            MUNDKE<span className="text-[#E8913C]">.</span>
          </span>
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
    <div className="page-container max-w-6xl mx-auto px-4 py-12 space-y-14">
      <div className="border-b border-hairline pb-8 reveal">
        <span className="label-mono label-amber block mb-2">Profile · Who I am</span>
        <h1 className="font-heading font-semibold text-3xl sm:text-5xl text-[#EDE7DC] tracking-tight">
          About Mohit Mundke
        </h1>
        <p className="text-[#9EA5A8] text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
          Engineering student bridging software development, AI fundamentals, and student community leadership in Pune.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-7 glass-card p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <span className="label-mono label-amber block mb-2">Background &amp; goals</span>
            <h2 className="font-heading font-semibold text-2xl text-[#EDE7DC] mb-4">
              Building software with intent, clarity, and systems curiosity
            </h2>
            <p className="text-[#EDE7DC]/90 text-sm leading-relaxed mb-4">
              I am a B.Tech Computer Science Engineering student specializing in <strong className="font-medium text-[#EDE7DC]">Artificial Intelligence &amp; Data Science</strong> at Dr. D. Y. Patil College of Engineering and Innovation, Varale, Pune (2025–2029).
            </p>
            <p className="text-[#9EA5A8] text-sm leading-relaxed">
              My engineering work focuses on removing everyday friction. Whether building ergonomic timers like FocusNext, soil telemetry interfaces in soilOsync, or leading AI workshops as a Google Student Ambassador, I aim to ship software with clear architecture.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-6 mt-6 border-t border-hairline text-xs font-mono">
            <div>
              <p className="text-[#8A9196]">Current focus</p>
              <p className="text-[#EDE7DC] font-medium mt-1">AI, Full-Stack &amp; Data</p>
            </div>
            <div>
              <p className="text-[#8A9196]">Campus</p>
              <p className="text-[#EDE7DC] font-medium mt-1">DYPCOEI, Pune</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-5 glass-card p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <span className="label-mono label-teal block mb-2">Specializations</span>
            <h2 className="font-heading font-semibold text-xl text-[#EDE7DC] mb-4">
              Key focus domains
            </h2>
            <div className="divide-y divide-[#EDE7DC]/13 border-t border-hairline">
              {[
                { num: '01', title: 'AI & Data Science', detail: 'Generative AI workflows, predictive models, and Python analysis.' },
                { num: '02', title: 'Modern Web Development', detail: 'Responsive React, TypeScript, Tailwind CSS, and REST APIs.' },
                { num: '03', title: 'Community Leadership', detail: 'Cloud workshops and peer technical sessions across DYPCOEI.' }
              ].map((domain) => (
                <div key={domain.num} className="py-3.5 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#E8913C] tabular-nums shrink-0">{domain.num}</span>
                  <p className="text-xs sm:text-sm text-[#9EA5A8]">
                    <strong className="font-medium text-[#EDE7DC]">{domain.title}:</strong> {domain.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-5 mt-4 border-t border-hairline flex flex-wrap items-center gap-4 text-xs font-mono">
            <span className="text-[#5FA6AE] inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5FA6AE]" aria-hidden="true" />
              <span>GSA Ambassador (GID: 5314)</span>
            </span>
            <span className="text-[#E8913C] inline-flex items-center gap-1.5">
              <AwsLogo className="w-3.5 h-3.5" />
              <span>AWS SBG Leader (AY 26–27)</span>
            </span>
          </div>
        </div>
      </div>

      {/* Hairline-divided engineering principles (replaces symmetric trait cards) */}
      <div className="space-y-4">
        <div>
          <span className="label-mono label-amber block mb-1">Engineering principles</span>
          <h2 className="font-heading font-semibold text-xl sm:text-2xl text-[#EDE7DC]">
            How I approach technical work
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border border-hairline rounded-xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[#EDE7DC]/13 bg-[#101317]">
          {coreBeliefs.map((b, idx) => (
            <div key={b.title} className="p-6 space-y-2.5 flex flex-col justify-between">
              <span className="font-mono text-xs text-[#E8913C] tabular-nums">0{idx + 1}</span>
              <h3 className="font-heading font-semibold text-base text-[#EDE7DC]">{b.title}</h3>
              <p className="text-xs sm:text-sm text-[#9EA5A8] leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-2 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => navigateTo('/skills')}
          className="cta-primary px-6 py-2.5 text-xs sm:text-sm cursor-pointer"
        >
          <span>Explore skills</span>
          <UiIcon name="arrow-right" className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => navigateTo('/projects')}
          className="cta-secondary px-6 py-2.5 text-xs sm:text-sm cursor-pointer"
        >
          <span>View projects</span>
          <UiIcon name="arrow-right" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PAGE 3: SKILLS (DEDICATED SKILLS SPECIFICATION LEDGER)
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
    <div className="page-container max-w-6xl mx-auto px-4 py-12 space-y-12">
      <div className="border-b border-hairline pb-8 reveal">
        <span className="label-mono label-amber block mb-2">Technical capabilities</span>
        <h1 className="font-heading font-semibold text-3xl sm:text-5xl text-[#EDE7DC] tracking-tight">
          Skills &amp; competencies
        </h1>
        <p className="text-[#9EA5A8] text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
          Categorized index of programming languages, web frameworks, AI tools, AWS cloud primitives, and leadership competencies.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-hairline pb-6">
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-[8px] font-medium transition-colors cursor-pointer ${
              activeTab === 'all'
                ? 'bg-[#E8913C] text-[#0A0C0E]'
                : 'bg-[#101317] border border-hairline text-[#9EA5A8] hover:text-[#EDE7DC]'
            }`}
          >
            All categories
          </button>
          {skillCategories.map((cat) => (
            <button
              type="button"
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-3 py-1.5 rounded-[8px] font-medium transition-colors cursor-pointer ${
                activeTab === cat.id
                  ? 'bg-[#E8913C] text-[#0A0C0E]'
                  : 'bg-[#101317] border border-hairline text-[#9EA5A8] hover:text-[#EDE7DC]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="w-full md:w-64 relative">
          <input
            type="text"
            placeholder="Filter skills (Python, React)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#101317] border border-hairline rounded-[8px] px-3.5 py-2 text-xs text-[#EDE7DC] placeholder-[#8A9196] focus:outline-none focus:border-[#E8913C] font-mono"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              className="absolute right-2.5 top-2 text-[#9EA5A8] hover:text-[#EDE7DC] p-0.5 cursor-pointer"
              aria-label="Clear search"
            >
              <UiIcon name="x" className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Archival Specification Ledgers (Zero stacked decorative icon boxes) */}
      <div className="space-y-8">
        {filteredCategories.map((cat, catIdx) => (
          <div key={cat.id} className="glass-card p-6 sm:p-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-hairline">
              <div>
                <h2 className="font-heading font-semibold text-xl text-[#EDE7DC]">{cat.title}</h2>
                <p className="text-xs text-[#9EA5A8] mt-1">{cat.desc}</p>
              </div>
              <span className="font-mono text-xs text-[#8A9196] tabular-nums shrink-0">
                0{catIdx + 1} · {cat.skills.length} items
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y divide-[#EDE7DC]/10">
              {cat.skills.map((s) => (
                <div
                  key={s.name}
                  className="py-3.5 flex items-baseline justify-between gap-4 border-b border-[#EDE7DC]/10"
                >
                  <div className="min-w-0">
                    <h3 className="font-heading font-medium text-sm text-[#EDE7DC]">
                      {s.name}
                    </h3>
                    <p className="font-mono text-xs text-[#8A9196] mt-0.5">
                      {s.tag}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#E8913C] shrink-0">
                    {s.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={() => navigateTo('/projects')}
          className="cta-primary px-6 py-2.5 text-xs sm:text-sm cursor-pointer"
        >
          <span>See projects built with these skills</span>
          <UiIcon name="arrow-right" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PAGE 4: EXPERIENCE (EDITORIAL CHRONOLOGICAL DOSSIER)
   ═══════════════════════════════════════════════════════════════════ */
function ExperiencePage({ navigateTo }) {
  return (
    <div className="page-container max-w-6xl mx-auto px-4 py-12 space-y-12">
      <div className="border-b border-hairline pb-8 reveal">
        <span className="label-mono label-amber block mb-2">Career pathway</span>
        <h1 className="font-heading font-semibold text-3xl sm:text-5xl text-[#EDE7DC] tracking-tight">
          Experience &amp; leadership
        </h1>
        <p className="text-[#9EA5A8] text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
          Leadership milestones, applied software engineering internships, and student community initiatives.
        </p>
      </div>

      <div className="glass-card p-6 sm:p-8 border-[#E8913C]/30 space-y-6">
        <div className="max-w-3xl space-y-3">
          <span className="label-mono label-teal block">Featured leadership story</span>
          <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-[#EDE7DC]">
            Empowering student developers as a Google Student Ambassador
          </h2>
          <p className="text-[#EDE7DC]/90 text-xs sm:text-sm leading-relaxed">
            Serving as a <strong className="font-medium text-[#EDE7DC]">Google Student Ambassador (GID: 5314 · Silver Badge — The Navigator)</strong> broadened my perspective on engineering: impactful technology work connects clean implementation with clear peer guidance.
          </p>
          <p className="text-[#9EA5A8] text-xs sm:text-sm leading-relaxed">
            Through campus initiatives including Fund My Crazy and Career Glow-up Night, I facilitated sessions where students tested Google Gemini workflows, structured project ideas, and built with modern developer tools.
          </p>
        </div>

        {/* Hairline 3-column metadata strip instead of nested mini-cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-5 border-t border-hairline text-xs font-mono">
          <div>
            <p className="text-[#5FA6AE] font-medium tabular-nums">GID: 5314</p>
            <p className="text-[#9EA5A8] mt-1">Silver Badge Ambassador (The Navigator)</p>
          </div>
          <div>
            <p className="text-[#E8913C] font-medium">Key initiatives</p>
            <p className="text-[#9EA5A8] mt-1">Fund My Crazy · Glow-up Night</p>
          </div>
          <div>
            <p className="text-[#EDE7DC] font-medium">Core focus</p>
            <p className="text-[#9EA5A8] mt-1">Gemini AI &amp; developer tools</p>
          </div>
        </div>
      </div>

      {/* Hairline Chronological Experience Dossier */}
      <div className="divide-y divide-[#EDE7DC]/13 border-t border-b border-hairline">
        {experienceData.map((exp, idx) => (
          <div
            key={exp.role}
            className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            <div className="lg:col-span-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-[#8A9196] tabular-nums">
                <span>0{idx + 1}</span>
                <span>·</span>
                <span>{exp.period}</span>
              </div>
              <div className="flex items-center gap-2.5">
                {exp.isAws && <AwsLogo className="w-5 h-5" />}
                <p className={`text-sm font-medium ${exp.isAws ? 'text-[#E8913C]' : 'text-[#5FA6AE]'}`}>
                  {exp.company}
                </p>
              </div>
              <span className="inline-block font-mono text-xs px-2.5 py-0.5 rounded-[4px] bg-[#101317] border border-hairline text-[#EDE7DC]">
                {exp.badge}
              </span>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <h3 className="font-heading font-semibold text-xl text-[#EDE7DC]">{exp.role}</h3>

              <p className="text-[#9EA5A8] text-xs sm:text-sm leading-relaxed">
                {exp.description}
              </p>

              <div className="space-y-2 text-xs text-[#EDE7DC]/85">
                {exp.responsibilities.map((r, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E8913C] mt-1.5 shrink-0" aria-hidden="true" />
                    <span>{r}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {exp.skills.map((t) => (
                  <span key={t} className="tech-pill">{t}</span>
                ))}
              </div>

              {exp.ctaRoute && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigateTo(exp.ctaRoute)}
                    className="cta-aws px-5 py-2.5 text-xs cursor-pointer"
                  >
                    <span>{exp.ctaText || 'Explore AWS journey'}</span>
                    <UiIcon name="arrow-right" className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={() => navigateTo('/contact')}
          className="cta-primary px-6 py-2.5 text-xs sm:text-sm cursor-pointer"
        >
          <span>Discuss engineering roles</span>
          <UiIcon name="arrow-right" className="w-4 h-4" />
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
    <div className="page-container max-w-6xl mx-auto px-4 py-12 space-y-16">
      {/* ─── 1. HEADER & OVERVIEW ─── */}
      <div className="space-y-8 reveal">
        <div className="border-b border-hairline pb-8 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-[8px] bg-[#161A20] border border-[#E8913C]/40 flex items-center justify-center p-2.5 shrink-0">
              <AwsLogo className="w-full h-full" />
            </div>
            <div>
              <span className="label-mono label-amber block">
                AWS Student Builder Group · DYPCOEI · AY 2026–27
              </span>
              <h1 className="font-heading font-semibold text-3xl sm:text-5xl text-[#EDE7DC] tracking-tight mt-1">
                AWS journey
              </h1>
            </div>
          </div>
          <p className="font-heading font-medium text-base sm:text-lg text-[#E8913C]">
            Building, leading, and innovating in the cloud
          </p>
          <p className="text-[#9EA5A8] text-sm sm:text-base max-w-3xl leading-relaxed">
            From studying core cloud infrastructure concepts to launching and leading the <strong className="font-medium text-[#EDE7DC]">AWS Student Builder Group at Dr. D. Y. Patil College of Engineering &amp; Innovation, Pune</strong> — focused on hands-on technical labs, peer mentorship, and collaborative cloud projects.
          </p>
        </div>

        {/* Identity Metadata Strip (Numbers/Specs Only) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border border-hairline rounded-xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#EDE7DC]/13 bg-[#101317]">
          <div className="p-5 flex flex-col justify-between gap-1.5">
            <span className="font-mono text-xs text-[#8A9196]">Leadership role</span>
            <span className="font-heading font-semibold text-sm sm:text-base text-[#EDE7DC]">Student Builder Leader</span>
          </div>
          <div className="p-5 flex flex-col justify-between gap-1.5">
            <span className="font-mono text-xs text-[#8A9196]">Academic year</span>
            <span className="font-heading font-semibold text-sm sm:text-base text-[#E8913C] tabular-nums">AY 2026–2027</span>
          </div>
          <div className="p-5 flex flex-col justify-between gap-1.5">
            <span className="font-mono text-xs text-[#8A9196]">Campus chapter</span>
            <span className="font-heading font-semibold text-sm sm:text-base text-[#EDE7DC]">DYPCOEI Pune</span>
          </div>
          <div className="p-5 flex flex-col justify-between gap-1.5">
            <span className="font-mono text-xs text-[#8A9196]">Technical focus</span>
            <span className="font-heading font-semibold text-sm sm:text-base text-[#5FA6AE]">Cloud architecture &amp; AI</span>
          </div>
        </div>

        {/* Distinction Notice */}
        <div className="p-4 rounded-[8px] border border-hairline bg-[#101317] text-xs text-[#9EA5A8] leading-relaxed">
          <strong className="font-medium text-[#EDE7DC]">Campus student community role:</strong> The AWS Student Builder Group at DYPCOEI is an independent student-led technical chapter for peer cloud education and student innovation, distinct from corporate AWS employment.
        </div>

        {/* In-Page Navigation Strip */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {[
            { id: 'all', label: 'All sections' },
            { id: 'timeline', label: 'Timeline' },
            { id: 'leadership', label: 'Leadership' },
            { id: 'team', label: 'Core team' },
            { id: 'events', label: 'Events' },
            { id: 'skills', label: 'Cloud skills' },
            { id: 'credentials', label: 'Credentials' },
            { id: 'impact', label: 'Impact' },
          ].map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 rounded-[8px] font-medium transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#E8913C] text-[#0A0C0E]'
                  : 'bg-[#101317] border border-hairline text-[#9EA5A8] hover:text-[#EDE7DC] hover:border-[#E8913C]/45'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ─── 2. THE PROGRESSION TIMELINE ─── */}
      {(activeTab === 'all' || activeTab === 'timeline') && (
        <section className="space-y-8">
          <div>
            <span className="label-mono label-amber block mb-1">Chronological evolution</span>
            <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-[#EDE7DC]">
              Progression timeline
            </h2>
            <p className="text-[#9EA5A8] text-xs sm:text-sm max-w-xl mt-2">
              From studying core cloud primitives to launching and structuring a five-division campus chapter.
            </p>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l border-[#EDE7DC]/15 space-y-6 max-w-4xl">
            {awsProgressionTimeline.map((item) => (
              <div key={item.id} className="relative">
                <div className={`absolute -left-[33px] sm:-left-[41px] top-6 w-8 h-8 rounded-[8px] border font-mono text-xs font-medium tabular-nums flex items-center justify-center ${
                  item.status === 'Ongoing'
                    ? 'bg-[#101317] border-[#E8913C] text-[#E8913C]'
                    : item.status === 'Completed'
                    ? 'bg-[#101317] border-[#5FA6AE]/60 text-[#5FA6AE]'
                    : 'bg-[#101317] border-hairline text-[#9EA5A8]'
                }`}>
                  {item.phase}
                </div>

                <div className="glass-card-aws p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs text-[#8A9196] tabular-nums">Phase {item.phase}</span>
                      <span className="text-[#8A9196]">·</span>
                      <span className="font-mono text-xs text-[#9EA5A8]">{item.period}</span>
                    </div>
                    <span className={`font-mono text-xs px-2 py-0.5 rounded-[4px] border ${
                      item.statusColor === 'amber'
                        ? 'bg-[#E8913C]/12 border-[#E8913C]/40 text-[#E8913C]'
                        : 'bg-[#161A20] border-hairline text-[#5FA6AE]'
                    }`}>
                      {item.statusBadge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-heading font-semibold text-lg text-[#EDE7DC]">
                      {item.title}
                    </h3>
                    <p className="font-medium text-xs sm:text-sm text-[#E8913C] mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>

                  <p className="text-[#9EA5A8] text-xs sm:text-sm leading-relaxed">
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
          <div>
            <span className="label-mono label-amber block mb-1">Charter &amp; governance</span>
            <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-[#EDE7DC]">
              Student Builder Group leadership
            </h2>
            <p className="text-[#9EA5A8] text-xs sm:text-sm max-w-2xl mt-2">
              Empowering peers through technical direction, hands-on workshops, and sustainable chapter governance.
            </p>
          </div>

          <div className="glass-card-aws p-6 sm:p-8 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-4">
                <span className="inline-block px-2.5 py-0.5 rounded-[4px] bg-[#161A20] border border-[#E8913C]/40 text-xs font-mono text-[#E8913C]">
                  {awsLeadershipInfo.role} · {awsLeadershipInfo.academicYear}
                </span>
                <h3 className="font-heading font-semibold text-2xl sm:text-3xl text-[#EDE7DC]">
                  Leading the community at DYPCOEI Pune
                </h3>
                <p className="text-[#9EA5A8] text-xs sm:text-sm leading-relaxed">
                  {awsLeadershipInfo.mission}
                </p>

                <div className="space-y-2.5 pt-2">
                  <h4 className="font-mono text-xs text-[#E8913C]">
                    Core leadership responsibilities
                  </h4>
                  <div className="space-y-2 text-xs text-[#EDE7DC]/85">
                    {awsLeadershipInfo.responsibilities.map((resp, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E8913C] mt-1.5 shrink-0" aria-hidden="true" />
                        <span>{resp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Faculty Advisory Column */}
              <div className="lg:col-span-4 p-5 rounded-[8px] bg-[#161A20] border border-hairline space-y-4">
                <div className="border-b border-hairline pb-3">
                  <h4 className="font-heading font-semibold text-xs text-[#EDE7DC]">Faculty advisory</h4>
                  <p className="font-mono text-xs text-[#8A9196]">Dept. of AI &amp; Data Science</p>
                </div>

                <div className="divide-y divide-[#EDE7DC]/10">
                  {awsLeadershipInfo.facultyAdvisors.map((fac) => (
                    <div key={fac.name} className="py-2.5 first:pt-0 last:pb-0">
                      <p className="font-heading font-medium text-[#EDE7DC] text-xs">{fac.name}</p>
                      <p className="font-mono text-xs text-[#E8913C] mt-0.5">{fac.title}</p>
                      <p className="font-mono text-xs text-[#8A9196]">{fac.dept}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 6 Strategic Pillars in Clean Hairline Grid */}
            <div className="pt-6 border-t border-hairline space-y-4">
              <span className="label-mono text-[#9EA5A8] block">
                Strategic community pillars
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-hairline rounded-[8px] overflow-hidden divide-y sm:divide-x divide-[#EDE7DC]/13 bg-[#0A0C0E]">
                {awsLeadershipInfo.pillars.map((pill, idx) => (
                  <div key={pill.title} className="p-5 space-y-2">
                    <span className="font-mono text-xs text-[#E8913C] tabular-nums block">0{idx + 1}</span>
                    <h4 className="font-heading font-semibold text-sm text-[#EDE7DC]">{pill.title}</h4>
                    <p className="text-[#9EA5A8] text-xs leading-relaxed">{pill.desc}</p>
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
          <div>
            <span className="label-mono label-amber block mb-1">Leadership structure</span>
            <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-[#EDE7DC]">
              Core team &amp; 5 functional divisions
            </h2>
            <p className="text-[#9EA5A8] text-xs sm:text-sm max-w-2xl mt-2">
              Organizational structure connecting chapter coordination across engineering, events, outreach, media, and documentation.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex justify-center">
              <div className="w-full max-w-xl glass-card-aws p-6">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
                  <div className="w-12 h-12 rounded-[8px] bg-[#E8913C] flex items-center justify-center shrink-0 p-2">
                    <AwsLogo white={false} className="w-full h-full" />
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <span className="inline-block px-2 py-0.5 rounded-[4px] bg-[#161A20] border border-[#E8913C]/40 text-[#E8913C] text-xs font-mono">
                      Student Builder Group Leader
                    </span>
                    <h3 className="font-heading font-semibold text-xl text-[#EDE7DC]">
                      Mohit Mundke
                    </h3>
                    <p className="font-mono text-xs text-[#9EA5A8]">
                      2nd Year · AI &amp; Data Science · DYPCOEI Pune
                    </p>
                    <p className="text-[#9EA5A8] text-xs leading-relaxed pt-1">
                      Directing community vision, coordinating the 5 functional divisions, liaising with faculty coordinators, and mentoring campus builders.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-px h-6 bg-[#EDE7DC]/20" aria-hidden="true" />
            </div>

            <div className="border border-hairline rounded-xl overflow-hidden divide-y divide-[#EDE7DC]/13 bg-[#101317]">
              {awsCoreTeamMembers.filter((m) => !m.isLeader).map((mem, idx) => (
                <div
                  key={mem.name}
                  className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
                >
                  <div className="md:col-span-4 flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#8A9196] tabular-nums">0{idx + 1}</span>
                    <div>
                      <span className="font-mono text-xs text-[#E8913C] block">{mem.position}</span>
                      <h4 className="font-heading font-semibold text-base text-[#EDE7DC] mt-0.5">{mem.name}</h4>
                    </div>
                  </div>
                  <div className="md:col-span-3 font-mono text-xs text-[#9EA5A8]">
                    {mem.academicYear}
                  </div>
                  <div className="md:col-span-5 text-xs text-[#9EA5A8] leading-relaxed">
                    {mem.responsibilities}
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
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="label-mono label-amber block mb-1">Campus activities</span>
              <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-[#EDE7DC]">
                Events &amp; initiatives
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {[
                { id: 'all', label: 'All initiatives' },
                { id: 'upcoming', label: 'Upcoming' },
                { id: 'planning', label: 'In planning' },
                { id: 'ongoing', label: 'Ongoing sprints' },
              ].map((f) => (
                <button
                  type="button"
                  key={f.id}
                  onClick={() => setEventFilter(f.id)}
                  className={`px-3 py-1.5 rounded-[8px] font-medium transition-colors cursor-pointer ${
                    eventFilter === f.id
                      ? 'bg-[#E8913C] text-[#0A0C0E]'
                      : 'bg-[#101317] border border-hairline text-[#9EA5A8] hover:text-[#EDE7DC]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredEvents.map((ev) => (
              <div
                key={ev.id}
                className="glass-card-aws p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#E8913C]">
                      {ev.category}
                    </span>
                    <span className="font-mono text-xs px-2 py-0.5 rounded-[4px] border border-hairline bg-[#161A20] text-[#EDE7DC]">
                      {ev.statusBadge}
                    </span>
                  </div>

                  <h3 className="font-heading font-semibold text-lg text-[#EDE7DC]">
                    {ev.title}
                  </h3>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono bg-[#161A20] p-3 rounded-[8px] border border-hairline">
                    <div>
                      <span className="text-[#8A9196] block">Timeline</span>
                      <span className="text-[#EDE7DC] mt-0.5 block">{ev.date}</span>
                    </div>
                    <div>
                      <span className="text-[#8A9196] block">Venue</span>
                      <span className="text-[#EDE7DC] mt-0.5 block">{ev.venue}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-[#9EA5A8]">
                    <p><strong className="font-medium text-[#EDE7DC]">Role:</strong> {ev.role}</p>
                    <p className="leading-relaxed">{ev.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {ev.keyTopics.map((top) => (
                      <span key={top} className="tech-tag-aws">{top}</span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-hairline flex items-center justify-between text-xs font-mono">
                  <span className="text-[#8A9196]">AY 2026–27 series</span>
                  <span className="text-[#E8913C]">{ev.linkText}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ─── 6. AWS SKILLS & TECHNICAL GROWTH ─── */}
      {(activeTab === 'all' || activeTab === 'skills') && (
        <section className="space-y-8">
          <div>
            <span className="label-mono label-amber block mb-1">Proficiency matrix</span>
            <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-[#EDE7DC]">
              AWS skills &amp; technical progression
            </h2>
            <p className="text-[#9EA5A8] text-xs sm:text-sm max-w-2xl mt-2">
              Separating conceptual foundations, hands-on service usage, and ongoing learning areas.
            </p>
          </div>

          <div className="space-y-6">
            <div className="glass-card-aws p-6 space-y-4">
              <div className="flex items-baseline justify-between gap-2 border-b border-hairline pb-3">
                <h3 className="font-heading font-semibold text-base text-[#EDE7DC]">Cloud computing foundations</h3>
                <p className="font-mono text-xs text-[#8A9196]">Architectural primitives</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 divide-y divide-[#EDE7DC]/10">
                {awsSkillsMatrix.cloudComputing.map((item) => (
                  <div key={item.name} className="py-3.5 space-y-1 border-b border-[#EDE7DC]/10">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-heading font-medium text-sm text-[#EDE7DC]">{item.name}</h4>
                      <span className="font-mono text-xs text-[#E8913C] shrink-0">{item.level}</span>
                    </div>
                    <p className="text-[#9EA5A8] text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card-aws p-6 space-y-4">
              <div className="flex items-baseline justify-between gap-2 border-b border-hairline pb-3">
                <h3 className="font-heading font-semibold text-base text-[#EDE7DC] inline-flex items-center gap-2">
                  <AwsLogo className="w-4 h-4" />
                  <span>AWS cloud services</span>
                </h3>
                <p className="font-mono text-xs text-[#8A9196]">Core primitives practiced</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 divide-y divide-[#EDE7DC]/10">
                {awsSkillsMatrix.cloudServices.map((srv) => (
                  <div key={srv.name} className="py-3.5 space-y-1 border-b border-[#EDE7DC]/10">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-heading font-medium text-sm text-[#EDE7DC]">{srv.name}</h4>
                      <span className="font-mono text-xs text-[#5FA6AE] shrink-0">{srv.level}</span>
                    </div>
                    <p className="text-[#9EA5A8] text-xs leading-relaxed">{srv.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card-aws p-6 space-y-4">
              <div className="flex items-baseline justify-between gap-2 border-b border-hairline pb-3">
                <h3 className="font-heading font-semibold text-base text-[#EDE7DC]">Development &amp; AI integration</h3>
                <p className="font-mono text-xs text-[#8A9196]">Languages &amp; application stack</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 divide-y divide-[#EDE7DC]/10">
                {awsSkillsMatrix.developmentAi.map((dev) => (
                  <div key={dev.name} className="py-3.5 space-y-1 border-b border-[#EDE7DC]/10">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-heading font-medium text-sm text-[#EDE7DC]">{dev.name}</h4>
                      <span className="font-mono text-xs text-[#E8913C] shrink-0">{dev.level}</span>
                    </div>
                    <p className="text-[#9EA5A8] text-xs leading-relaxed">{dev.desc}</p>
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
          <div>
            <span className="label-mono label-amber block mb-1">Verified credentials</span>
            <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-[#EDE7DC]">
              Certifications &amp; appointments
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {awsCredentialsData.map((cred) => (
              <div
                key={cred.id}
                className="glass-card-aws p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#8A9196]">{cred.date}</span>
                    <span className="font-mono text-xs px-2 py-0.5 rounded-[4px] bg-[#161A20] border border-[#E8913C]/35 text-[#E8913C]">
                      {cred.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-heading font-semibold text-base text-[#EDE7DC]">
                      {cred.title}
                    </h3>
                    <p className="font-mono text-xs text-[#E8913C] mt-1">
                      {cred.issuer}
                    </p>
                  </div>

                  <p className="text-[#9EA5A8] text-xs leading-relaxed">
                    {cred.desc}
                  </p>

                  {cred.image && (
                    <button
                      type="button"
                      onClick={() => setSelectedCertModal(cred)}
                      className="w-full relative rounded-[8px] overflow-hidden border border-hairline bg-[#0A0C0E] cursor-pointer aspect-[16/10] block"
                    >
                      <img
                        src={getImageSrc(cred.image)}
                        alt={cred.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  )}
                </div>

                <div className="pt-4 border-t border-hairline flex items-center justify-between text-xs font-mono">
                  {cred.image ? (
                    <button
                      type="button"
                      onClick={() => setSelectedCertModal(cred)}
                      className="text-[#E8913C] hover:text-[#EDE7DC] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <UiIcon name="search" className="w-4 h-4" />
                      <span>Inspect certificate</span>
                    </button>
                  ) : (
                    <span className="text-[#8A9196]">{cred.type}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ─── 8. COMMUNITY IMPACT ─── */}
      {(activeTab === 'all' || activeTab === 'impact') && (
        <section className="space-y-8">
          <div>
            <span className="label-mono label-amber block mb-1">Student contribution</span>
            <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-[#EDE7DC]">
              Building beyond coursework
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 border border-hairline rounded-xl overflow-hidden divide-y sm:divide-x divide-[#EDE7DC]/13 bg-[#101317]">
            {awsImpactHighlights.map((imp, idx) => (
              <div key={imp.title} className="p-6 space-y-2.5">
                <span className="font-mono text-xs text-[#E8913C] tabular-nums block">0{idx + 1}</span>
                <h3 className="font-heading font-semibold text-base text-[#EDE7DC]">
                  {imp.title}
                </h3>
                <p className="text-[#9EA5A8] text-xs sm:text-sm leading-relaxed">
                  {imp.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ─── 9. CONNECT BANNER ─── */}
      <section className="pt-2">
        <div className="glass-card-aws p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <span className="label-mono label-amber block">
              Join the builder community
            </span>
            <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-[#EDE7DC] tracking-tight">
              Collaborate or learn with the DYPCOEI AWS chapter
            </h2>
            <p className="text-[#9EA5A8] text-xs sm:text-sm leading-relaxed">
              Reach out if you are an engineering student at DYPCOEI exploring cloud fundamentals, or a speaker interested in mentoring student builders.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('/contact')}
              className="cta-aws px-5 py-2.5 text-xs sm:text-sm cursor-pointer"
            >
              <AwsLogo className="w-4 h-4" />
              <span>Get in touch</span>
              <UiIcon name="arrow-right" className="w-4 h-4" />
            </button>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-secondary px-5 py-2.5 text-xs sm:text-sm"
            >
              <span>LinkedIn</span>
              <UiIcon name="arrow-up-right" className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ─── CERTIFICATE LIGHTBOX MODAL ─── */}
      {selectedCertModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          onClick={() => setSelectedCertModal(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-xl border border-[#E8913C]/40 bg-[#101317] p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <AwsLogo className="w-4 h-4" />
                  <span className="font-mono text-xs text-[#E8913C]">
                    {selectedCertModal.issuer}
                  </span>
                </div>
                <h3 className="font-heading font-semibold text-lg sm:text-2xl text-[#EDE7DC] mt-1">
                  {selectedCertModal.title}
                </h3>
                <p className="font-mono text-xs text-[#9EA5A8] mt-1">
                  Issued to: <strong className="font-medium text-[#EDE7DC]">Mohit Mundke</strong> · {selectedCertModal.date}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCertModal(null)}
                className="w-9 h-9 rounded-[8px] bg-[#161A20] border border-hairline text-[#9EA5A8] hover:text-[#EDE7DC] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                aria-label="Close modal"
              >
                <UiIcon name="x" className="w-4 h-4" />
              </button>
            </div>

            {selectedCertModal.image && (
              <div className="rounded-[8px] overflow-hidden border border-hairline bg-[#0A0C0E]">
                <img
                  src={getImageSrc(selectedCertModal.image)}
                  alt={selectedCertModal.title}
                  decoding="async"
                  className="w-full h-auto object-contain max-h-[60vh] mx-auto"
                />
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <p className="text-xs text-[#9EA5A8]">
                Verified credential record from AWS Training &amp; Certification.
              </p>

              <div className="flex items-center gap-3">
                {selectedCertModal.image && (
                  <a
                    href={getDownloadImageSrc(selectedCertModal.image, selectedCertModal.downloadName)}
                    download={selectedCertModal.downloadName || 'certificate.jpg'}
                    target="_blank"
                    className="cta-aws px-4 py-2 text-xs"
                  >
                    <UiIcon name="download" className="w-4 h-4" />
                    <span>Download image</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedCertModal(null)}
                  className="cta-secondary px-4 py-2 text-xs cursor-pointer"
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
  const [trackFilter, setTrackFilter] = useState('all');

  const currentProject = projectsData[projectIndex] || projectsData[0];

  const graphicByProjectId = {
    focusnext: 'geometric-rings',
    savelq: 'architectural-lines',
    soilosync: 'waveform-grid',
    poromptwarr: 'concentric-arcs',
    'tv-girl-ascii': 'spectral-bars',
    'smart-inventory': 'architectural-lines',
    'cinematic-portal': 'concentric-arcs',
    portfolio: 'geometric-rings',
    'mohitmundke-profile': 'spectral-bars',
    promptwar: 'waveform-grid',
    'prompt-war': 'architectural-lines'
  };
  const tealGraphicIds = new Set(['savelq', 'soilosync', 'tv-girl-ascii', 'portfolio', 'promptwar']);
  const activeGraphic = graphicByProjectId[currentProject.id] || 'architectural-lines';
  const graphicColor = tealGraphicIds.has(currentProject.id) ? '#5FA6AE' : '#E8913C';
  const hasSeparateDemo = Boolean(
    currentProject.hasLiveDemo &&
    currentProject.liveUrl &&
    currentProject.liveUrl !== currentProject.githubUrl
  );

  const handlePrev = () => {
    setProjectIndex((prev) => (prev - 1 + projectsData.length) % projectsData.length);
  };
  const handleNext = () => {
    setProjectIndex((prev) => (prev + 1) % projectsData.length);
  };
  const handleInspectProject = (id) => {
    const idx = projectsData.findIndex((item) => item.id === id);
    if (idx !== -1) {
      setProjectIndex(idx);
      setProjectTab('overview');
      if (typeof window !== 'undefined' && window.scrollTo) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const trackTabs = [
    { id: 'all', label: `All (${projectsData.length})` },
    { id: 'deployed', label: 'Deployed & AI' },
    { id: 'creative', label: 'Graphics & systems' },
    { id: 'archive', label: 'Profile & sprint repos' }
  ];
  const filteredProjects = trackFilter === 'all'
    ? projectsData
    : projectsData.filter((p) => p.track === trackFilter);

  return (
    <div className="page-container max-w-6xl mx-auto px-4 py-12 space-y-12">
      <div className="border-b border-hairline pb-8 reveal">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="label-mono label-amber block mb-2">GitHub repositories &amp; case studies</span>
            <h1 className="font-heading font-semibold text-3xl sm:text-5xl text-[#EDE7DC] tracking-tight">
              Projects built
            </h1>
            <p className="text-[#9EA5A8] text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
              Complete index of all 9 public repositories on github.com/mohitmundke alongside deployed Vercel builds, systems experiments, and this obsidian portal.
            </p>
          </div>
          <a
            href={personalInfo.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-secondary px-4 py-2 text-xs shrink-0"
          >
            <UiIcon name="code" className="w-4 h-4" />
            <span>github.com/mohitmundke</span>
            <UiIcon name="arrow-up-right" className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-[#0E1115] border-b lg:border-b-0 lg:border-r border-hairline relative overflow-hidden">
            {/* Architectural Vector Schematic Backdrop */}
            <div className="absolute inset-0 opacity-30 pointer-events-none" aria-hidden="true">
              <DeckGraphicArtwork type={activeGraphic} color={graphicColor} />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono relative z-10">
              <span className="text-[#E8913C]">
                {currentProject.category}
              </span>
              <span className="text-[#8A9196] tabular-nums break-all">
                {currentProject.repo} · {currentProject.year} · PRJ-{String(projectIndex + 1).padStart(2, '0')}
              </span>
            </div>

            <div className="my-auto py-12 relative z-10 space-y-3 max-w-lg">
              <span className="font-mono text-xs text-[#5FA6AE] block">
                {currentProject.visualHighlight}
              </span>
              <h2 className="font-heading font-semibold text-2xl sm:text-4xl text-[#EDE7DC] tracking-tight leading-tight">
                {currentProject.name}
              </h2>
              <p className="text-sm text-[#9EA5A8] leading-relaxed">
                {currentProject.tagline}
              </p>
            </div>

            <div className="relative z-10 pt-4 border-t border-hairline flex flex-wrap gap-1.5">
              {currentProject.technologies.map((t) => (
                <span key={t} className="tech-tag">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#101317]">
            <div>
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-hairline">
                <span className="font-display font-semibold text-2xl text-[#E8913C] tabular-nums">
                  {String(projectIndex + 1).padStart(2, '0')} <span className="text-[#8A9196] text-base font-normal">/ {String(projectsData.length).padStart(2, '0')}</span>
                </span>
                <span className="font-mono text-xs text-[#8A9196]">
                  {currentProject.badge1}
                </span>
              </div>

              <h3 className="font-heading font-semibold text-xl text-[#EDE7DC] mb-4">
                {currentProject.name}
              </h3>

              <div className="flex gap-4 border-b border-hairline pb-2 mb-4 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setProjectTab('overview')}
                  className={`pb-1 transition-colors cursor-pointer ${
                    projectTab === 'overview'
                      ? 'text-[#EDE7DC] font-medium border-b-2 border-[#E8913C]'
                      : 'text-[#8A9196] hover:text-[#EDE7DC] border-b-2 border-transparent'
                  }`}
                >
                  Overview
                </button>
                <button
                  type="button"
                  onClick={() => setProjectTab('problem_solution')}
                  className={`pb-1 transition-colors cursor-pointer ${
                    projectTab === 'problem_solution'
                      ? 'text-[#EDE7DC] font-medium border-b-2 border-[#E8913C]'
                      : 'text-[#8A9196] hover:text-[#EDE7DC] border-b-2 border-transparent'
                  }`}
                >
                  Problem &amp; solution
                </button>
                <button
                  type="button"
                  onClick={() => setProjectTab('features')}
                  className={`pb-1 transition-colors cursor-pointer ${
                    projectTab === 'features'
                      ? 'text-[#EDE7DC] font-medium border-b-2 border-[#E8913C]'
                      : 'text-[#8A9196] hover:text-[#EDE7DC] border-b-2 border-transparent'
                  }`}
                >
                  Highlights
                </button>
              </div>

              {projectTab === 'overview' && (
                <div className="space-y-4 text-xs sm:text-sm text-[#9EA5A8] leading-relaxed mb-6">
                  <p>{currentProject.description}</p>
                  <div className="pt-3 border-t border-hairline space-y-1.5 text-xs">
                    <p><strong className="text-[#E8913C] font-mono">Purpose:</strong> {currentProject.purpose}</p>
                    <p><strong className="text-[#5FA6AE] font-mono">Users:</strong> {currentProject.targetUsers}</p>
                  </div>
                </div>
              )}

              {projectTab === 'problem_solution' && (
                <div className="space-y-4 text-xs sm:text-sm mb-6">
                  <div className="border-t border-hairline pt-3 text-[#9EA5A8]">
                    <strong className="text-[#E8913C] block mb-1 text-xs font-mono">Problem</strong>
                    <p className="text-xs leading-relaxed">{currentProject.problem}</p>
                  </div>
                  <div className="border-t border-hairline pt-3 text-[#9EA5A8]">
                    <strong className="text-[#5FA6AE] block mb-1 text-xs font-mono">Solution</strong>
                    <p className="text-xs leading-relaxed">{currentProject.solution}</p>
                  </div>
                </div>
              )}

              {projectTab === 'features' && (
                <div className="space-y-2.5 text-xs text-[#9EA5A8] mb-6">
                  {currentProject.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E8913C] mt-1.5 shrink-0" aria-hidden="true" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3 mb-6">
                {hasSeparateDemo && (
                  <a
                    href={currentProject.liveUrl}
                    target={currentProject.liveUrl.startsWith('#') ? undefined : '_blank'}
                    rel={currentProject.liveUrl.startsWith('#') ? undefined : 'noopener noreferrer'}
                    className="cta-primary px-5 py-2.5 text-xs"
                  >
                    <span>{currentProject.liveUrl.startsWith('/') || currentProject.liveUrl.startsWith('#') ? 'View project' : 'Live demo'}</span>
                    <UiIcon name="arrow-up-right" className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={currentProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${hasSeparateDemo ? 'cta-secondary' : 'cta-primary'} px-5 py-2.5 text-xs`}
                >
                  <UiIcon name="code" className="w-4 h-4" />
                  <span>GitHub repository</span>
                  {!hasSeparateDemo && <UiIcon name="arrow-up-right" className="w-4 h-4" />}
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-hairline flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={handlePrev}
                className="w-10 h-10 rounded-[8px] border border-hairline bg-[#161A20] flex items-center justify-center text-[#EDE7DC] hover:border-[#E8913C] hover:text-[#E8913C] transition-colors cursor-pointer"
                title="Previous project"
                aria-label="Previous project"
              >
                <UiIcon name="arrow-left" className="w-4 h-4" />
              </button>

              <div className="flex-1 h-1 bg-[#161A20] rounded-[4px] overflow-hidden">
                <div
                  className="h-full bg-[#E8913C] transition-[width] duration-300"
                  style={{
                    width: `${((projectIndex + 1) / projectsData.length) * 100}%`
                  }}
                />
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="w-10 h-10 rounded-[8px] border border-hairline bg-[#161A20] flex items-center justify-center text-[#EDE7DC] hover:border-[#E8913C] hover:text-[#E8913C] transition-colors cursor-pointer"
                title="Next project"
                aria-label="Next project"
              >
                <UiIcon name="arrow-right" className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="label-mono label-teal block mb-1.5">Repository ledger</span>
            <h2 className="font-heading font-semibold text-xl text-[#EDE7DC]">
              All repositories &amp; case studies
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {trackTabs.map((tab) => (
              <button
                type="button"
                key={tab.id}
                onClick={() => setTrackFilter(tab.id)}
                className={`px-3 py-1.5 rounded-[8px] border text-xs font-mono transition-colors cursor-pointer ${
                  trackFilter === tab.id
                    ? 'bg-[#161A20] border-[#E8913C] text-[#EDE7DC]'
                    : 'bg-[#101317] border-hairline text-[#8A9196] hover:text-[#EDE7DC]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-[#EDE7DC]/13 border border-hairline rounded-xl overflow-hidden">
          {filteredProjects.map((p) => {
            const globalIdx = projectsData.findIndex((item) => item.id === p.id);
            const showDemoLink = Boolean(p.hasLiveDemo && p.liveUrl && p.liveUrl !== p.githubUrl);
            const isActiveInShowcase = globalIdx === projectIndex;
            return (
              <div
                key={p.id}
                className={`p-6 flex flex-col justify-between gap-4 transition-colors ${
                  isActiveInShowcase ? 'bg-[#13171D]' : 'bg-[#101317] hover:bg-[#14181F]'
                }`}
              >
                <div className="space-y-3 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-[#E8913C] tabular-nums break-all">
                      {String(globalIdx + 1).padStart(2, '0')} · {p.repo}
                    </span>
                    <span className="text-[#8A9196] shrink-0">{p.year}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-[#EDE7DC] leading-snug">
                    {p.name}
                  </h3>
                  <p className="text-xs text-[#9EA5A8] leading-relaxed">{p.description}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {p.technologies.map((t) => (
                      <span key={t} className="tech-pill">{t}</span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => handleInspectProject(p.id)}
                    className="text-[#E8913C] hover:text-[#EDE7DC] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>{isActiveInShowcase ? 'Viewing case study' : 'Inspect case study'}</span>
                    <UiIcon name="arrow-up" className="w-3.5 h-3.5" />
                  </button>
                  <div className="flex items-center gap-3">
                    {showDemoLink && (
                      <a
                        href={p.liveUrl}
                        target={p.liveUrl.startsWith('#') ? undefined : '_blank'}
                        rel={p.liveUrl.startsWith('#') ? undefined : 'noopener noreferrer'}
                        className="text-[#5FA6AE] hover:text-[#EDE7DC] inline-flex items-center gap-1 transition-colors"
                      >
                        <span>Live</span>
                        <UiIcon name="arrow-up-right" className="w-3 h-3" />
                      </a>
                    )}
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#EDE7DC] hover:text-[#E8913C] inline-flex items-center gap-1 transition-colors"
                    >
                      <span>GitHub</span>
                      <UiIcon name="arrow-up-right" className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}

          {filteredProjects.length % 2 === 1 && (
            <div className="p-6 bg-[#101317] flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#5FA6AE]">github.com/mohitmundke</span>
                  <span className="text-[#8A9196]">9 public repos</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-[#EDE7DC]">
                  Explore complete GitHub account
                </h3>
                <p className="text-xs text-[#9EA5A8] leading-relaxed">
                  Browse commit history, raw READMEs, FastAPI/Apps Script templates, C/C++ Makefiles, and release branches directly on GitHub.
                </p>
              </div>
              <div className="pt-3 border-t border-hairline flex items-center justify-between text-xs font-mono">
                <a
                  href="https://github.com/mohitmundke?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E8913C] hover:text-[#EDE7DC] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Open repositories tab</span>
                  <UiIcon name="arrow-up-right" className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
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
    <div className="page-container max-w-6xl mx-auto px-4 py-12 space-y-16">
      {/* ─── 1. PAGE HEADER ─── */}
      <div className="border-b border-hairline pb-8 reveal">
        <span className="label-mono label-amber block mb-2">Academic pathway</span>
        <h1 className="font-heading font-semibold text-3xl sm:text-5xl text-[#EDE7DC] tracking-tight">
          Education timeline
        </h1>
        <p className="text-[#9EA5A8] text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
          From foundational schooling in Dharangaon to undergraduate Computer Science (AI &amp; Data Science) in Pune.
        </p>
      </div>

      {/* ─── 2. MAIN VERTICAL TIMELINE CONTAINER ─── */}
      <div ref={containerRef} className="relative max-w-5xl mx-auto py-8">
        <div
          ref={spineRef}
          className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10 pointer-events-none w-[2px]"
          style={{
            top: '32px',
            bottom: '32px',
            minHeight: '200px',
          }}
        >
          <div className="timeline-track-base" style={{ top: 0, bottom: 0, height: '100%' }} />
          <div
            ref={activeLineRef}
            className="timeline-track-active"
            style={{ transform: 'scaleY(0)' }}
          />
        </div>

        {/* MILESTONE ITEMS CONTAINER */}
        <div className="relative z-20 space-y-12 md:space-y-20">
          {educationMilestones.map((edu) => {
            const isLeft = edu.position === 'left';

            return (
              <div
                key={edu.id}
                className="education-milestone-item relative flex flex-col md:flex-row items-start"
              >
                <div className="timeline-node-wrap left-6 md:left-1/2">
                  <div
                    className="timeline-node-circle"
                    title={`${edu.num}: ${edu.institution}`}
                  >
                    {edu.num}
                  </div>
                </div>

                {/* Desktop Hairline Connector */}
                <div
                  className={`hidden md:block absolute top-8 h-px bg-[#EDE7DC]/15 pointer-events-none ${
                    isLeft
                      ? 'right-1/2 mr-[20px] w-8 lg:w-10'
                      : 'left-1/2 ml-[20px] w-8 lg:w-10'
                  }`}
                />

                {/* Education Card */}
                <div
                  className={`w-full pl-16 md:pl-0 md:w-[calc(50%-48px)] timeline-card-wrapper ${
                    isLeft ? 'md:mr-auto text-left timeline-card-left' : 'md:ml-auto text-left timeline-card-right'
                  }`}
                >
                  <div className="timeline-card-glass p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-hairline">
                      <div className="flex items-center gap-2 text-xs font-mono">
                        <span className="text-[#E8913C] font-medium tabular-nums">
                          {edu.num}
                        </span>
                        <span className="text-[#8A9196]">/</span>
                        <span className="text-[#9EA5A8]">
                          {edu.label}
                        </span>
                      </div>

                      {edu.isCurrent ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] bg-[#161A20] border border-[#E8913C]/40 text-[#E8913C] text-xs font-mono tabular-nums">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E8913C]" aria-hidden="true" />
                          <span>{edu.period}</span>
                        </span>
                      ) : (
                        <span className="font-mono text-xs text-[#9EA5A8] tabular-nums">
                          {edu.period}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1.5 mb-3">
                      <h2 className="font-heading font-semibold text-lg text-[#EDE7DC]">
                        {edu.institution}
                      </h2>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <p className="font-medium text-xs sm:text-sm text-[#5FA6AE]">
                          {edu.program}
                        </p>
                        {!edu.isCurrent && edu.highlight && (
                          <span className="font-mono text-xs px-2 py-0.5 rounded-[4px] bg-[#161A20] border border-hairline text-[#E8913C] tabular-nums">
                            {edu.highlight}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-[#9EA5A8] text-xs sm:text-sm leading-relaxed mb-4">
                      {edu.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-hairline">
                      {edu.tags.map((tag) => (
                        <span key={tag} className="tech-tag">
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

      {/* ─── 3. LEARNING APPROACH SECTION ─── */}
      <div className="max-w-4xl mx-auto pt-4 reveal">
        <div className="glass-card p-6 sm:p-10 space-y-6">
          <div className="border-b border-hairline pb-6">
            <blockquote className="font-display font-medium text-lg sm:text-2xl text-[#EDE7DC] max-w-2xl leading-relaxed">
              &ldquo;Education is not the learning of facts, but the training of the mind to think.&rdquo;
            </blockquote>
            <p className="font-mono text-xs text-[#E8913C] mt-3">
              Albert Einstein
            </p>
          </div>

          <div className="space-y-4">
            <span className="label-mono label-teal block">
              Learning philosophy
            </span>
            <p className="text-[#9EA5A8] text-xs sm:text-sm leading-relaxed">
              Real engineering capability comes from pairing academic mathematics and algorithms with daily programming practice, small working prototypes, and open peer discussions.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-3 text-xs">
              <div className="border-t border-hairline pt-3 space-y-1">
                <p className="font-medium text-[#E8913C] font-mono">01 · Foundational theory</p>
                <p className="text-[#9EA5A8] leading-relaxed">Building steady grounding in discrete mathematics, data structures, and computing systems.</p>
              </div>
              <div className="border-t border-hairline pt-3 space-y-1">
                <p className="font-medium text-[#5FA6AE] font-mono">02 · Applied engineering</p>
                <p className="text-[#9EA5A8] leading-relaxed">Translating classroom concepts into deployed web interfaces and telemetry projects.</p>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigateTo('/achievements')}
              className="cta-primary px-6 py-2.5 text-xs cursor-pointer"
            >
              <span>Explore achievements</span>
              <UiIcon name="arrow-right" className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigateTo('/projects')}
              className="cta-secondary px-6 py-2.5 text-xs cursor-pointer"
            >
              <span>View projects</span>
              <UiIcon name="arrow-right" className="w-4 h-4" />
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
    <div className="page-container max-w-6xl mx-auto px-4 py-12 space-y-14">
      {/* ── Header ── */}
      <div className="border-b border-hairline pb-8 reveal">
        <span className="label-mono label-amber block mb-2">Credentials &amp; honors</span>
        <h1 className="font-heading font-semibold text-3xl sm:text-5xl text-[#EDE7DC] tracking-tight">
          Achievements &amp; milestones
        </h1>
        <p className="text-[#9EA5A8] text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
          Verified certifications, Google Student Ambassador recognitions, AWS cloud leadership, and campus community initiatives.
        </p>
      </div>

      {/* ── Featured AWS Leadership Banner ── */}
      <div className="glass-card-aws p-6 sm:p-8 reveal">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[4px] bg-[#161A20] border border-[#E8913C]/35 font-mono text-xs text-[#E8913C]">
              <AwsLogo className="w-4 h-4 inline-block" />
              <span>AWS Student Builder Group · Campus chapter</span>
            </div>
            <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-[#EDE7DC] tracking-tight">
              Leading the AWS Student Builder Group at DYPCOEI Pune (AY 2026–27)
            </h2>
            <p className="text-[#9EA5A8] text-xs sm:text-sm leading-relaxed">
              Directing the student technical chapter under Department of AI &amp; Data Science alongside 5 functional leads in Events, Marketing, Technical, Multimedia, and Documentation.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="tech-tag-aws inline-flex items-center gap-1.5">
                <AwsLogo className="w-3.5 h-3.5" />
                <span>Student Builder Group Leader</span>
              </span>
              <span className="tech-tag-aws">AWS ML &amp; AI credential</span>
              <span className="tech-tag-aws">5 specialized divisions</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('/aws-journey')}
            className="cta-aws px-5 py-3 text-xs sm:text-sm shrink-0 cursor-pointer"
          >
            <AwsLogo className="w-4 h-4 shrink-0" />
            <span>Explore AWS journey</span>
            <UiIcon name="arrow-right" className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Stats Summary Strip (Numbers & Labels Only) ── */}
      <div className="space-y-4">
        <h2 className="font-heading font-semibold text-lg text-[#EDE7DC]">Summary across milestones</h2>
        <div className="grid grid-cols-2 lg:grid-cols-5 border border-hairline rounded-xl overflow-hidden divide-y lg:divide-y-0 sm:divide-x divide-[#EDE7DC]/13 bg-[#101317]">
          {statsData.map((stat, idx) => (
            <button
              type="button"
              key={stat.label}
              onClick={() => stat.route && navigateTo(stat.route)}
              className={`p-5 text-left flex flex-col justify-between gap-1.5 hover:bg-[#161A20] transition-colors cursor-pointer ${
                idx === 4 ? 'col-span-2 lg:col-span-1' : ''
              }`}
            >
              <span className={`font-mono text-xs ${stat.isAws ? 'text-[#E8913C]' : 'text-[#8A9196]'}`}>
                {stat.label}
              </span>
              <span className={`font-display font-semibold text-2xl tabular-nums ${
                stat.isAws ? 'text-[#E8913C]' : 'text-[#EDE7DC]'
              }`}>
                {stat.value}
              </span>
              <p className="font-mono text-xs text-[#9EA5A8]">{stat.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* ── Category Filter Tabs & Grid ── */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-heading font-semibold text-xl text-[#EDE7DC]">
            Verified certifications &amp; leadership records
          </h2>
          <span className="font-mono text-xs text-[#8A9196] tabular-nums">
            Showing {filteredAchievements.length} of {achievementsData.length} entries
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 pb-2">
          {[
            { id: 'all', label: 'All milestones', count: countAll, isAws: false },
            { id: 'aws', label: 'AWS & cloud', count: countAws, isAws: true },
            { id: 'google', label: 'Google & AI', count: countGoogle, isAws: false },
            { id: 'certifications', label: 'Certifications', count: countCerts, isAws: false },
            { id: 'leadership', label: 'Leadership', count: countLead, isAws: false },
          ].map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`px-3.5 py-2 rounded-[8px] text-xs font-medium transition-colors inline-flex items-center gap-2 cursor-pointer ${
                activeCategory === tab.id
                  ? 'bg-[#E8913C] text-[#0A0C0E]'
                  : 'bg-[#101317] hover:bg-[#161A20] text-[#9EA5A8] hover:text-[#EDE7DC] border border-hairline'
              }`}
            >
              {tab.isAws && <AwsLogo className="w-3.5 h-3.5" white={activeCategory !== 'aws'} />}
              <span>{tab.label}</span>
              <span className="font-mono text-xs opacity-75 tabular-nums">{tab.count}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredAchievements.map((ach) => (
            <div
              key={ach.title}
              className={`p-6 flex flex-col justify-between gap-4 ${
                ach.isAws ? 'glass-card-aws' : 'glass-card'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[#8A9196] tabular-nums">{ach.year}</span>
                  <span className={`px-2 py-0.5 rounded-[4px] border ${
                    ach.isAws
                      ? 'bg-[#161A20] border-[#E8913C]/35 text-[#E8913C]'
                      : 'bg-[#161A20] border-hairline text-[#9EA5A8]'
                  }`}>
                    {ach.type}
                  </span>
                </div>

                <div>
                  <h3 className="font-heading font-semibold text-base sm:text-lg text-[#EDE7DC]">
                    {ach.title}
                  </h3>
                  <p className={`text-xs font-medium mt-1 inline-flex items-center gap-1.5 ${
                    ach.isAws ? 'text-[#E8913C]' : 'text-[#5FA6AE]'
                  }`}>
                    {ach.isAws && <AwsLogo className="w-3.5 h-3.5" />}
                    <span>{ach.issuer}</span>
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[#9EA5A8] leading-relaxed">
                  {ach.desc}
                </p>

                {ach.highlights && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {ach.highlights.map(h => (
                      <span
                        key={h}
                        className={ach.isAws ? 'tech-tag-aws' : 'tech-tag'}
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-3 pt-2">
                <div className="pt-3 border-t border-hairline flex items-center justify-between text-xs font-mono">
                  <span className={ach.isAws ? 'text-[#E8913C]' : 'text-[#5FA6AE]'}>
                    {ach.badgeText || 'Verified'}
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    {ach.hasCertificate && (
                      <button
                        type="button"
                        onClick={() => setSelectedCertificate(ach)}
                        className="text-[#E8913C] hover:underline cursor-pointer"
                      >
                        View certificate
                      </button>
                    )}
                    {ach.ctaLink && (
                      <button
                        type="button"
                        onClick={() => navigateTo(ach.ctaLink)}
                        className="text-[#EDE7DC] hover:text-[#E8913C] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>{ach.ctaText || 'Open'}</span>
                        <UiIcon name="arrow-right" className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Certificate Lightbox Modal ── */}
      {selectedCertificate && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="bg-[#101317] border border-[#E8913C]/40 rounded-xl max-w-2xl w-full p-6 space-y-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[8px] bg-[#161A20] border border-[#E8913C]/30 flex items-center justify-center p-2">
                  <AwsLogo className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-[#EDE7DC] text-base sm:text-lg">
                    {selectedCertificate.title}
                  </h3>
                  <p className="text-xs text-[#E8913C] font-mono">
                    {selectedCertificate.issuer} · Verified credential
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCertificate(null)}
                className="w-8 h-8 rounded-[8px] bg-[#161A20] border border-hairline flex items-center justify-center text-[#9EA5A8] hover:text-[#EDE7DC] transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <UiIcon name="x" className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-[8px] overflow-hidden border border-hairline bg-[#0A0C0E] flex items-center justify-center p-2">
              <img
                src={getImageSrc(selectedCertificate.certificateImage || selectedCertificate.image)}
                alt={selectedCertificate.title}
                decoding="async"
                className="w-full h-auto max-h-[60vh] object-contain rounded-[4px]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <p className="text-xs text-[#9EA5A8]">
                AWS Training &amp; Certification record issued to Mohit Mundke.
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCertificate(null);
                    navigateTo('/gallery');
                  }}
                  className="cta-secondary px-4 py-2 text-xs cursor-pointer"
                >
                  <span>Inspect in gallery</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCertificate(null);
                    navigateTo('/aws-journey');
                  }}
                  className="cta-aws px-4 py-2 text-xs cursor-pointer"
                >
                  <AwsLogo className="w-3.5 h-3.5" />
                  <span>AWS Journey</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Navigation CTA ── */}
      <div className="pt-4 flex flex-wrap gap-3 reveal">
        <button
          type="button"
          onClick={() => navigateTo('/aws-journey')}
          className="cta-aws px-6 py-2.5 text-xs cursor-pointer"
        >
          <AwsLogo className="w-4 h-4" />
          <span>Explore AWS journey</span>
          <UiIcon name="arrow-right" className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => navigateTo('/gallery')}
          className="cta-primary px-6 py-2.5 text-xs cursor-pointer"
        >
          <span>Open gallery</span>
          <UiIcon name="arrow-right" className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => navigateTo('/contact')}
          className="cta-secondary px-6 py-2.5 text-xs cursor-pointer"
        >
          <span>Contact</span>
          <UiIcon name="arrow-right" className="w-4 h-4" />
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
      <div className="page-container max-w-6xl mx-auto px-4 py-12 space-y-14">
        {/* ─── 1. PAGE HEADER ─── */}
        <div className="border-b border-hairline pb-8 reveal">
          <span className="label-mono label-amber block mb-2">Journey in moments</span>
          <h1 className="font-heading font-semibold text-3xl sm:text-5xl text-[#EDE7DC] tracking-tight">
            Moments &amp; gallery
          </h1>
          <p className="text-[#9EA5A8] text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
            Visual archive of certifications, competitions, campus workshops, and community milestones.
          </p>
        </div>

        {/* ─── 2. CATEGORY FILTER TABS ─── */}
        <div className="flex flex-wrap items-center gap-2">
          {galleryCategories.map((cat) => {
            const isActive = activeFilter === cat.id;
            const count = cat.id === 'all'
              ? galleryData.length
              : galleryData.filter(i => i.category === cat.id).length;

            return (
              <button
                type="button"
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-3.5 py-2 rounded-[8px] text-xs font-medium transition-colors inline-flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-[#E8913C] text-[#0A0C0E]'
                    : 'bg-[#101317] border border-hairline text-[#9EA5A8] hover:text-[#EDE7DC] hover:border-[#E8913C]/45'
                }`}
              >
                <span>{cat.label}</span>
                <span className="font-mono text-xs opacity-75 tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>

        {/* ─── 3. GALLERY CARDS ─── */}
        <div className="space-y-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={`p-6 sm:p-8 ${item.isAws ? 'glass-card-aws' : 'glass-card'}`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* LEFT COLUMN: IMAGE SHOWCASE */}
                <div className="lg:col-span-6 flex flex-col">
                  <div
                    onClick={() => openLightbox(item, 0)}
                    className="w-full relative rounded-[8px] overflow-hidden border border-hairline bg-[#0A0C0E] group/img cursor-pointer select-none"
                    title="View high resolution image"
                  >
                    <img
                      src={getImageSrc(item.image)}
                      alt={item.imageAlt || item.title}
                      loading="lazy"
                      decoding="async"
                      onClick={() => openLightbox(item, 0)}
                      className="w-full h-auto object-contain block"
                    />

                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        openLightbox(item, 0);
                      }}
                      className="absolute inset-0 bg-black/55 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-end justify-between p-4 cursor-pointer"
                    >
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openLightbox(item, 0);
                        }}
                        className="font-mono text-xs text-[#0A0C0E] font-medium inline-flex items-center gap-1.5 bg-[#E8913C] px-3 py-1.5 rounded-[6px] cursor-pointer"
                      >
                        <UiIcon name="search" className="w-3.5 h-3.5" />
                        <span>Expand</span>
                      </button>
                      <span className="font-mono text-xs text-[#EDE7DC] bg-[#101317]/90 border border-hairline px-2.5 py-1 rounded-[4px] tabular-nums">
                        {item.galleryImages ? `${item.galleryImages.length} photos` : 'Verified record'}
                      </span>
                    </div>
                  </div>

                  {/* Multi-Image Thumbnails */}
                  {item.galleryImages && item.galleryImages.length > 1 && (
                    <div className="w-full mt-3 space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono text-[#9EA5A8]">
                        <span className="text-[#5FA6AE]">
                          {item.galleryImages.length} event photos
                        </span>
                        <span className="text-[#8A9196]">Select photo</span>
                      </div>
                      <div className="grid grid-cols-5 gap-2">
                        {item.galleryImages.map((gImg, idx) => (
                          <button
                            type="button"
                            key={idx}
                            onClick={() => openLightbox(item, idx)}
                            className="relative rounded-[6px] overflow-hidden border border-hairline bg-[#161A20] aspect-square hover:border-[#E8913C] transition-colors cursor-pointer"
                            title={gImg.title}
                          >
                            <img src={getImageSrc(gImg.url)} alt={gImg.title} loading="lazy" decoding="async" className="w-full h-full object-cover pointer-events-none" />
                            <span className="absolute bottom-0.5 right-1 text-[10px] font-mono text-[#EDE7DC] bg-[#0A0C0E]/85 px-1 rounded-[2px] tabular-nums">
                              {idx + 1}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <p className="font-mono text-xs text-[#8A9196] mt-3">
                    Click image to inspect at full resolution
                  </p>
                </div>

                {/* RIGHT COLUMN: METADATA & STORY */}
                <div className="lg:col-span-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] border text-xs font-mono ${
                        item.isAws
                          ? 'bg-[#161A20] border-[#E8913C]/40 text-[#E8913C]'
                          : 'bg-[#161A20] border-hairline text-[#EDE7DC]'
                      }`}>
                        {item.isAws && <AwsLogo className="w-3.5 h-3.5" />}
                        <span>{item.categoryBadge}</span>
                      </span>
                      {item.specialBadge && (
                        <span className="px-2.5 py-0.5 rounded-[4px] bg-[#161A20] border border-hairline text-[#5FA6AE] text-xs font-mono">
                          {item.specialBadge}
                        </span>
                      )}
                      {item.secondaryBadge && (
                        <span className="px-2.5 py-0.5 rounded-[4px] bg-[#161A20] border border-hairline text-[#E8913C] text-xs font-mono">
                          {item.secondaryBadge}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {item.gidBadge && (
                        <span className="font-mono text-xs px-2 py-0.5 rounded-[4px] bg-[#161A20] border border-hairline text-[#5FA6AE] tabular-nums">
                          {item.gidBadge}
                        </span>
                      )}
                      <span className="font-mono text-xs text-[#8A9196] tabular-nums">
                        {item.date}
                      </span>
                    </div>
                  </div>

                  <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-[#EDE7DC] tracking-tight leading-snug">
                    {item.title}
                  </h2>

                  <div className="divide-y divide-[#EDE7DC]/10 border-t border-b border-hairline text-xs">
                    <div className="py-2.5 flex items-baseline gap-4">
                      <span className="font-mono text-[#8A9196] w-24 shrink-0">Organization</span>
                      <span className="text-[#EDE7DC]">{item.organization}</span>
                    </div>
                    {item.role && (
                      <div className="py-2.5 flex items-baseline gap-4">
                        <span className="font-mono text-[#8A9196] w-24 shrink-0">Role</span>
                        <span className="text-[#E8913C] font-mono">{item.role}</span>
                      </div>
                    )}
                    {item.institution && (
                      <div className="py-2.5 flex items-baseline gap-4">
                        <span className="font-mono text-[#8A9196] w-24 shrink-0">Institution</span>
                        <span className="text-[#EDE7DC]">{item.institution}</span>
                      </div>
                    )}
                    {item.issuedTo && (
                      <div className="py-2.5 flex items-baseline gap-4">
                        <span className="font-mono text-[#8A9196] w-24 shrink-0">Issued to</span>
                        <span className="text-[#EDE7DC] font-mono">{item.issuedTo}</span>
                      </div>
                    )}
                    {item.association && (
                      <div className="py-2.5 flex items-baseline gap-4">
                        <span className="font-mono text-[#8A9196] w-24 shrink-0">Association</span>
                        <span className="text-[#5FA6AE] font-mono">{item.association}</span>
                      </div>
                    )}
                    {item.sessionType && (
                      <div className="py-2.5 flex items-baseline gap-4">
                        <span className="font-mono text-[#8A9196] w-24 shrink-0">Format</span>
                        <span className="text-[#EDE7DC] font-mono">{item.sessionType}</span>
                      </div>
                    )}
                    {item.shortDescription && (
                      <div className="py-2.5 flex items-baseline gap-4">
                        <span className="font-mono text-[#8A9196] w-24 shrink-0">Summary</span>
                        <span className="text-[#9EA5A8] leading-relaxed">{item.shortDescription}</span>
                      </div>
                    )}
                    {item.highlightsList && (
                      <div className="py-2.5 space-y-2">
                        <span className="font-mono text-[#8A9196] block">Highlights</span>
                        <div className="flex flex-wrap gap-1.5">
                          {item.highlightsList.map((h) => (
                            <span key={h} className="tech-tag">
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {item.scoreDetails && (
                      <div className="py-2.5 flex flex-wrap items-center gap-2 font-mono">
                        <span className="text-[#8A9196] w-24 shrink-0">Scores</span>
                        <span className="px-2 py-0.5 rounded-[4px] bg-[#161A20] border border-[#E8913C]/40 text-[#E8913C] tabular-nums">
                          {item.scoreDetails.consolidated}
                        </span>
                        <span className="px-2 py-0.5 rounded-[4px] bg-[#161A20] border border-hairline text-[#EDE7DC] tabular-nums">
                          Assignments: {item.scoreDetails.assignments}
                        </span>
                        <span className="px-2 py-0.5 rounded-[4px] bg-[#161A20] border border-hairline text-[#9EA5A8] tabular-nums">
                          Exam: {item.scoreDetails.proctoredExam}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-4 rounded-[8px] bg-[#0A0C0E] border border-hairline">
                    <span className="font-mono text-xs text-[#E8913C] block mb-2">
                      Notes
                    </span>
                    <div className="text-xs sm:text-sm text-[#9EA5A8] leading-relaxed whitespace-pre-line">
                      {item.caption}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openLightbox(item, 0);
                      }}
                      className="cta-primary px-5 py-2.5 text-xs cursor-pointer"
                    >
                      <span>{item.actionButtonText || 'View full image'}</span>
                      <UiIcon name="arrow-up-right" className="w-4 h-4" />
                    </button>
                    <a
                      href={getDownloadImageSrc(item.image, item.downloadName)}
                      download={item.downloadName || `${item.id}.jpg`}
                      className="cta-secondary px-5 py-2.5 text-xs"
                    >
                      <UiIcon name="download" className="w-4 h-4" />
                      <span>{item.categoryBadge === 'Certification' ? 'Download certificate' : 'Download image'}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 flex flex-wrap gap-3 reveal">
          <button
            type="button"
            onClick={() => navigateTo('/contact')}
            className="cta-primary px-6 py-2.5 text-xs cursor-pointer"
          >
            <UiIcon name="mail" className="w-4 h-4" />
            <span>Get in touch</span>
            <UiIcon name="arrow-right" className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => navigateTo('/achievements')}
            className="cta-secondary px-6 py-2.5 text-xs cursor-pointer"
          >
            <UiIcon name="arrow-left" className="w-4 h-4" />
            <span>Back to achievements</span>
          </button>
        </div>
      </div>

      {/* ─── 5. FULL SCREEN LIGHTBOX MODAL ─── */}
      {selectedImage && (
        typeof ReactDOM !== 'undefined' && ReactDOM.createPortal ? ReactDOM.createPortal(
          <div
            id="gallery-lightbox-modal"
            className="fixed inset-0 z-[999999] flex flex-col justify-between items-center bg-[#0A0C0E]/95 backdrop-blur-xl select-none p-3 sm:p-5"
            style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, width: '100vw', height: '100vh', zIndex: 999999 }}
            onClick={closeLightbox}
          >
            <div
              className="w-full max-w-6xl flex items-center justify-between px-4 sm:px-6 py-3 bg-[#101317] border border-hairline z-20 gap-3 rounded-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="px-2.5 py-0.5 rounded-[4px] bg-[#161A20] border border-hairline text-[#E8913C] text-xs font-mono shrink-0">
                  {selectedImage.categoryBadge || 'Gallery'}
                </span>
                <div className="flex flex-col min-w-0">
                  <h3 className="font-heading font-semibold text-xs sm:text-sm text-[#EDE7DC] truncate">
                    {currentTitle}
                  </h3>
                  <span className="font-mono text-xs text-[#8A9196] truncate tabular-nums">
                    {hasMultiple ? `Photo ${activeImageIndex + 1} of ${selectedImage.galleryImages.length} · ` : ''}{selectedImage.organization || selectedImage.date}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoomLevel(prev => Math.min(prev + 0.25, 2.5))}
                  className="hidden sm:flex w-9 h-9 rounded-[8px] bg-[#161A20] border border-hairline text-[#EDE7DC] hover:border-[#E8913C] items-center justify-center text-xs font-mono transition-colors cursor-pointer"
                  title="Zoom in"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => setZoomLevel(prev => Math.max(prev - 0.25, 0.75))}
                  className="hidden sm:flex w-9 h-9 rounded-[8px] bg-[#161A20] border border-hairline text-[#EDE7DC] hover:border-[#E8913C] items-center justify-center text-xs font-mono transition-colors cursor-pointer"
                  title="Zoom out"
                >
                  -
                </button>
                {zoomLevel !== 1 && (
                  <button
                    type="button"
                    onClick={() => setZoomLevel(1)}
                    className="hidden sm:flex px-2.5 h-9 rounded-[8px] bg-[#161A20] border border-hairline text-[#E8913C] items-center justify-center text-xs font-mono tabular-nums cursor-pointer"
                    title="Reset zoom"
                  >
                    {Math.round(zoomLevel * 100)}%
                  </button>
                )}
                <a
                  href={getDownloadImageSrc(currentUrl, selectedImage.downloadName)}
                  download={selectedImage.downloadName || `${selectedImage.id}.jpg`}
                  className="w-9 h-9 rounded-[8px] bg-[#161A20] border border-hairline text-[#EDE7DC] hover:border-[#E8913C] flex items-center justify-center transition-colors cursor-pointer"
                  title="Download image"
                  onClick={(e) => e.stopPropagation()}
                >
                  <UiIcon name="download" className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="w-9 h-9 rounded-[8px] bg-[#161A20] border border-[#E8913C]/40 text-[#EDE7DC] hover:bg-[#E8913C] hover:text-[#0A0C0E] flex items-center justify-center transition-colors cursor-pointer"
                  title="Close preview (ESC)"
                  aria-label="Close preview"
                >
                  <UiIcon name="x" className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 w-full flex items-center justify-center p-2 sm:p-4 relative overflow-hidden">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-2 sm:left-6 z-30 w-10 h-10 rounded-[8px] bg-[#101317]/90 border border-hairline hover:border-[#E8913C] text-[#EDE7DC] flex items-center justify-center transition-colors cursor-pointer"
                title="Previous image"
                aria-label="Previous image"
              >
                <UiIcon name="arrow-left" className="w-4 h-4" />
              </button>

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
                  className="w-auto h-auto object-contain rounded-[8px] border border-hairline select-none"
                />
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-2 sm:right-6 z-30 w-10 h-10 rounded-[8px] bg-[#101317]/90 border border-hairline hover:border-[#E8913C] text-[#EDE7DC] flex items-center justify-center transition-colors cursor-pointer"
                title="Next image"
                aria-label="Next image"
              >
                <UiIcon name="arrow-right" className="w-4 h-4" />
              </button>
            </div>

            <div
              className="w-full max-w-6xl px-4 sm:px-6 py-3 bg-[#101317] border border-hairline flex flex-col sm:flex-row items-center justify-between gap-2.5 z-20 text-xs font-mono rounded-xl"
              onClick={(e) => e.stopPropagation()}
            >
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
                      className={`relative rounded-[6px] overflow-hidden border h-10 w-14 flex-shrink-0 cursor-pointer transition-opacity ${
                        activeImageIndex === idx
                          ? 'border-[#E8913C] opacity-100'
                          : 'border-hairline opacity-55 hover:opacity-100'
                      }`}
                      title={gImg.title}
                    >
                      <img src={getImageSrc(gImg.url)} alt={gImg.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-[#EDE7DC] text-xs truncate">
                  {selectedImage.title}
                </div>
              )}

              <div className="flex items-center gap-3 text-xs text-[#8A9196] shrink-0">
                <span className="hidden sm:inline">Arrow keys to navigate · ESC to close</span>
                <span className="sm:hidden">ESC or tap outside to close</span>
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
  const [contactDeliveryProvider, setContactDeliveryProvider] = useState('');
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '', subject: '' });
  const [contactSending, setContactSending] = useState(false);
  const [contactError, setContactError] = useState('');

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;

    setContactSending(true);
    setContactError('');
    setContactDeliveryProvider('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: contactForm.name,
          email: contactForm.email,
          subject: contactForm.subject || 'Portfolio Inquiry',
          message: contactForm.message
        })
      });

      const data = await res.json().catch(() => null);
      if (res.ok && data && data.ok === true) {
        setContactSending(false);
        setContactDeliveryProvider(data.provider || 'direct-api');
        setContactSubmitted(true);
        setContactForm({ name: '', email: '', message: '', subject: '' });
      } else {
        setContactSending(false);
        setContactError(
          (data && data.message) ||
          `Unable to send automatically. Configure GMAIL_APP_PASSWORD in .env or email ${personalInfo.email}.`
        );
      }
    } catch (err) {
      console.error('Email submission error:', err);
      setContactSending(false);
      setContactError(`Network error reaching /api/contact. Email ${personalInfo.email} directly.`);
    }
  };

  return (
    <div className="page-container max-w-6xl mx-auto px-4 py-12 space-y-14">
      <div className="border-b border-hairline pb-8 reveal">
        <span className="label-mono label-amber block mb-2">Get in touch</span>
        <h1 className="font-heading font-semibold text-3xl sm:text-5xl text-[#EDE7DC] tracking-tight">
          Start a conversation
        </h1>
        <p className="text-[#9EA5A8] text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
          Open to software engineering internships, AI product development, and campus developer collaborations. Reach out using the form or direct contact links below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 glass-card p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[4px] bg-[#161A20] border border-[#5FA6AE]/40 text-[#5FA6AE] text-xs font-mono mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5FA6AE]" aria-hidden="true" />
              <span>Open to opportunities</span>
            </span>

            <h2 className="font-heading font-semibold text-xl text-[#EDE7DC] mb-2">Available for</h2>
            <p className="text-xs text-[#9EA5A8] mb-4">Areas where we can collaborate:</p>

            <ul className="space-y-3 text-xs sm:text-sm text-[#EDE7DC]/90">
              <li className="flex items-center gap-2.5">
                <UiIcon name="code" className="w-4 h-4 text-[#E8913C]" />
                <span>Software engineering &amp; full-stack internships</span>
              </li>
              <li className="flex items-center gap-2.5">
                <UiIcon name="cpu" className="w-4 h-4 text-[#5FA6AE]" />
                <span>AI &amp; Data Science engineering projects</span>
              </li>
              <li className="flex items-center gap-2.5">
                <UiIcon name="users" className="w-4 h-4 text-[#E8913C]" />
                <span>Campus developer workshops &amp; talks</span>
              </li>
              <li className="flex items-center gap-2.5">
                <UiIcon name="target" className="w-4 h-4 text-[#5FA6AE]" />
                <span>Hackathons &amp; technical product sprints</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-5 border-t border-hairline text-xs font-mono">
            <div className="flex items-center gap-2.5 text-[#9EA5A8]">
              <UiIcon name="mail" className="w-4 h-4 text-[#E8913C]" />
              <a href={`mailto:${personalInfo.email}`} className="text-[#EDE7DC] hover:text-[#E8913C] transition-colors">{personalInfo.email}</a>
            </div>
            <div className="flex items-center gap-2.5 text-[#9EA5A8]">
              <UiIcon name="phone" className="w-4 h-4 text-[#E8913C]" />
              <a href={`tel:${personalInfo.phone}`} className="text-[#EDE7DC] hover:text-[#E8913C] transition-colors tabular-nums">{personalInfo.phone}</a>
            </div>
            <div className="flex items-center gap-2.5 text-[#9EA5A8]">
              <UiIcon name="message" className="w-4 h-4 text-[#5FA6AE]" />
              <a href={personalInfo.social.whatsapp} target="_blank" rel="noopener noreferrer" className="text-[#5FA6AE] hover:underline inline-flex items-center gap-1">
                <span>Chat on WhatsApp</span>
                <UiIcon name="arrow-up-right" className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-[#9EA5A8]">
              <UiIcon name="map-pin" className="w-4 h-4 text-[#8A9196]" />
              <span className="text-[#EDE7DC]">{personalInfo.location}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 glass-card p-6 sm:p-8">
          {contactSubmitted ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-12 h-12 rounded-[8px] bg-[#161A20] border border-[#5FA6AE]/40 text-[#5FA6AE] flex items-center justify-center mx-auto">
                <UiIcon name="check" className="w-5 h-5" />
              </div>
              <h2 className="font-heading font-semibold text-xl text-[#EDE7DC]">Message sent</h2>
              <p className="text-xs text-[#9EA5A8] max-w-sm mx-auto leading-relaxed">
                Your message was delivered directly to <strong className="font-medium text-[#EDE7DC]">{personalInfo.email}</strong>
                {contactDeliveryProvider ? ` (${contactDeliveryProvider})` : ''}. Thank you for reaching out.
              </p>
              <button
                type="button"
                onClick={() => setContactSubmitted(false)}
                className="text-xs font-mono text-[#E8913C] hover:underline cursor-pointer pt-2"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#9EA5A8] font-mono text-xs mb-1.5">Your name</label>
                  <input
                    type="text"
                    required
                    placeholder="Recruiter or collaborator"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-[8px] bg-[#0A0C0E] border border-hairline text-[#EDE7DC] placeholder-[#8A9196] text-xs focus:outline-none focus:border-[#E8913C]"
                  />
                </div>
                <div>
                  <label className="block text-[#9EA5A8] font-mono text-xs mb-1.5">Your email</label>
                  <input
                    type="email"
                    required
                    placeholder="collaborator@company.com"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-[8px] bg-[#0A0C0E] border border-hairline text-[#EDE7DC] placeholder-[#8A9196] text-xs focus:outline-none focus:border-[#E8913C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#9EA5A8] font-mono text-xs mb-1.5">Subject</label>
                <input
                  type="text"
                  placeholder="Internship opportunity / Collaboration / Inquiry"
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-[8px] bg-[#0A0C0E] border border-hairline text-[#EDE7DC] placeholder-[#8A9196] text-xs focus:outline-none focus:border-[#E8913C]"
                />
              </div>

              <div>
                <label className="block text-[#9EA5A8] font-mono text-xs mb-1.5">Message</label>
                <textarea
                  rows="4"
                  required
                  placeholder="Share role details, project context, or preferred meeting times..."
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-[8px] bg-[#0A0C0E] border border-hairline text-[#EDE7DC] placeholder-[#8A9196] text-xs focus:outline-none focus:border-[#E8913C]"
                />
              </div>

              {contactError && (
                <div className="p-3.5 rounded-[8px] bg-[#161A20] border border-[#E8913C]/40">
                  <p className="text-[#E8913C] text-xs font-mono leading-relaxed">{contactError}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={contactSending}
                className="cta-primary w-full py-3 text-xs disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>{contactSending ? 'Sending message...' : 'Send message'}</span>
                {!contactSending && <UiIcon name="arrow-right" className="w-4 h-4" />}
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
    <div className="page-container max-w-5xl mx-auto px-4 py-10 space-y-8">
      <div className="glass-card p-6 sm:p-8 border-[#E8913C]/35">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] bg-[#161A20] border border-[#5FA6AE]/40 text-[#5FA6AE] text-xs font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5FA6AE]" aria-hidden="true" />
                <span>Open to internships &amp; roles</span>
              </span>
              <span className="font-mono text-xs px-2.5 py-0.5 rounded-[4px] bg-[#161A20] border border-[#E8913C]/40 text-[#E8913C]">
                Recruiter view
              </span>
            </div>
            <h1 className="font-heading font-semibold text-2xl sm:text-3xl text-[#EDE7DC]">
              Mohit Mundke — Candidate summary
            </h1>
            <p className="text-xs sm:text-sm text-[#9EA5A8] mt-1 max-w-2xl">
              AI &amp; Data Science Student at DYPCOEI Pune · Google Student Ambassador · AWS Student Builder Group Leader (AY 2026–27).
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={getResumePdfSrc()}
              target="_blank"
              download="Mohit-Mundke-Resume.pdf"
              className="cta-primary px-4 py-2 text-xs"
            >
              <UiIcon name="file" className="w-4 h-4" />
              <span>Resume (PDF)</span>
            </a>
            <button
              type="button"
              onClick={() => navigateTo('/aws-journey')}
              className="cta-aws px-4 py-2 text-xs cursor-pointer"
            >
              <AwsLogo className="w-4 h-4" />
              <span>AWS journey</span>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('/')}
              className="cta-secondary px-4 py-2 text-xs cursor-pointer"
            >
              <span>Exit recruiter view</span>
              <UiIcon name="x" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex flex-col justify-between gap-4">
          <div>
            <h2 className="font-heading font-semibold text-base text-[#EDE7DC] mb-4">Contact &amp; details</h2>
            <div className="space-y-3 text-xs text-[#9EA5A8] font-mono">
              <p className="flex items-center gap-2"><UiIcon name="map-pin" className="w-4 h-4 text-[#8A9196]" /><span>{personalInfo.location}</span></p>
              <p className="flex items-center gap-2"><UiIcon name="mail" className="w-4 h-4 text-[#E8913C]" /><a href={`mailto:${personalInfo.email}`} className="text-[#EDE7DC] hover:text-[#E8913C] break-all">{personalInfo.email}</a></p>
              <p className="flex items-center gap-2"><UiIcon name="phone" className="w-4 h-4 text-[#E8913C]" /><a href={`tel:${personalInfo.phone}`} className="text-[#EDE7DC] hover:text-[#E8913C] tabular-nums">{personalInfo.phone}</a></p>
              <p className="flex items-center gap-2"><UiIcon name="graduation" className="w-4 h-4 text-[#5FA6AE]" /><span>B.Tech CSE (AI &amp; DS)</span></p>
              <p className="flex items-center gap-2"><UiIcon name="building" className="w-4 h-4 text-[#8A9196]" /><span>DYPCOEI, Pune (2025–29)</span></p>
              <p className="flex items-center gap-2"><AwsLogo className="w-4 h-4 shrink-0" /><span>AWS SBG Leader AY 26–27</span></p>
              <p className="flex items-center gap-2"><UiIcon name="globe" className="w-4 h-4 text-[#8A9196]" /><span>English, Hindi, Marathi</span></p>
            </div>
          </div>
          <div className="pt-4 border-t border-hairline flex gap-2">
            <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex-1 py-2 text-center rounded-[8px] bg-[#161A20] border border-hairline text-xs text-[#EDE7DC] hover:border-[#E8913C]">LinkedIn</a>
            <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className="flex-1 py-2 text-center rounded-[8px] bg-[#161A20] border border-hairline text-xs text-[#EDE7DC] hover:border-[#E8913C]">GitHub</a>
          </div>
        </div>

        <div className="md:col-span-2 glass-card p-6">
          <h2 className="font-heading font-semibold text-base text-[#EDE7DC] mb-4">Core technical matrix</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-[8px] bg-[#161A20] border border-hairline">
              <p className="font-mono font-medium text-[#E8913C] mb-1.5">Frontend &amp; full-stack</p>
              <p className="text-[#9EA5A8]">React, JavaScript (ES6+), Tailwind CSS, HTML5, CSS3, REST APIs</p>
            </div>
            <div className="p-4 rounded-[8px] bg-[#161A20] border border-hairline">
              <p className="font-mono font-medium text-[#5FA6AE] mb-1.5">AI &amp; Data Science</p>
              <p className="text-[#9EA5A8]">Python, Google Gemini AI, SQL, Pandas, NumPy, ML foundations</p>
            </div>
            <div className="p-4 rounded-[8px] bg-[#161A20] border border-[#E8913C]/35">
              <p className="font-mono font-medium text-[#E8913C] mb-1.5">Cloud &amp; AWS core</p>
              <p className="text-[#9EA5A8]">Amazon EC2, S3, IAM, Cloud Architecture Foundations, Serverless basics</p>
            </div>
            <div className="p-4 rounded-[8px] bg-[#161A20] border border-hairline">
              <p className="font-mono font-medium text-[#5FA6AE] mb-1.5">Verified credentials</p>
              <p className="text-[#9EA5A8]">AWS ML &amp; AI, Google Cybersecurity, Google Data Analytics, GSA Silver Badge (The Navigator)</p>
            </div>
            <div className="sm:col-span-2 p-4 rounded-[8px] bg-[#161A20] border border-hairline">
              <p className="font-mono font-medium text-[#EDE7DC] mb-1.5">Leadership &amp; community building</p>
              <p className="text-[#9EA5A8]">Student Builder Group Leader (AWS SBG DYPCOEI), Google Student Ambassador, Peer Mentoring</p>
            </div>
          </div>

          <h3 className="font-heading font-semibold text-sm text-[#EDE7DC] mt-6 mb-3">Key experience highlights</h3>
          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-[8px] bg-[#161A20] border border-[#E8913C]/35 flex flex-wrap justify-between items-start gap-2">
              <div>
                <p className="font-medium text-[#EDE7DC] inline-flex items-center gap-2">
                  <AwsLogo className="w-4 h-4 inline-block" />
                  <span>Student Builder Group Leader</span>
                </p>
                <p className="text-[#E8913C] mt-0.5">AWS Student Builder Group, DYPCOEI · AY 2026–27</p>
                <p className="text-[#9EA5A8] mt-1">Directing chapter operations across 5 divisions, faculty liaison, and campus workshops.</p>
                <button
                  type="button"
                  onClick={() => navigateTo('/aws-journey')}
                  className="mt-2 text-[#E8913C] hover:text-[#EDE7DC] font-mono text-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Explore AWS journey</span>
                  <UiIcon name="arrow-right" className="w-3.5 h-3.5" />
                </button>
              </div>
              <span className="font-mono text-xs px-2 py-0.5 rounded-[4px] bg-[#101317] border border-[#E8913C]/40 text-[#E8913C]">AWS Leader</span>
            </div>
            <div className="p-4 rounded-[8px] bg-[#161A20] border border-hairline flex flex-wrap justify-between items-start gap-2">
              <div>
                <p className="font-medium text-[#EDE7DC]">Google Student Ambassador (GID: 5314)</p>
                <p className="text-[#9EA5A8]">Google · May 2026 – Present</p>
                <p className="text-[#9EA5A8] mt-1">Conducting campus sessions on Google Gemini AI and developer tooling.</p>
              </div>
              <span className="font-mono text-xs px-2 py-0.5 rounded-[4px] bg-[#101317] border border-hairline text-[#5FA6AE]">Google GSA</span>
            </div>
            <div className="p-4 rounded-[8px] bg-[#161A20] border border-hairline flex flex-wrap justify-between items-start gap-2">
              <div>
                <p className="font-medium text-[#EDE7DC]">Full Stack Development Intern</p>
                <p className="text-[#9EA5A8]">Thiranex · 11 Aug – 10 Sept 2026</p>
                <p className="text-[#9EA5A8] mt-1">Frontend component delivery, REST API workflows, and production debugging.</p>
              </div>
              <span className="font-mono text-xs px-2 py-0.5 rounded-[4px] bg-[#101317] border border-hairline text-[#EDE7DC]">Internship</span>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading font-semibold text-lg text-[#EDE7DC] mb-1">Interested in working together</h2>
          <p className="text-[#9EA5A8] text-xs sm:text-sm">
            Open to software engineering internships, AI application building, and developer collaborations.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navigateTo('/contact')}
            className="cta-primary px-5 py-2.5 text-xs cursor-pointer"
          >
            <span>Send direct message</span>
            <UiIcon name="arrow-right" className="w-4 h-4" />
          </button>
          <a
            href={`mailto:${personalInfo.email}`}
            className="cta-secondary px-5 py-2.5 text-xs"
          >
            <UiIcon name="mail" className="w-4 h-4" />
            <span>Email directly</span>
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
    { role: 'assistant', text: "Ask about Mohit's engineering projects, DYPCOEI coursework, Google Student Ambassador work, or AWS chapter." }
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
      let reply = "Mohit is an AI & Data Science engineering student at DYPCOEI Pune, Google Student Ambassador (GID: 5314), and AWS Student Builder Group Leader (AY 2026-27). Contact: mohitmundke20@gmail.com";

      if (q.includes('aws') || q.includes('cloud') || q.includes('builder') || q.includes('sbg') || q.includes('suraj') || q.includes('banait') || q.includes('dhavale') || q.includes('thorve')) {
        reply =
          "Mohit is the Student Builder Group Leader of the AWS Student Builder Group at DYPCOEI Pune for Academic Year 2026–27.\n\n" +
          "Campus community: Student-driven technical chapter focused on AWS cloud computing education, architecture labs, and AI innovation.\n\n" +
          "Core team leadership (5 divisions):\n" +
          "- Mohit Mundke — Student Builder Group Leader (2nd Year AI & DS)\n" +
          "- Dnyanada Dhavale — Director of Events (3rd Year Computer Eng)\n" +
          "- Akanksha Mirge — Director of Marketing (3rd Year Computer Eng)\n" +
          "- Mayuresh Thorve — Technical Lead (3rd Year Computer Eng)\n" +
          "- Ishwari Bhope — Multimedia Head (2nd Year AI-ML)\n" +
          "- Vaishnavee Sutar — Documentation Head (2nd Year AI-ML)\n\n" +
          "Faculty advisors:\n" +
          "- Mr. Suraj Bhoite — Faculty Coordinator (AI & Data Science)\n" +
          "- Dr. Dipannita Mondal — AWS Academy Educator & Faculty Advisor\n" +
          "- Dr. Shweta Banait — Faculty Coordinator (AI & Data Science)\n\n" +
          "Credential: Fundamentals of Machine Learning and Artificial Intelligence (AWS Training & Certification). Visit #/aws-journey for full details.";
      } else if (q.includes('google') || q.includes('ambassador') || q.includes('gsa')) {
        reply = "Mohit serves as a Google Student Ambassador (GID: 5314 · Silver Badge — The Navigator). He led campus programs including Fund My Crazy, Career Glow-up Night, and Gemini AI workshops.";
      } else if (q.includes('project') || q.includes('focusnext') || q.includes('soilosync') || q.includes('soil') || q.includes('wellness') || q.includes('saveiq') || q.includes('savelq') || q.includes('ascii') || q.includes('tv girl') || q.includes('citypulse') || q.includes('poromptwarr') || q.includes('promptwar') || q.includes('inventory') || q.includes('github') || q.includes('repo')) {
        reply =
          "Public GitHub repositories & shipped builds (github.com/mohitmundke):\n\n" +
          "1. FocusNext-Wellness (live: focusnextwellness.vercel.app): Next.js 14 & TypeScript remote care, telehealth room, vitals telemetry, and focus/eye/posture wellness.\n" +
          "2. SavelQ / SaveIQ (live: savel-q.vercel.app): AI savings tracker with Groq Llama-3.3-70B coaching, Google Apps Script + Sheets DB, Gmail deadline audits, and FastAPI PDF reports.\n" +
          "3. soilOsync: Smart soil monitoring dashboard & Gemini assistant (React, TypeScript, Vite, Radix UI, Recharts).\n" +
          "4. poromptwarr (CityPulse): Pune smart city exploration, Leaflet hazard reports, OSRM safer routing & Gemini cultural guides.\n" +
          "5. tv-girl-ascii: HTML5 Canvas ASCII shader with 3x3 subpixel sampling & 64-bin Web Audio FFT glow.\n" +
          "6. Smart-Inventory-Manager-with-Persistent-Storage: C binary file persistence (inventory.dat) + C++ CLI built with GNU Make.\n" +
          "7. MONOLITH. Portal & Portfolio, mohitmundke profile hub, PromptWar, and prompt-war scaffolds. Visit #/projects for full details.";
      } else if (q.includes('skill') || q.includes('tech') || q.includes('python')) {
        reply = "Primary stack: Python, Java, C/C++, JavaScript (ES6+), React, Tailwind CSS, Google Gemini AI, SQL, and Git.";
      } else if (q.includes('education') || q.includes('college') || q.includes('score')) {
        reply = "Pursuing B.Tech CSE (AI & Data Science) at DYPCOEI Pune (2025–2029). Previously scored 87.00% in 10th SSC and 77.50% in 12th HSC Science.";
      } else if (q.includes('contact') || q.includes('email') || q.includes('phone')) {
        reply = "Contact Mohit directly via Email (mohitmundke20@gmail.com) or Phone (+91 9767969701).";
      } else if (q.includes('gallery') || q.includes('pixel') || q.includes('nptel') || q.includes('aws') || q.includes('c++') || q.includes('imarticus') || q.includes('brain') || q.includes('research') || q.includes('thiranex') || q.includes('intern') || q.includes('fund') || q.includes('august') || q.includes('workshop') || q.includes('meet') || q.includes('tutorial') || q.includes('banana') || q.includes('certificate') || q.includes('competition') || q.includes('moments') || q.includes('event')) {
        reply =
          "Gallery records (#/gallery):\n\n" +
          "1. Pixel War 2k26 UI/UX Design Battle (DYPCOEI & BRAIN)\n" +
          "2. GSA Silver Badge — The Navigator (GID: 5314)\n" +
          "3. Fundamentals of ML & AI (AWS Training & Certification)\n" +
          "4. Python for Data Science (NPTEL · IIT Madras · 52%)\n" +
          "5. C & C++ Programming (Imarticus Learning · Grade A)\n" +
          "6. Google Gemini AI Student Ambassador 2026 (GID: 5314)\n" +
          "7. BRAIN Foundation Membership 2026 (BRAIN-DRY261-S024)\n" +
          "8. Full Stack Development Internship (Thiranex)\n" +
          "9. August 2026 GSA Highlights\n" +
          "10. June & July 2026 GSA Highlights\n" +
          "11. Google Meet Community Collaboration\n" +
          "12. Product Presentation & Workshop\n" +
          "13. Nano Banana Tutorial Session";
      }

      setAiMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    }, 350);
  };

  if (loading) {
    return <Preloader onComplete={() => setLoading(false)} />;
  }

  const isRecruiter = route === '/recruiter';

  return (
    <div className="relative min-h-screen text-[#EDE7DC] bg-[#0A0C0E] flex flex-col justify-between">
      {/* ═══ 1. FIXED PORTAL NAVIGATION BAR (56px, blur, hairline bottom border) ═══ */}
      <header className="portal-nav px-4 sm:px-8">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
          {/* Left: Compact Wordmark with Copper Period */}
          <button
            type="button"
            onClick={() => navigateTo('/')}
            className="flex items-center gap-2.5 font-display font-semibold text-base tracking-tight text-[#EDE7DC] hover:text-[#FFFFFF] transition-colors focus:outline-none select-none cursor-pointer"
            title="Mohit Mundke"
          >
            <Monogram size={28} />
            <span>
              Mohit<span className="text-[#E8913C]">.</span>
            </span>
          </button>

          {/* Center: Clean Editorial Navigation Links */}
          {!isRecruiter && (
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-6 flex-shrink-0">
              {navItems
                .filter((item) => item.id !== '/contact')
                .map((item) => {
                  const isActive = route === item.id;
                  const isAws = item.isAws;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => navigateTo(item.id)}
                      className={`portal-nav-link inline-flex items-center gap-1.5 cursor-pointer ${
                        isActive ? 'active' : ''
                      }`}
                    >
                      {isAws && <AwsLogo className="w-3.5 h-3.5 shrink-0" />}
                      <span className="hidden xl:inline">{item.label}</span>
                      <span className="xl:hidden inline">{item.shortLabel || item.label}</span>
                    </button>
                  );
                })}
            </nav>
          )}

          {/* Right: Recruiter Link + Compact Contact CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={() => navigateTo(isRecruiter ? '/' : '/recruiter')}
              className={`hidden sm:inline-flex items-center portal-nav-link cursor-pointer ${
                isRecruiter ? '!text-[#E8913C]' : ''
              }`}
              title={isRecruiter ? "Switch to portfolio view" : "Switch to recruiter view"}
            >
              <span>{isRecruiter ? 'Portfolio view' : 'Recruiter'}</span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('/contact')}
              className="portal-nav-cta cursor-pointer"
            >
              <UiIcon name="mail" className="w-4 h-4 text-[#E8913C]" />
              <span>Contact</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#9EA5A8] hover:text-[#EDE7DC] rounded-[8px] cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              <UiIcon name={mobileMenuOpen ? 'x' : 'menu'} className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-[56px] left-0 right-0 bg-[#0A0C0E]/96 backdrop-blur-2xl border-b border-hairline py-6 px-6 flex flex-col gap-3 z-50">
            {navItems.map((item) => {
              const isActive = route === item.id;
              const isAws = item.isAws;
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => {
                    navigateTo(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`portal-nav-link text-left text-sm py-1.5 flex items-center justify-between ${
                    isActive ? 'active' : ''
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {isAws && <AwsLogo className="w-3.5 h-3.5 shrink-0" />}
                    <span>{item.label}</span>
                  </span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#E8913C]" aria-hidden="true" />}
                </button>
              );
            })}
            <div className="pt-3 mt-2 border-t border-hairline flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  navigateTo(isRecruiter ? '/' : '/recruiter');
                  setMobileMenuOpen(false);
                }}
                className="portal-nav-cta w-full justify-center"
              >
                <span>{isRecruiter ? 'Switch to portfolio view' : 'Switch to recruiter view'}</span>
              </button>
              <a
                href="/resume.pdf"
                target="_blank"
                download
                className="portal-nav-link text-center py-2 inline-flex items-center justify-center gap-1.5"
              >
                <span>Download resume (PDF)</span>
                <UiIcon name="arrow-up-right" className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ═══ 2. MAIN DEDICATED PAGE ROUTER ═══ */}
      <main className={`relative z-10 flex-1 ${route === '/' ? 'pt-0' : 'pt-14'}`}>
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

      {/* ═══ 3. COLOPHON & ARCHIVAL FOOTER ═══ */}
      <footer className="relative z-10 border-t border-hairline bg-[#0A0C0E] pt-12 pb-12 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="p-5 rounded-xl border border-hairline bg-[#101317] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[8px] bg-[#161A20] border border-hairline flex items-center justify-center text-[#E8913C]">
                <UiIcon name={isRecruiter ? 'briefcase' : 'layers'} className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-heading font-medium text-sm text-[#EDE7DC]">
                  {isRecruiter ? 'Recruiter summary active' : 'Editorial portal active'}
                </h3>
                <p className="text-xs text-[#9EA5A8]">
                  {isRecruiter
                    ? 'Condensed candidate summary with credentials and direct contact routes'
                    : 'Full scroll-driven portal experience with project deck and credentials ledger'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigateTo(isRecruiter ? '/' : '/recruiter')}
              className={`mode-pill ${isRecruiter ? 'mode-pill-recruiter' : 'mode-pill-normal'} whitespace-nowrap`}
            >
              {isRecruiter ? 'Switch to portfolio view' : 'Switch to recruiter view'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-2">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Monogram size={32} />
                <div>
                  <h3 className="font-heading font-semibold text-sm text-[#EDE7DC]">Mohit Mundke</h3>
                  <p className="font-mono text-xs text-[#9EA5A8]">AI &amp; Data Science · Pune</p>
                </div>
              </div>
              <p className="text-xs text-[#9EA5A8] leading-relaxed">
                Undergraduate building full-stack web applications, smart soil telemetry tools, and campus cloud programs.
              </p>
            </div>

            <div>
              <span className="label-mono text-[#EDE7DC] block mb-4">Index</span>
              <ul className="space-y-2 text-[13px] text-[#9EA5A8]">
                {navItems.map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => navigateTo(link.id)}
                      className="hover:text-[#E8913C] inline-flex items-center gap-1.5 transition-colors text-left cursor-pointer"
                    >
                      <span>{link.label}</span>
                      {link.isAws && <AwsLogo className="w-3.5 h-3.5 shrink-0" />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="label-mono text-[#EDE7DC] block mb-4">Profiles</span>
              <ul className="space-y-2.5 text-[13px] text-[#9EA5A8]">
                <li>
                  <a
                    href={personalInfo.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#EDE7DC] transition-colors"
                  >
                    <UiIcon name="arrow-up-right" className="w-4 h-4 text-[#E8913C]" />
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href={personalInfo.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#EDE7DC] transition-colors"
                  >
                    <UiIcon name="code" className="w-4 h-4 text-[#E8913C]" />
                    <span>GitHub</span>
                  </a>
                </li>
                <li>
                  <a
                    href={personalInfo.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#EDE7DC] transition-colors"
                  >
                    <UiIcon name="arrow-up-right" className="w-4 h-4 text-[#E8913C]" />
                    <span>Instagram</span>
                  </a>
                </li>
                <li>
                  <a
                    href={personalInfo.social.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#EDE7DC] transition-colors"
                  >
                    <UiIcon name="message" className="w-4 h-4 text-[#E8913C]" />
                    <span>WhatsApp ({personalInfo.phone})</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <span className="label-mono text-[#EDE7DC] block mb-4">Contact info</span>
              <ul className="space-y-3 text-xs text-[#9EA5A8]">
                <li className="flex items-start gap-2.5">
                  <UiIcon name="mail" className="w-4 h-4 text-[#E8913C] mt-0.5" />
                  <div>
                    <span className="block text-xs text-[#8A9196]">Email</span>
                    <a href={`mailto:${personalInfo.email}`} className="text-[#EDE7DC] hover:text-[#E8913C] break-all transition-colors font-mono">
                      {personalInfo.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <UiIcon name="phone" className="w-4 h-4 text-[#E8913C] mt-0.5" />
                  <div>
                    <span className="block text-xs text-[#8A9196]">Phone</span>
                    <a href={`tel:${personalInfo.phone}`} className="text-[#EDE7DC] hover:text-[#E8913C] transition-colors font-mono tabular-nums">
                      {personalInfo.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <UiIcon name="file" className="w-4 h-4 text-[#E8913C] mt-0.5" />
                  <div>
                    <span className="block text-xs text-[#8A9196]">Resume</span>
                    <a href={getResumePdfSrc()} target="_blank" download="Mohit-Mundke-Resume.pdf" className="text-[#E8913C] hover:underline font-mono">
                      Download PDF
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <UiIcon name="map-pin" className="w-4 h-4 text-[#E8913C] mt-0.5" />
                  <div>
                    <span className="block text-xs text-[#8A9196]">Location</span>
                    <span className="text-[#EDE7DC] font-mono">{personalInfo.location}</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 sm:pr-44 border-t border-hairline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#8A9196]">
            <p>© 2026 Mohit Mundke · Pune, India</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="h-8 px-3 rounded-[8px] border border-hairline bg-[#101317] text-[#EDE7DC] hover:border-[#E8913C] hover:text-[#E8913C] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              title="Back to top"
            >
              <span>Back to top</span>
              <UiIcon name="arrow-up" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>

      {/* ═══ 4. QUIET FLOATING PORTFOLIO ASSISTANT (BOTTOM RIGHT) ═══ */}
      <div className="fixed bottom-6 right-6 z-40">
        {!aiOpen && (
          <button
            type="button"
            onClick={() => setAiOpen(true)}
            className="h-10 px-4 rounded-[8px] bg-[#101317] border border-hairline text-[#EDE7DC] text-xs font-medium inline-flex items-center gap-2 hover:border-[#E8913C] hover:text-[#E8913C] transition-colors cursor-pointer"
          >
            <UiIcon name="terminal" className="w-4 h-4 text-[#E8913C]" />
            <span>Ask Mohit</span>
          </button>
        )}

        {aiOpen && (
          <div className="w-80 sm:w-96 rounded-xl border border-hairline p-4 bg-[#101317] shadow-2xl flex flex-col h-[440px]">
            <div className="flex items-center justify-between pb-3 border-b border-hairline">
              <div className="flex items-center gap-2.5">
                <UiIcon name="terminal" className="w-4 h-4 text-[#E8913C]" />
                <div>
                  <p className="font-heading font-medium text-xs text-[#EDE7DC]">Portfolio Q&amp;A</p>
                  <p className="text-xs text-[#9EA5A8] font-mono">Local knowledge index</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAiOpen(false)}
                className="text-[#9EA5A8] hover:text-[#EDE7DC] p-1 rounded-[6px] cursor-pointer"
                aria-label="Close assistant"
              >
                <UiIcon name="x" className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 py-2 border-b border-hairline text-xs font-mono">
              <button type="button" onClick={() => handleAiSend('Tell me about your AWS Journey and SBG Leader role')} className="px-2 py-1 rounded-[6px] bg-[#0A0C0E] hover:border-[#E8913C] text-[#E8913C] border border-hairline inline-flex items-center gap-1 cursor-pointer"><AwsLogo className="w-3.5 h-3.5" /> AWS</button>
              <button type="button" onClick={() => handleAiSend('Tell me about your Google Ambassador role')} className="px-2 py-1 rounded-[6px] bg-[#0A0C0E] hover:text-[#EDE7DC] text-[#9EA5A8] border border-hairline cursor-pointer">GSA</button>
              <button type="button" onClick={() => handleAiSend('What is FocusNext Wellness?')} className="px-2 py-1 rounded-[6px] bg-[#0A0C0E] hover:text-[#EDE7DC] text-[#9EA5A8] border border-hairline cursor-pointer">FocusNext</button>
              <button type="button" onClick={() => handleAiSend('What is your education background?')} className="px-2 py-1 rounded-[6px] bg-[#0A0C0E] hover:text-[#EDE7DC] text-[#9EA5A8] border border-hairline cursor-pointer">Education</button>
            </div>

            <div className="flex-1 overflow-y-auto py-3 space-y-2.5 text-xs">
              {aiMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] p-3 rounded-[8px] whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-[#E8913C] text-[#0A0C0E] font-medium'
                        : 'bg-[#0A0C0E] border border-hairline text-[#EDE7DC] leading-relaxed'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2.5 border-t border-hairline flex gap-2">
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAiSend()}
                placeholder="Ask about projects, education, AWS"
                className="flex-1 bg-[#0A0C0E] border border-hairline rounded-[8px] px-3 py-2 text-xs text-[#EDE7DC] placeholder-[#8A9196] focus:outline-none focus:border-[#E8913C]"
              />
              <button
                type="button"
                onClick={() => handleAiSend()}
                className="cta-primary px-3.5 py-2 text-xs cursor-pointer"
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
