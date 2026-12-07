export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface EducationEntry {
  number: string;
  institution: string;
  degree: string;
  duration?: string;
  courseworkLabel: string;
  coursework: string[];
  verificationLink?: {
    label: string;
    href: string;
  };
}

export interface ExperienceEntry {
  number: string;
  role: string;
  organization: string;
  duration: string;
  highlights: string[];
}

export interface SkillCategory {
  number: string;
  category: string;
  items: string[];
}

export interface ProjectEntry {
  number: string;
  title: string;
  subtitle: string;
  repoUrl: string;
  repoLabel: string;
  profileUrl: string;
  profileLabel: string;
  techStack: string[];
  highlights: string[];
}

export interface ActivityEntry {
  number: string;
  title: string;
  description: string;
}

export const PERSONAL_INFO = {
  fullName: 'Chandrajit Biswas',
  heroName: 'chandrajit',
  headline:
    'B.Tech CSE @ TIU • BS Data Science @ IIT Madras • AI/ML & Full-Stack Dev',
  location: '165 C.C.R Jillpar, Bally-Durgapur, Howrah, West Bengal, India',
  phone: '+91 6290114248',
  phoneHref: 'tel:+916290114248',
  email: 'rajchandrajitbiswas@gmail.com',
  emailHref: 'mailto:rajchandrajitbiswas@gmail.com',
  bioSummary:
    'CSE & Data Science undergrad building AI/ML pipelines, multi-LLM workflows, and full-stack apps. Competitive swimmer and hackathon builder.',
};

export const VERIFIED_LINKS: SocialLink[] = [
  {
    label: 'GitHub Profile',
    href: 'https://github.com/Chandrajitbiswascloud',
    external: true,
  },
  {
    label: 'GitHub Repositories',
    href: 'https://github.com/Chandrajitbiswascloud?tab=repositories',
    external: true,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/chandrajit-biswas-93a8b82b5',
    external: true,
  },
  {
    label: 'IIT Madras Student Profile',
    href: 'https://ds.study.iitm.ac.in/student/26F2201625',
    external: true,
  },
  {
    label: 'Hack2skill Profile',
    href: 'https://share.google/ynldURL28EUBsiZVB',
    external: true,
  },
  {
    label: PERSONAL_INFO.email,
    href: PERSONAL_INFO.emailHref,
    external: false,
  },
  {
    label: PERSONAL_INFO.phone,
    href: PERSONAL_INFO.phoneHref,
    external: false,
  },
];

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    number: '01',
    institution: 'Techno India University (TIU)',
    degree: 'B.Tech in Computer Science and Engineering',
    duration: '2025 - 2029 (Expected)',
    courseworkLabel: 'Relevant Coursework',
    coursework: [
      'Data Structures & Algorithms',
      'Programming in C, C++ & Python',
      'AI-ML Development',
      'LLM Workflows',
    ],
  },
  {
    number: '02',
    institution: 'Indian Institute of Technology (IIT) Madras',
    degree: 'BS in Data Science and Management (Online)',
    courseworkLabel: 'Focus Areas',
    coursework: [
      'Computational Thinking',
      'Statistics for Data Science',
      'Managerial Economics',
      'Python Programming',
    ],
    verificationLink: {
      label: 'IIT Madras Student Profile',
      href: 'https://ds.study.iitm.ac.in/student/26F2201625',
    },
  },
];

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    number: '01',
    role: 'AI-ML Virtual Intern',
    organization: 'AICTE-EduSkills (Google AI-ML Cohort 20)',
    duration: 'Oct 2026 - Present',
    highlights: [
      '8-week ML program covering supervised/unsupervised learning, neural networks, and cloud deployment with Google Cloud.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    number: '01',
    category: 'Languages',
    items: ['Python', 'C', 'C++', 'SQL', 'JavaScript', 'HTML/CSS'],
  },
  {
    number: '02',
    category: 'Frameworks & Libraries',
    items: ['Flask', 'React', 'Vite', 'Tailwind CSS', 'Node.js', 'Chart.js', 'Pandas', 'Streamlit'],
  },
  {
    number: '03',
    category: 'AI & Data Tools',
    items: [
      'LLM Orchestration (Claude, Gemini, OpenAI, Groq, DeepSeek APIs)',
      'Prompt Engineering',
      'Web Scraping',
      'NotebookLM',
    ],
  },
  {
    number: '04',
    category: 'Developer Tools & OS',
    items: [
      'GitHub',
      'Linux',
      'Windows (PowerShell)',
      'Virtual Machines',
      'AI Agents (OpenClaw, Hermes, Copilot CLI)',
      'Cursor',
      'Supabase',
      'Antigravity',
      'Ollama',
    ],
  },
];

export const PROJECTS_DATA: ProjectEntry[] = [
  {
    number: '01',
    title: 'FrontierAtlas',
    subtitle: 'AI Research & Startup Market Intelligence Pipeline',
    repoUrl: 'https://github.com/Chandrajitbiswascloud/Frontier-atlas-',
    repoLabel: 'View Repository',
    profileUrl: 'https://github.com/Chandrajitbiswascloud',
    profileLabel: 'GitHub Profile',
    techStack: ['Python', 'Gemini / Groq / DeepSeek APIs', 'Web Scraping', 'CSV Pipelines'],
    highlights: [
      'Scraped 1,250+ ArXiv papers, 1,100+ YC startups, and 1,150+ Hugging Face models.',
      'Built a multi-tier LLM fallback pipeline to structure raw web data into CSV reports.',
    ],
  },
  {
    number: '02',
    title: 'Sentinel AI',
    subtitle: 'Real-Time Phishing & Crypto Threat Detector',
    repoUrl: 'https://github.com/Chandrajitbiswascloud?tab=repositories&q=Sentinel',
    repoLabel: 'Search Repository',
    profileUrl: 'https://github.com/Chandrajitbiswascloud',
    profileLabel: 'GitHub Profile',
    techStack: ['Python', 'Flask', 'JavaScript', 'Chrome Extension', 'Gemini API'],
    highlights: [
      'Chrome extension + Flask backend detecting phishing links, scams, and malicious crypto transactions.',
      'Optimized live URL scan latency; submitted to Google Solution Challenge 2026.',
    ],
  },
  {
    number: '03',
    title: 'Life Court',
    subtitle: 'AI Interactive Courtroom Simulator',
    repoUrl: 'https://github.com/Chandrajitbiswascloud?tab=repositories&q=Life',
    repoLabel: 'Search Repository',
    profileUrl: 'https://github.com/Chandrajitbiswascloud',
    profileLabel: 'GitHub Profile',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Claude API'],
    highlights: [
      'Hackathon web app with AI judge personas (Shakespeare, Mogambo, Indian Mom, Astrologer, Amitabh Bachchan).',
      'Built responsive React + Tailwind UI powered by structured Claude API prompting.',
    ],
  },
  {
    number: '04',
    title: 'TRACETRU',
    subtitle: 'Food Safety & Supply-Chain Traceability',
    repoUrl: 'https://github.com/Chandrajitbiswascloud?tab=repositories',
    repoLabel: 'View Repositories',
    profileUrl: 'https://github.com/Chandrajitbiswascloud',
    profileLabel: 'GitHub Profile',
    techStack: ['Blockchain Ledgers', 'AI Anomaly Detection', 'QR Verification', 'SaaS'],
    highlights: [
      'Food & dairy traceability prototype combining blockchain ledgers, AI anomaly detection, and FSSAI QR verification.',
    ],
  },
  {
    number: '05',
    title: 'CommutePulse AI & Weather App',
    subtitle: 'Urban Transit & Indian Cities Weather Analytics',
    repoUrl: 'https://github.com/Chandrajitbiswascloud?tab=repositories',
    repoLabel: 'View Repositories',
    profileUrl: 'https://github.com/Chandrajitbiswascloud',
    profileLabel: 'GitHub Profile',
    techStack: ['Python', 'Streamlit', 'Pandas', 'Chart.js'],
    highlights: [
      'Animated Streamlit dashboards and Chart.js visualizations modeling Howrah & major Indian cities weather + transit data.',
    ],
  },
];

export const ACTIVITIES_DATA: ActivityEntry[] = [
  {
    number: '01',
    title: 'Hult Prize Campus Competitor',
    description:
      'Pitched an AI-powered exam prep platform with a 4-stream monetization model at TIU.',
  },
  {
    number: '02',
    title: 'Hackathons & Ideathons',
    description:
      'Competed in SIH, Google Solution Challenge, Jadavpur Univ. Hackathon, AICTE, HackSkills & PromptWars.',
  },
  {
    number: '03',
    title: 'College Clubs',
    description:
      'Member of Make Mania (TIU engineering & IoT club), building hardware-software projects and events.',
  },
  {
    number: '04',
    title: 'Athletics & Creative Pursuits',
    description:
      '7-year competitive swimmer (4+ hrs/day, multi-award winner). Regular gym training, guitar, and sketching.',
  },
];
