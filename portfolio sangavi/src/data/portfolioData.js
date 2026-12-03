/**
 * Central Portfolio Data Configuration
 * --------------------------------------------------------------------------
 * Update configurable links (LinkedIn, project repositories, live demos,
 * research PDFs, and certificate links) here without editing UI components.
 */

export const siteConfig = {
  name: 'Sangavi Gunasekaran',
  shortMark: 'SG',
  roleTitle: 'Computer Science & Engineering Student',
  pillars: ['AI', 'Data Analytics', 'Research', 'Technology'],
  tagline: 'Exploring Intelligence. Transforming Data. Building Meaningful Solutions.',
  heroIntro:
    'I am a Computer Science and Engineering student passionate about Artificial Intelligence, Machine Learning, Data Science, and Analytics. I enjoy exploring emerging technologies, understanding real-world challenges, conducting research, and developing technology-driven solutions.',
  email: 'gsangavi20051@gmail.com',
  phone: '9025303064',
  phoneHref: 'tel:+919025303064',
  location: 'Theni, Tamil Nadu, India',
  githubUrl: 'https://github.com/gsangavi20051-alt',
  linkedinUrl: 'https://www.linkedin.com/in/sangavi-gunasekaran-62528a288',
  resumeUrl: '/Sangavi_Gunasekaran_Resume.pdf',
  resumeFileName: 'Sangavi_Gunasekaran_Resume.pdf',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const aboutData = {
  eyebrow: '01 / About',
  heading: 'Beyond the Code',
  paragraphs: [
    'I am pursuing a Bachelor of Engineering in Computer Science and Engineering at Avinashilingam Institute for Home Science and Higher Education for Women (2023–2027). My academic journey is anchored by a deep curiosity for how intelligent systems interpret complex information and turn raw data into practical decisions.',
    'Beyond coursework, I gravitate toward Artificial Intelligence, Machine Learning, Data Science, and Data Analytics—building practical applications like PrepTalk and Green Guard while exploring emerging ideas through formal research. Presenting research at national conferences and collaborating in high-pressure environments such as a 36-hour national hackathon have strengthened how I approach open-ended technical problems.',
    'I value continuous learning, structured problem-solving, thoughtful decision-making, leadership, and disciplined time management—principles I carry into every team, research paper, and software build.',
  ],
  highlights: [
    { label: 'Discipline', value: 'B.E. Computer Science & Engineering' },
    { label: 'Focus Areas', value: 'AI, Machine Learning & Data Analytics' },
    { label: 'Research Recognition', value: 'Best Paper Award — NCAIQBIT-26' },
    { label: 'Core Strengths', value: 'Time Management, Decision Making & Leadership' },
    { label: 'Base', value: 'Theni, Tamil Nadu, India' },
  ],
};

export const skillCategories = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core languages used for algorithmic problem-solving, web structure, and relational querying.',
    skills: ['Python', 'C', 'HTML', 'CSS', 'SQL'],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    description: 'Turning structured datasets into clear patterns, visual insights, and analytical findings.',
    skills: ['Power BI', 'Data Analysis', 'Data Mining'],
  },
  {
    id: 'ai-research',
    title: 'AI & Research',
    description: 'Foundational domains driving intelligent automation, predictive modeling, and technical inquiry.',
    skills: ['Machine Learning', 'Artificial Intelligence', 'Data Science', 'Automation'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    description: 'Development, experimentation, data mining, and authoring environments used across projects.',
    skills: ['VS Code', 'Weka', 'Turbo C', 'Jupyter Notebook', 'Scrom Builder'],
  },
];

export const projectsData = [
  {
    id: 'preptalk',
    index: 'PROJECT 01',
    title: 'PrepTalk – AI-Powered Career Readiness Platform',
    shortTitle: 'PrepTalk',
    category: 'Artificial Intelligence / Career Tech',
    summary:
      'An AI-powered interview preparation platform that conducts personalized mock interviews, analyzes speech and communication, evaluates resumes with ATS scoring, and provides real-time feedback to improve interview performance.',
    highlights: [
      'AI-powered interview preparation',
      'Resume evaluation & ATS scoring',
      'Speech and communication analysis',
      'Personalized real-time feedback',
    ],
    overview:
      'PrepTalk brings interview practice, communication assessment, and resume readiness into a single AI-assisted workflow. Rather than relying on static question banks, it adapts mock interviews and pairs spoken-response evaluation with Applicant Tracking System (ATS) resume scoring.',
    problemStatement:
      'Candidates—especially students transitioning from campus to industry—often lack structured, objective feedback on both how their resume screens in ATS pipelines and how clearly they communicate answers under interview conditions.',
    proposedSolution:
      'A unified career-readiness platform that evaluates resumes with ATS scoring, conducts personalized mock interview sessions, analyzes speech and communication delivery, and surfaces actionable real-time feedback.',
    keyFeatures: [
      'Personalized mock interview sessions tailored to candidate readiness',
      'Speech and communication analysis to identify delivery strengths and gaps',
      'Resume evaluation with structured ATS compatibility scoring',
      'Real-time, personalized feedback loop to guide iterative improvement',
    ],
    verifiedTechnologies: [
      'Verified scope: AI-driven mock interview engine, speech & communication analysis, ATS resume evaluation workflow (specific implementation stack not publicly specified in resume)',
    ],
    contribution:
      'Developed the AI-powered interview preparation workflow integrating personalized mock interviews, speech and communication analysis, ATS resume scoring, and real-time candidate feedback.',
    previewLabel: 'PrepTalk Interface Preview — Screenshot Placeholder',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'green-guard',
    index: 'PROJECT 02',
    title: 'Green Guard – Public Cleanliness & Waste Reporting System',
    shortTitle: 'Green Guard',
    category: 'Civic Tech / Environmental Sustainability',
    summary:
      'A system created to improve cleanliness in public areas. Users can capture photographs of waste in public places and upload them through the application. The system sends notifications to responsible authorities to help resolve the issue.',
    highlights: [
      'Environmental cleanliness',
      'Image-based reporting',
      'Public participation',
      'Authority notifications',
    ],
    overview:
      'Green Guard bridges everyday citizens and civic sanitation authorities through a direct, visual reporting loop designed to keep public spaces clean and accountable.',
    problemStatement:
      'Accumulated waste in public areas frequently goes unaddressed for long periods because citizens lack a simple, immediate way to document the issue visually and route it to the responsible authority.',
    proposedSolution:
      'An accessible reporting application where citizens capture and upload photographs of public waste, triggering automated notifications to responsible authorities so cleanup action can be initiated quickly.',
    keyFeatures: [
      'Direct camera/photo capture and upload for waste incidents in public spaces',
      'Automated notification dispatch to responsible civic authorities',
      'Community-driven reporting designed to encourage active public participation',
      'Streamlined issue reporting workflow from discovery to authority alert',
    ],
    verifiedTechnologies: [
      'Verified scope: Application-based photo capture/upload and authority notification workflow (specific implementation stack not publicly specified in resume)',
    ],
    contribution:
      'Designed and built the civic waste-reporting workflow enabling photo uploads by community members and timely notification routing to responsible authorities.',
    previewLabel: 'Green Guard Application Preview — Screenshot Placeholder',
    githubUrl: '',
    liveDemoUrl: '',
  },
];

export const researchData = [
  {
    id: 'research-01',
    index: 'RESEARCH 01',
    title:
      'A Systematic Review on E-Waste and the Need for Green Electronics in a Sustainable Future',
    category: 'Environmental Sustainability / Green Electronics',
    venue: 'National Conference',
    recognition: null,
    summary:
      'A systematic review exploring electronic waste challenges and the critical importance of adopting sustainable green electronics.',
    abstract:
      'Rapid hardware turnover and growing global consumption of electronic devices have intensified electronic waste accumulation and its environmental footprint. This systematic review synthesizes existing literature on e-waste trends, lifecycle impacts, and the imperative for green electronics—examining sustainable design, material choices, and responsible lifecycle practices for an environmentally resilient technology ecosystem.',
    tags: [
      'E-Waste Management',
      'Green Electronics',
      'Systematic Review',
      'Sustainable Computing',
    ],
    documentUrl: '',
  },
  {
    id: 'research-02',
    index: 'RESEARCH 02',
    title:
      'Federated Learning, Reinforcement Learning, and Quantum Computing for Data Centre Intelligence',
    category: 'Artificial Intelligence / Emerging Technologies',
    venue: 'NCAIQBIT-26 National Conference, Karpagam Academy of Higher Education',
    recognition: 'Best Paper Award – NCAIQBIT-26 National Conference',
    summary:
      'Research exploring Federated Learning, Reinforcement Learning, and Quantum Computing approaches for Data Centre Intelligence.',
    abstract:
      'Modern data centres face increasing complexity in workload orchestration, resource efficiency, and distributed intelligence. This research investigates how Federated Learning (privacy-preserving collaborative learning), Reinforcement Learning (adaptive control and decision-making), and Quantum Computing paradigms can converge to advance Data Centre Intelligence. Presented at the NCAIQBIT-26 National Conference, where it received the Best Paper Award.',
    tags: [
      'Federated Learning',
      'Reinforcement Learning',
      'Quantum Computing',
      'Data Centre Intelligence',
    ],
    documentUrl: '',
  },
];

export const experienceData = [
  {
    id: 'nebula-knowlab',
    index: '01',
    company: 'Nebula KnowLab',
    role: 'Software Development Intern',
    period: 'May 2026 – July 2026',
    description:
      'Developed software solutions integrating AI, Machine Learning, and automation concepts. Built and tested Python-based applications for data processing and workflow automation.',
    focus: ['AI & Machine Learning', 'Python', 'Data Processing', 'Workflow Automation'],
  },
  {
    id: 'skypark-itech',
    index: '02',
    company: 'Skypark iTech',
    role: 'Cyber Security Intern',
    period: 'May 2025',
    description:
      'Gained practical exposure to TCP/IP, DNS, DHCP, routing, and switching concepts. Worked with Linux systems for user management, file permissions, and network administration.',
    focus: ['TCP/IP & Networking', 'DNS / DHCP', 'Linux Administration', 'Cyber Security'],
  },
  {
    id: 'corizo',
    index: '03',
    company: 'Corizo',
    role: 'Web Development Intern',
    period: 'September 2024 – October 2024',
    description:
      'Designed and developed responsive websites using HTML, CSS, JavaScript, and Bootstrap. Built interactive and user-friendly web interfaces with a focus on responsive design.',
    focus: ['HTML & CSS', 'JavaScript', 'Bootstrap', 'Responsive UI'],
  },
  {
    id: 'pec',
    index: '04',
    company: 'PEC',
    role: 'Python Programming',
    period: 'March 2024',
    description:
      'Gained practical experience in Python programming through coding exercises and mini-projects. Developed Python programs using core concepts such as variables, loops, functions, and object-oriented programming.',
    focus: ['Python Core', 'Object-Oriented Programming', 'Mini-Projects'],
  },
];

export const achievementsData = [
  {
    id: 'best-paper',
    index: 'ACHIEVEMENT 01',
    title: 'Best Paper Award',
    event: 'NCAIQBIT-26 National Conference',
    institution: 'Karpagam Academy of Higher Education',
    detail:
      'Awarded Best Paper for research on Federated Learning, Reinforcement Learning, and Quantum Computing for Data Centre Intelligence.',
    highlightTag: 'Research Excellence',
  },
  {
    id: 'hackathon-finalist',
    index: 'ACHIEVEMENT 02',
    title: 'Top 30 Finalist',
    event: '36-Hour National Hackathon',
    institution: 'Karpagam Academy',
    detail:
      'Selected among the Top 30 Finalists in a 36-hour national-level hackathon for the project "Kural AI – Voice-First Tamil Platform".',
    projectTag: 'Project: Kural AI – Voice-First Tamil Platform',
    highlightTag: 'National Hackathon',
  },
];

export const educationData = [
  {
    id: 'be-cse',
    period: '2023–2027',
    degree: 'Bachelor of Engineering — Computer Science and Engineering',
    institution:
      'Avinashilingam Institute for Home Science and Higher Education for Women',
    scoreLabel: 'CGPA',
    scoreValue: '8.15',
  },
  {
    id: 'hslc',
    period: '2021–2023',
    degree: 'Higher Secondary Education (HSLC)',
    institution: 'Santiniketan Matriculation Higher Secondary School',
    scoreLabel: 'Percentage',
    scoreValue: '77.8%',
  },
];

export const certificationsData = [
  {
    id: 'cert-iiot',
    title: 'Introduction to Industry 4.0 and Industrial Internet of Things',
    issuer: 'NPTEL',
    category: 'Emerging Technologies & IoT',
    credentialUrl: '',
  },
  {
    id: 'cert-python',
    title: 'Foundation of Python',
    issuer: 'Infosys Springboard',
    category: 'Programming',
    credentialUrl: '',
  },
  {
    id: 'cert-privacy',
    title: 'Privacy and Security in Online Social Media',
    issuer: 'NPTEL',
    category: 'Cyber Security & Privacy',
    credentialUrl: '',
  },
  {
    id: 'cert-aws',
    title: 'AWS Simulearn',
    issuer: 'AWS Training',
    category: 'Cloud Architecture & Practice',
    credentialUrl: '',
  },
];
