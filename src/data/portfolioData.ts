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
  repoUrl?: string;
  repoLabel?: string;
  liveUrl?: string;
  liveLabel?: string;
  statusLabel?: string;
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
    techStack: ['Python', 'Gemini / Groq / DeepSeek APIs', 'httpx', 'Pydantic', 'Playwright'],
    highlights: [
      'Asynchronous ingestion pipeline acquiring AI/ML ArXiv papers, startups, news signals, and job postings.',
      '3-tier LLM fallback chain (Gemini Flash -> Groq Llama -> DeepSeek) with Pydantic validation and rapidfuzz entity resolution.',
    ],
  },
  {
    number: '02',
    title: 'Toughshield.Ai',
    subtitle: 'Autonomous Browser Security & Anti-Phishing Agent',
    repoUrl: 'https://github.com/Chandrajitbiswascloud/Toughsheild.Ai',
    repoLabel: 'View Repository',
    techStack: ['Python', 'Flask', 'Scikit-Learn', 'NLP', 'JavaScript', 'Chrome Extension (MV3)'],
    highlights: [
      'Autonomous browser security agent detecting phishing websites, scam messages, and crypto wallet credential traps in real time.',
      'Combines a Random Forest phishing classifier (96.7% accuracy), NLP scam detector, and Manifest V3 extension alerts.',
    ],
  },
  {
    number: '03',
    title: 'RelayMem',
    subtitle: 'Shared Project Memory for Coding Agents',
    repoUrl: 'https://github.com/Chandrajitbiswascloud/relaymem',
    repoLabel: 'View Repository',
    liveUrl: 'https://relaymem.vercel.app',
    liveLabel: 'Live Demo',
    techStack: ['Node.js', 'MCP (JSON-RPC)', 'JavaScript', 'SHA-256 Auth', 'GitHub Actions'],
    highlights: [
      'Zero-dependency shared memory layer for Claude Code, Cursor, Codex, and OpenCode with secret redaction and human review gating.',
      'Measured benchmark: 8 steps -> 3 steps (63% fewer), 0.63s -> 0.17s, and 57% fewer tokens while skipping dead ends.',
    ],
  },
  {
    number: '04',
    title: 'Fasal Doctor AI',
    subtitle: 'Bengali-First AI Plant Clinic & Agronomy Companion',
    repoUrl: 'https://github.com/Chandrajitbiswascloud/Fasal-Doctor-Ai',
    repoLabel: 'View Repository',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Gemini Vision API', 'PWA'],
    highlights: [
      'Helps farmers diagnose crop leaf photos, ask Krishi Sathi follow-ups, check weather spray advisories, and view APMC mandi prices.',
      'Multilingual UI (Bengali, Hindi, English) with Supabase Auth/RLS, offline fallback, and source-grounded guidance.',
    ],
  },
  {
    number: '05',
    title: 'AeroSense AI',
    subtitle: 'Indian Cities Air-Quality & Weather Forecasting Dashboard',
    repoUrl: 'https://github.com/Chandrajitbiswascloud/AeroSense-AI',
    repoLabel: 'View Repository',
    techStack: ['Python', 'Streamlit', 'XGBoost', 'Scikit-Learn', 'Open-Meteo API'],
    highlights: [
      'Interactive Streamlit dashboard with live 72-hour air-quality and weather feeds for Kolkata and 33 other Indian cities.',
      'Trains chronological regression models (Persistence, Linear, Random Forest, XGBoost) for 24-hour PM2.5 forecasting and CPCB insights.',
    ],
  },
  {
    number: '06',
    title: 'TRACETRU',
    subtitle: 'Food Safety & Supply-Chain Traceability',
    statusLabel: 'Private · In Development',
    techStack: ['Blockchain Ledgers', 'AI Anomaly Detection', 'QR Verification', 'SaaS'],
    highlights: [
      'Food & dairy traceability prototype combining blockchain ledgers, AI anomaly detection, and FSSAI QR verification.',
      'Non-public project currently under active development — a venture I am deeply passionate about and keeping private until launch.',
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
