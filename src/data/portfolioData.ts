import React from 'react';
import {
  AdobeExpressLogo,
  AIStudioLogo,
  AntigravityLogo,
  CanvaLogo,
  ChatGPTLogo,
  ClaudeLogo,
  CLogo,
  CodeBlocksLogo,
  DeepSeekLogo,
  GeminiLogo,
  GitHubLogo,
  KimiLogo,
  ShastriyaSangitLogo,
  VNEditorLogo,
  VSCodeLogo,
} from '../components/BrandLogos';

export const PERSONAL_INFO = {
  fullName: 'Om Nitin Ghorapade',
  shortName: 'Om Ghorapade',
  initials: 'ONG',
  headline: 'B.Tech CSBS Undergraduate & CodeByte Technical Member',
  college: 'Tatyasaheb Kore Institute of Engineering and Technology (TKIET), Warananagar',
  collegeShort: 'TKIET Warananagar',
  department: 'Computer Science & Business Systems (CSBS)',
  curriculumNote: 'Industry-aligned curriculum designed in partnership with TCS',
  phone: '8551010755',
  phoneFormatted: '+91 85510 10755',
  email: 'omghorapade396@gmail.com',
  githubUrl: 'https://github.com/omghorpade396-oss',
  githubHandle: 'omghorpade396-oss',
  location: 'Warananagar, Kolhapur, Maharashtra',
  competition: 'GDG on Campus TKIET — Portfolio Fest 2026',
  resumePdfPath: '/resume/Om_Ghorapade_Resume.pdf',
  resumeFilename: 'Om_Ghorapade_Resume.pdf',
};

export interface SkillItem {
  id: string;
  name: string;
  category: 'programming' | 'ai' | 'creative' | 'cultural';
  role: string;
  description: string;
  accentHex: string;
  Logo: React.FC<{ className?: string }>;
}

export const SKILLS: SkillItem[] = [
  // Core Programming & Dev Tools
  {
    id: 'c-lang',
    name: 'C Language',
    category: 'programming',
    role: 'Core Programming',
    description: 'Strong foundation in procedural programming, memory concepts, control flow, and problem solving.',
    accentHex: '#00599C',
    Logo: CLogo,
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'programming',
    role: 'Primary Code Editor',
    description: 'Daily development environment configured with extensions, debugging workflows, and terminal integration.',
    accentHex: '#007ACC',
    Logo: VSCodeLogo,
  },
  {
    id: 'codeblocks',
    name: 'Code::Blocks',
    category: 'programming',
    role: 'C/C++ IDE',
    description: 'Structured C compilation, step-by-step debugging, and academic lab execution.',
    accentHex: '#2563EB',
    Logo: CodeBlocksLogo,
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'programming',
    role: 'Version Control',
    description: 'Basic Git & GitHub workflows for repository management, commits, and open-source collaboration.',
    accentHex: '#141413',
    Logo: GitHubLogo,
  },

  // AI-Assisted Development & Vibe Coding
  {
    id: 'ai-studio',
    name: 'Google AI Studio',
    category: 'ai',
    role: 'Prompt & Model Prototyping',
    description: 'Rapidly testing system instructions, structured outputs, and Gemini-powered workflows.',
    accentHex: '#1D4ED8',
    Logo: AIStudioLogo,
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    category: 'ai',
    role: 'Agentic Vibe Coding',
    description: 'End-to-end AI-assisted architecture, UI iteration, and rapid full-stack prototyping.',
    accentHex: '#141413',
    Logo: AntigravityLogo,
  },
  {
    id: 'gemini',
    name: 'Gemini',
    category: 'ai',
    role: 'Multimodal Reasoning',
    description: 'Research synthesis, code explanation, and multimodal problem solving.',
    accentHex: '#1D4ED8',
    Logo: GeminiLogo,
  },
  {
    id: 'claude',
    name: 'Claude',
    category: 'ai',
    role: 'Code & Writing Partner',
    description: 'Clean component structuring, refactoring, and precise technical documentation.',
    accentHex: '#D97757',
    Logo: ClaudeLogo,
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    category: 'ai',
    role: 'Ideation & Debugging',
    description: 'Interactive debugging, concept breakdown, and rapid brainstorming.',
    accentHex: '#10A37F',
    Logo: ChatGPTLogo,
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    category: 'ai',
    role: 'Algorithmic Reasoning',
    description: 'Step-by-step logic verification and C programming problem analysis.',
    accentHex: '#2563EB',
    Logo: DeepSeekLogo,
  },
  {
    id: 'kimi',
    name: 'Kimi',
    category: 'ai',
    role: 'Long-Context Synthesis',
    description: 'Analyzing long technical documents, study materials, and structured summaries.',
    accentHex: '#18181B',
    Logo: KimiLogo,
  },

  // Creative & Media Editing
  {
    id: 'adobe-express',
    name: 'Adobe Express',
    category: 'creative',
    role: 'Visual Design',
    description: 'Crafting clean event posters, social graphics, and branded presentation assets.',
    accentHex: '#F43F5E',
    Logo: AdobeExpressLogo,
  },
  {
    id: 'vn-editor',
    name: 'VN Editor',
    category: 'creative',
    role: 'Video Editing',
    description: 'Multi-track timeline editing, pacing, transitions, and campus event reels.',
    accentHex: '#0284C7',
    Logo: VNEditorLogo,
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'creative',
    role: 'Layouts & Decks',
    description: 'Designing pitch decks, club creatives, and visual documentation.',
    accentHex: '#00C4CC',
    Logo: CanvaLogo,
  },

  // Classical Arts
  {
    id: 'shastriya-sangit',
    name: 'Shastriya Sangit',
    category: 'cultural',
    role: 'Praveshika (3 Exams)',
    description: 'Formal training in Indian Classical Music, completing 3 Praveshika examinations with disciplined raga & taal practice.',
    accentHex: '#B45309',
    Logo: ShastriyaSangitLogo,
  },
];

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  category: 'Club Leadership' | 'Entrepreneurship & Innovation' | 'Classical Arts';
  period: string;
  summary: string;
  highlights: string[];
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'codebyte-member',
    title: 'Technical Member — CodeByte Coding Club',
    organization: 'TKIET Warananagar',
    category: 'Club Leadership',
    period: 'Active Member',
    summary:
      'Selected as a Technical Member of CodeByte, the student coding community at TKIET focused on algorithmic problem-solving and peer technical growth.',
    highlights: [
      'Selected through technical evaluation within the campus coding community',
      'Collaborates on coding sessions, peer debugging, and C-language fundamentals',
      'Supports technical club initiatives across CSBS & allied branches',
    ],
  },
  {
    id: 'iedc-illuminate',
    title: 'Illuminate by IIT Bombay',
    organization: 'IEDC TKIET & E-Cell IIT Bombay',
    category: 'Entrepreneurship & Innovation',
    period: 'Completed',
    summary:
      'Completed the entrepreneurship and startup-ideation workshop conducted under IEDC TKIET in association with E-Cell, IIT Bombay.',
    highlights: [
      'Explored business model framing, problem validation, and startup pitching',
      'Applied CSBS business-systems perspective to real-world venture concepts',
      'Verified by official completion certificate',
    ],
  },
  {
    id: 'iedc-diwali-challenge',
    title: 'Diwali Challenge 2026',
    organization: 'IEDC TKIET (Innovation & Entrepreneurship Cell)',
    category: 'Entrepreneurship & Innovation',
    period: '2026',
    summary:
      'Successfully completed the Diwali Challenge 2026 organized by the Innovation and Entrepreneurship Development Cell at TKIET.',
    highlights: [
      'Demonstrated creative problem-solving and rapid execution under challenge timelines',
      'Engaged with TKIET innovation ecosystem & peer builders',
      'Verified by official IEDC TKIET certificate',
    ],
  },
  {
    id: 'shastriya-sangit-praveshika',
    title: 'Shastriya Sangit — Praveshika (3 Exams Completed)',
    organization: 'Indian Classical Music Examination',
    category: 'Classical Arts',
    period: 'Certified (3 Levels)',
    summary:
      'Completed three formal examinations at the Praveshika level in Shastriya Sangit (Indian Classical Music), building deep focus, pattern recognition, and disciplined practice.',
    highlights: [
      'Cleared 3 structured classical music examinations',
      'Maintains balance between engineering academics and classical vocal/musical discipline',
      'Backed by 2 official Praveshika certificates',
    ],
  },
];

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  filterGroup: 'iedc' | 'music';
  badge: string;
  year: string;
  imagePath: string;
  filename: string;
  description: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-illuminate',
    title: 'Illuminate Entrepreneurship Bootcamp',
    issuer: 'E-Cell, IIT Bombay × IEDC TKIET',
    category: 'Innovation & Entrepreneurship',
    filterGroup: 'iedc',
    badge: 'IIT Bombay E-Cell',
    year: 'Bootcamp',
    imagePath: '/certificates/illuminate-iit-bombay.jpg',
    filename: 'public/certificates/illuminate-iit-bombay.jpg',
    description:
      'Certificate of Appreciation for successfully completing the Illuminate Entrepreneurship Bootcamp in association with E-Cell, IIT Bombay.',
  },
  {
    id: 'cert-diwali',
    title: 'Diwali Challenge 2026',
    issuer: 'IEDC TKIET Warananagar',
    category: 'Innovation & Creativity',
    filterGroup: 'iedc',
    badge: 'IEDC TKIET',
    year: '2026',
    imagePath: '/certificates/iedc-diwali-challenge-2026.jpg',
    filename: 'public/certificates/iedc-diwali-challenge-2026.jpg',
    description:
      'Certificate of Appreciation for participating in the Diwali Challenge 2026 organized by IEDC TKIET celebrating culture, creativity, and community.',
  },
  {
    id: 'cert-sangit-1',
    title: 'Shastriya Sangit — Praveshika Pratham',
    issuer: 'Akhil Bharatiya Gandharva Mahavidyalaya Mandal, Mumbai',
    category: 'Classical Arts (Vocal)',
    filterGroup: 'music',
    badge: '61/75 • Distinction',
    year: 'Nov 2024',
    imagePath: '/certificates/shastriya-sangit-praveshika-1.jpg',
    filename: 'public/certificates/shastriya-sangit-praveshika-1.jpg',
    description:
      'Official Result Card for Praveshika Pratham (Vocal) at Sriram Sangeet Vidyalaya, Baramati — scored 61/75 marks with Distinction grade.',
  },
  {
    id: 'cert-sangit-2',
    title: 'Shastriya Sangit — Praveshika Certificate II',
    issuer: 'Akhil Bharatiya Gandharva Mahavidyalaya Mandal, Mumbai',
    category: 'Classical Arts (Vocal)',
    filterGroup: 'music',
    badge: 'Praveshika Level',
    year: 'Certified',
    imagePath: '/certificates/shastriya-sangit-praveshika-2.jpg',
    filename: 'public/certificates/shastriya-sangit-praveshika-2.jpg',
    description:
      'Official certification for Praveshika examination in Shastriya Sangit (3 exams completed).',
  },
];
