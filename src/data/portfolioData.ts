export interface InterestNode {
  id: string;
  label: string;
  tagline: string;
  description: string;
  focusArea: string;
}

export interface SkillItem {
  name: string;
  note: string;
  iconKey: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'blue' | 'violet' | 'cyan';
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  description: string;
  highlights: string[];
  tags: string[];
  visualVariant: 'englishway' | 'sofra' | 'portfolio' | 'gamedev';
  accentColor: string;
  demoPlaceholderLabel: string;
  repoPlaceholderLabel: string;
}

export interface JourneyPhase {
  phase: string;
  title: string;
  focus: string;
  description: string;
  tools: string[];
}

export interface ContactChannel {
  id: string;
  label: string;
  placeholderValue: string;
  note: string;
  iconKey: 'mail' | 'github' | 'send' | 'globe';
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
] as const;

export const PERSONAL_INFO = {
  brandName: 'SHAHJAHON',
  fullName: 'Shahjahon Komilov',
  shortRole: 'Creative Developer & Technology Enthusiast',
  roles: [
    'Student',
    'Aspiring Full-Stack Developer',
    'Creative Technology Enthusiast',
    'Future Software Engineer',
  ],
  statusText: 'Available for Creative Projects',
  heroHeadline: 'Building Digital Experiences Beyond Imagination.',
  heroSubtitle:
    'I turn ideas into interactive digital experiences through code, creativity, and technology.',
};

export const ABOUT_CONTENT = {
  headline: 'More Than Just Code.',
  paragraphs: [
    "I'm Shahjahon, a technology enthusiast and aspiring developer passionate about building digital experiences.",
    'I enjoy exploring programming, experimenting with new technologies, designing modern interfaces, and transforming creative ideas into real projects.',
    'My journey is driven by curiosity, creativity, and the desire to build something meaningful.',
  ],
};

export const INTEREST_NODES: InterestNode[] = [
  {
    id: 'web-dev',
    label: 'Web Development',
    tagline: 'Architecture from markup to interactive systems',
    description:
      'Building responsive, accessible web interfaces and learning how full-stack applications connect data, authentication, and design.',
    focusArea: 'Frontend + Backend Foundations',
  },
  {
    id: 'ai',
    label: 'Artificial Intelligence',
    tagline: 'Human creativity amplified by intelligent tools',
    description:
      'Experimenting with modern AI development workflows like Antigravity and Claude Code to accelerate prototyping and problem-solving.',
    focusArea: 'AI-Assisted Workflows',
  },
  {
    id: 'ui-ux',
    label: 'Modern UI/UX Design',
    tagline: 'Clarity, rhythm, and tactile digital surfaces',
    description:
      'Studying clean typography, visual hierarchy, glassmorphism, and micro-interactions that make software feel effortless.',
    focusArea: 'Visual Systems & Motion',
  },
  {
    id: '3d-web',
    label: '3D Web Experiences',
    tagline: 'Spatial computing inside the browser',
    description:
      'Exploring Three.js scenes, particle fields, and interactive lighting to transform static pages into memorable digital spaces.',
    focusArea: 'Three.js & WebGL',
  },
  {
    id: 'game-dev',
    label: 'Game Development',
    tagline: 'Real-time mechanics & responsive feel',
    description:
      'Building CS2-inspired gameplay experiments in C# to understand physics, state management, and real-time player feedback.',
    focusArea: 'C# & Gameplay Systems',
  },
  {
    id: 'innovation',
    label: 'Technology & Innovation',
    tagline: 'Always learning what comes next',
    description:
      'Driven by continuous curiosity — testing new frameworks, refining fundamentals, and turning bold concepts into working prototypes.',
    focusArea: 'Continuous Growth',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Crafting responsive interfaces, clean layouts, and fluid motion.',
    accent: 'blue',
    items: [
      { name: 'HTML5', note: 'Semantic structure & accessibility', iconKey: 'code' },
      { name: 'CSS3 & Tailwind', note: 'Responsive systems & glass aesthetics', iconKey: 'palette' },
      { name: 'JavaScript', note: 'DOM interactivity & async logic', iconKey: 'sparkles' },
      { name: 'Modern UI/UX', note: 'Layout hierarchy & interaction design', iconKey: 'layout' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Exploring application logic, data persistence, and user flows.',
    accent: 'violet',
    items: [
      { name: 'Authentication Concepts', note: 'Sign-in flows explored in EnglishWay', iconKey: 'shield' },
      { name: 'Database Fundamentals', note: 'Structured data storage & queries', iconKey: 'database' },
      { name: 'Python Scripting', note: 'Core logic & backend exploration', iconKey: 'terminal' },
      { name: 'Full-Stack Architecture', note: 'Connecting frontend UI with data', iconKey: 'layers' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages I use to learn, experiment, and build projects.',
    accent: 'cyan',
    items: [
      { name: 'JavaScript', note: 'Web & interactive browser apps', iconKey: 'braces' },
      { name: 'Python', note: 'Clean logic & automation exploration', iconKey: 'cpu' },
      { name: 'C#', note: 'Game development & OOP concepts', iconKey: 'gamepad' },
      { name: 'HTML / CSS', note: 'Foundational web craftsmanship', iconKey: 'globe' },
    ],
  },
  {
    id: 'creative',
    title: 'Creative Technology',
    subtitle: 'Blending code with spatial graphics, motion, and game mechanics.',
    accent: 'blue',
    items: [
      { name: 'Three.js', note: 'Real-time 3D scenes & particle systems', iconKey: 'box' },
      { name: 'GSAP & ScrollTrigger', note: 'Choreographed motion storytelling', iconKey: 'wand' },
      { name: 'Interactive 3D Web', note: 'Mouse-reactive lighting & depth', iconKey: 'orbit' },
      { name: 'Game Experiments', note: 'CS2-inspired C# mechanics study', iconKey: 'crosshair' },
    ],
  },
  {
    id: 'ai-tools',
    title: 'AI Development Tools',
    subtitle: 'Leveraging modern developer tools to iterate faster and learn deeper.',
    accent: 'violet',
    items: [
      { name: 'Antigravity', note: 'AI-assisted engineering & iteration', iconKey: 'zap' },
      { name: 'Claude Code', note: 'Agentic coding & exploration', iconKey: 'bot' },
      { name: 'VS Code', note: 'Primary development environment', iconKey: 'monitor' },
      { name: 'AI Prototyping', note: 'Creative rapid concept building', iconKey: 'workflow' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'englishway',
    index: '01',
    title: 'EnglishWay',
    category: 'Educational Platform Concept',
    status: 'Personal Concept Build',
    summary:
      'An educational website concept designed to make learning English structured and engaging, featuring authentication and database functionality.',
    description:
      'EnglishWay is an interactive educational platform concept built to explore full-stack web fundamentals. It focuses on clean learner onboarding, user authentication flows, structured lesson organization, and persistent progress stored through database functionality.',
    highlights: [
      'Designed clean user authentication and account session flows',
      'Explored database-backed content and learner progress persistence',
      'Crafted a distraction-free, modern educational UI focused on clarity',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Authentication', 'Database'],
    visualVariant: 'englishway',
    accentColor: '#3b82f6',
    demoPlaceholderLabel: 'Live Demo — URL Placeholder (Coming Soon)',
    repoPlaceholderLabel: 'Repository — Link Placeholder',
  },
  {
    id: 'sofra',
    index: '02',
    title: 'Sofra',
    category: 'Culinary Digital Experience',
    status: 'Concept & UI Exploration',
    summary:
      'A premium restaurant menu and interactive ordering website concept combining refined dark aesthetics with effortless dish discovery.',
    description:
      'Sofra reimagines how guests browse a restaurant menu online. Designed with atmospheric dark surfaces, clear typography, intuitive category filtering, and an interactive ordering flow, the project prioritizes visual appetite and responsive usability across mobile and desktop.',
    highlights: [
      'Atmospheric editorial layout tailored for modern hospitality',
      'Interactive menu exploration and streamlined ordering UX concept',
      'Responsive design crafted for effortless mobile table-side browsing',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'UI/UX Design', 'Interactive Menu'],
    visualVariant: 'sofra',
    accentColor: '#38bdf8',
    demoPlaceholderLabel: 'Live Demo — URL Placeholder (Coming Soon)',
    repoPlaceholderLabel: 'Repository — Link Placeholder',
  },
  {
    id: 'personal-portfolio',
    index: '03',
    title: 'Personal Portfolio',
    category: 'Interactive Digital Experience',
    status: 'Active Showcase',
    summary:
      'A futuristic personal digital space combining real-time Three.js 3D graphics, GSAP scroll choreography, and custom design architecture.',
    description:
      'Built as an original digital identity for Shahjahon Komilov, this project explores how WebGL shaders, particle fields, smooth scrolling, magnetic interactions, and disciplined dark glassmorphism come together without sacrificing accessibility or performance.',
    highlights: [
      'Interactive Three.js 3D kinetic sculpture and particle environment',
      'GSAP ScrollTrigger horizontal timeline and staggered text reveals',
      'Responsive architecture honoring prefers-reduced-motion accessibility',
    ],
    tags: ['React', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind CSS'],
    visualVariant: 'portfolio',
    accentColor: '#8b5cf6',
    demoPlaceholderLabel: 'Current Experience — Active Build',
    repoPlaceholderLabel: 'Repository — Link Placeholder',
  },
  {
    id: 'game-dev',
    index: '04',
    title: 'Game Development',
    category: 'CS2-Inspired C# Experiment',
    status: 'Experimental Prototype',
    summary:
      'A CS2-inspired tactical game development experiment in C#, exploring player movement, aiming feel, and core gameplay systems.',
    description:
      'Inspired by modern competitive tactical shooters like Counter-Strike 2, this personal experiment dives into C# game programming fundamentals — testing responsive first-person mechanics, spatial awareness, and clean system structure.',
    highlights: [
      'Experimented with C# object-oriented architecture for game entities',
      'Studied responsive player controls and tactical feedback loops',
      'Learned real-time state handling and precision game logic',
    ],
    tags: ['C#', 'Game Mechanics', '3D Spatial Logic', 'Prototype'],
    visualVariant: 'gamedev',
    accentColor: '#60a5fa',
    demoPlaceholderLabel: 'Showcase Build — Placeholder (In Progress)',
    repoPlaceholderLabel: 'Repository — Link Placeholder',
  },
];

export const JOURNEY_PHASES: JourneyPhase[] = [
  {
    phase: 'Phase 01',
    title: 'Discovering Technology',
    focus: 'Curiosity & First Sparks',
    description:
      'Developing a deep fascination with how websites, apps, and games work behind the screen — sparking the drive to create rather than just consume.',
    tools: ['Digital Curiosity', 'Design Observation', 'Problem Solving'],
  },
  {
    phase: 'Phase 02',
    title: 'Learning Programming',
    focus: 'Logic & Foundations',
    description:
      'Writing first lines of code and understanding programming fundamentals — variables, control flow, functions, and structured thinking across languages.',
    tools: ['Python', 'C#', 'JavaScript', 'VS Code'],
  },
  {
    phase: 'Phase 03',
    title: 'Exploring Web Development',
    focus: 'Interfaces & Full-Stack Concepts',
    description:
      'Building real interfaces with HTML, CSS, and JavaScript while learning how authentication and databases power full-stack web experiences.',
    tools: ['HTML', 'CSS', 'JavaScript', 'Databases'],
  },
  {
    phase: 'Phase 04',
    title: 'Experimenting with AI Tools',
    focus: 'Next-Gen Workflows',
    description:
      'Integrating modern AI development tools into my learning workflow to explore complex architectures, iterate faster, and push creative ambition.',
    tools: ['Antigravity', 'Claude Code', 'AI Workflows'],
  },
  {
    phase: 'Phase 05',
    title: 'Building Personal Projects',
    focus: 'Turning Ideas Into Reality',
    description:
      'Bringing concepts like EnglishWay, Sofra, interactive 3D web experiences, and C# game prototypes to life through hands-on building.',
    tools: ['EnglishWay', 'Sofra', 'Three.js', 'C# Experiments'],
  },
  {
    phase: 'Phase 06',
    title: 'Continuing to Improve',
    focus: 'The Path Ahead',
    description:
      'Staying humble, curious, and consistent — sharpening software engineering fundamentals and aiming to build extraordinary digital products.',
    tools: ['Full-Stack Growth', '3D Web', 'Software Engineering'],
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    placeholderValue: 'shahjahon.placeholder@example.com',
    note: 'Placeholder email — replace with verified address',
    iconKey: 'mail',
  },
  {
    id: 'github',
    label: 'GitHub',
    placeholderValue: 'github.com/shahjahon-placeholder',
    note: 'Placeholder profile — awaiting real repository URL',
    iconKey: 'github',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    placeholderValue: 't.me/shahjahon_placeholder',
    note: 'Placeholder handle — awaiting verified username',
    iconKey: 'send',
  },
  {
    id: 'social',
    label: 'Social Media',
    placeholderValue: 'linkedin.com/in/shahjahon-placeholder',
    note: 'Placeholder social profile',
    iconKey: 'globe',
  },
];
