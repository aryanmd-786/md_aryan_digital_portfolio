export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI / ML' | 'Full Stack' | 'Web Platform';
  technologies: string[];
  description: string;
  features: string[];
  architecture?: string[];
  githubUrl?: string;
  stats?: { label: string; value: string }[];
  highlight: string;
}

export interface Experience {
  id: string;
  role: string;
  organisation: string;
  collaboration: string;
  period: string;
  type: string;
  responsibilities: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  campus?: string;
  period: string;
  score?: string;
  details: string;
}

export interface Certification {
  id: string;
  title: string;
  category: string;
  badge: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: 'MD ARYAN',
    displaySurname: 'ARYAN',
    prefix: 'MD',
    title: 'Software Developer & AI/ML Enthusiast',
    headline: 'Building scalable, intelligent digital solutions for the future.',
    summary:
      'M.Sc. Informatics student at the University of Delhi with a BCA background and hands-on experience in web development, Python, AI/ML, and backend technologies. Built production-grade projects including an AI Resume Analyzer, AI Resume Builder, and Digital Saathi — an elder-friendly digital literacy platform. Dedicated to creating high-performance, human-centered systems with cutting-edge artificial intelligence.',
    shortBio:
      'I build intelligent, user-centric and scalable digital solutions using modern technologies and AI.',
    email: 'aryanmd957650@gmail.com',
    phone: '+91-9576501936',
    location: 'Delhi, India',
    github: 'https://github.com/aryanmd-786',
    linkedin: 'https://linkedin.com/in/md-aryan-7a551b2b0/',
    cvPath: '/assets/md-aryan-cv.pdf',
    images: {
      hero: '/assets/01-hero-portrait.png',
      about: '/assets/02-about-sunglasses.webp',
      journey: '/assets/03-journey-laptop.png',
    },
  },

  technicalBadges: [
    { title: 'WEB DEVELOPMENT', icon: 'Code2', desc: 'Modern responsive SPAs & clean architecture' },
    { title: 'AI / ML', icon: 'Cpu', desc: 'NLP, Scikit-Learn & predictive modeling' },
    { title: 'BACKEND DEVELOPMENT', icon: 'Layers', desc: 'REST APIs, Node.js & Flask servers' },
    { title: 'DATA SCIENCE', icon: 'Database', desc: 'Pandas, NumPy, data pipelines & SQL' },
  ],

  skills: {
    programming: [
      { name: 'Python', level: 'Primary', desc: 'AI/ML algorithms, Flask, Pandas, Data pipelines' },
      { name: 'JavaScript', level: 'Primary', desc: 'Modern ES6+, DOM manipulation, asynchronous programming' },
      { name: 'C', level: 'Foundational', desc: 'Low-level systems, memory management, pointers' },
      { name: 'C++', level: 'Core', desc: 'Object-oriented programming, data structures & algorithms' },
      { name: 'SQL', level: 'Proficient', desc: 'Relational queries, schema design, query optimization' },
    ],
    frontend: [
      { name: 'HTML5', level: 'Semantic', desc: 'Clean accessible markup, SEO, ARIA standards' },
      { name: 'CSS3', level: 'Advanced', desc: 'Flexbox, CSS Grid, animations, responsive design' },
      { name: 'Bootstrap', level: 'Proficient', desc: 'Rapid prototyping, grid system, UI utilities' },
    ],
    backend: [
      { name: 'Node.js', level: 'Core', desc: 'Event-driven runtime, scalable backend microservices' },
      { name: 'Express.js', level: 'Proficient', desc: 'Routing, middleware pipelines, security headers' },
      { name: 'Flask', level: 'Proficient', desc: 'Python microframework for AI service integrations' },
      { name: 'EJS', level: 'Templating', desc: 'Server-side rendering and dynamic HTML templating' },
      { name: 'REST APIs', level: 'Architectural', desc: 'Stateless API architecture, JSON contracts' },
    ],
    database: [
      { name: 'MongoDB', level: 'NoSQL', desc: 'Document schemas, aggregation pipelines, collections' },
      { name: 'Mongoose', level: 'ODM', desc: 'Schema modeling, validation hooks, relationships' },
      { name: 'SQLite', level: 'Embedded', desc: 'Lightweight persistent relational storage' },
    ],
    aiml: [
      { name: 'Machine Learning Fundamentals', level: 'Core', desc: 'Supervised & unsupervised algorithms' },
      { name: 'NLP (Natural Language Processing)', level: 'Specialized', desc: 'Tokenization, POS tagging, entity recognition' },
      { name: 'Scikit-Learn', level: 'Proficient', desc: 'Model training, feature engineering, classification' },
      { name: 'spaCy', level: 'Proficient', desc: 'Industrial-strength text processing & linguistic analysis' },
      { name: 'NLTK', level: 'Proficient', desc: 'Corpus analysis, stopword removal, stemming' },
      { name: 'Pandas & NumPy', level: 'Core', desc: 'High-performance vector operations & tabular analytics' },
    ],
    tools: [
      { name: 'Git & GitHub', level: 'Workflow', desc: 'Version control, branch workflows, collaborative repos' },
      { name: 'VS Code', level: 'IDE', desc: 'Debugger configuration, linting, extensions' },
    ],
  },

  experiences: [
    {
      id: 'exp-1',
      role: 'AI / ML Virtual Intern',
      organisation: 'Edunet Foundation',
      collaboration: 'In collaboration with AICTE & IBM SkillsBuild',
      period: 'Dec 2025 – Jan 2026',
      type: 'Internship • Remote',
      responsibilities: [
        'Built a Flask-based application that generated ATS-optimized resumes with AI-powered summaries and role-specific bullet points.',
        'Implemented backend form handling, session management, multi-template preview, and automated PDF export.',
        'Completed internship milestones, architectural reviews, and final project demonstration with honors.',
      ],
      technologies: ['Python', 'Flask', 'AICTE / IBM SkillsBuild', 'NLP', 'Session Mgmt', 'PDF Generation'],
    },
    {
      id: 'exp-2',
      role: 'Frontend Virtual Intern',
      organisation: 'Edunet Foundation',
      collaboration: 'In collaboration with AICTE & IBM SkillsBuild',
      period: 'Aug 2025 – Sept 2025',
      type: 'Internship • Remote',
      responsibilities: [
        'Designed and developed responsive web pages using modern HTML, CSS, and JavaScript standards.',
        'Applied core frontend development concepts to build structured, accessible, and user-friendly web interfaces.',
        'Optimized cross-browser rendering, responsive breakpoints, and interactive user interactions.',
      ],
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Semantic Design', 'Git'],
    },
  ] as Experience[],

  projects: [
    {
      id: 'proj-ai-resume-analyzer',
      title: 'AI Resume Analyzer',
      subtitle: 'Intelligent ATS evaluation & natural language skill extraction engine',
      category: 'AI / ML',
      technologies: ['Python', 'Flask', 'spaCy', 'NLTK', 'Scikit-Learn'],
      description:
        'An AI-powered resume analysis system designed to evaluate applicant resumes against job descriptions, calculate semantic matching scores, and generate structured actionable feedback.',
      features: [
        'Automated ATS resume parsing and structured information extraction',
        'NLP-based skill extraction using spaCy entity recognition and NLTK text processing',
        'Job description keyword comparison and similarity scoring with Scikit-Learn',
        'Structured recommendations for improving candidate ATS match rate',
      ],
      architecture: [
        'Text extraction layer handles multi-format inputs',
        'Linguistic tokenization & lemmatization via spaCy and NLTK',
        'Vectorization & TF-IDF similarity calculation via Scikit-Learn',
        'Flask REST API providing immediate structured scoring and gap analysis',
      ],
      githubUrl: 'https://github.com/aryanmd-786',
      highlight: 'Evaluates resumes against job descriptions with NLP skill extraction',
      stats: [
        { label: 'Analysis Time', value: '< 1.2s' },
        { label: 'NLP Framework', value: 'spaCy 3.x' },
        { label: 'Evaluation Model', value: 'Vector Sim' },
      ],
    },
    {
      id: 'proj-digital-saathi',
      title: 'Digital Saathi',
      subtitle: 'Elder-friendly digital literacy & empowerment web platform',
      category: 'Web Platform',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Node.js', 'MongoDB'],
      description:
        'An elder-friendly digital literacy platform designed to help senior citizens learn smartphone basics, digital payments, social-media usage, and cybersecurity through simplified, compassionate UX.',
      features: [
        'Step-by-step smartphone basics and visual hardware tutorials',
        'WhatsApp and Facebook tutorials with high-contrast accessibility mode',
        'Interactive digital payments guide covering UPI security and safe banking',
        'Voice/audio guided learning and interactive safe practice simulator',
        'Volunteer assistance request and administrative feedback management workflows',
      ],
      architecture: [
        'Elder-optimized UI with large tap targets, high contrast, and readable type',
        'Node.js & Express RESTful API backend managing courses and help queries',
        'MongoDB document storage for users, volunteer assignments, and guide modules',
        'Role-based volunteer coordination system for in-person and digital support',
      ],
      githubUrl: 'https://github.com/aryanmd-786',
      highlight: 'Empowering senior citizens through accessible digital literacy workflows',
      stats: [
        { label: 'Accessibility', value: 'WCAG AAA' },
        { label: 'Modules', value: '8 Core Guides' },
        { label: 'Support System', value: 'Volunteer Desk' },
      ],
    },
    {
      id: 'proj-ai-resume-builder',
      title: 'AI Resume Builder',
      subtitle: 'Professional form-driven resume creation & automated PDF generation',
      category: 'Full Stack',
      technologies: ['Python', 'Streamlit', 'SQLite', 'ReportLab'],
      description:
        'A professional resume creation application that enables users to generate polished, ATS-ready resumes with structured personal and professional data, live multi-template previews, and instant PDF export.',
      features: [
        'Form-based information collection for work history, skills, and education',
        'Multiple professional ATS-optimized resume layout templates',
        'Real-time live preview rendering with custom typography and formatting',
        'Automated high-fidelity PDF export with clean vector layout via ReportLab',
        'Local SQLite storage for profile saving and quick updates',
      ],
      architecture: [
        'Streamlit interactive reactive user interface',
        'Dynamic resume document assembler powered by ReportLab PDF engine',
        'SQLite local persistence for saving multiple resume draft versions',
        'Clean, job-oriented typographic layouts tested across ATS parsers',
      ],
      githubUrl: 'https://github.com/aryanmd-786',
      highlight: 'Fast, ATS-ready resume generation with multi-template styling',
      stats: [
        { label: 'PDF Engine', value: 'ReportLab' },
        { label: 'Storage', value: 'SQLite' },
        { label: 'Interface', value: 'Streamlit' },
      ],
    },
  ] as Project[],

  education: [
    {
      id: 'edu-msc',
      degree: 'M.Sc. Informatics',
      institution: 'University of Delhi',
      campus: 'Institute of Informatics and Communication (IIC), South Campus',
      period: '2026 – Present',
      details:
        'Advanced postgraduate studies in computing systems, algorithmic informatics, machine intelligence, distributed networks, and modern software architectures at Delhi University South Campus.',
    },
    {
      id: 'edu-bca',
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Anugrah Narayan College (A.N. College), Patna',
      period: '2023 – 2026',
      score: '69%',
      details:
        'Comprehensive foundation in computer applications, object-oriented programming, data structures, web development, relational database systems, and software engineering.',
    },
    {
      id: 'edu-inter',
      degree: 'Intermediate of Science (10+2)',
      institution: 'Islamia High School, Siwan / BSEB',
      period: '2020 – 2022',
      score: '77%',
      details:
        'Focus on Science stream with Mathematics, Physics, and Chemistry under Bihar School Examination Board.',
    },
  ] as Education[],

  certifications: [
    {
      id: 'cert-1',
      title: 'Artificial Intelligence Fundamentals',
      category: 'AI & Data Intelligence',
      badge: 'AI Core',
    },
    {
      id: 'cert-2',
      title: 'Bootcamp on Blockchain Technology',
      category: 'Distributed Systems & Web3',
      badge: 'Blockchain',
    },
    {
      id: 'cert-3',
      title: 'Oracle Certified Professional',
      category: 'Database & Enterprise Systems',
      badge: 'Oracle',
    },
    {
      id: 'cert-4',
      title: 'Web Design and Development',
      category: 'Full Stack & Frontend Systems',
      badge: 'Full Stack',
    },
    {
      id: 'cert-5',
      title: 'Course on Computer Concepts (CCC)',
      category: 'Computer Fundamentals',
      badge: 'Computing',
    },
  ] as Certification[],
};
