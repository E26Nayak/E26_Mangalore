export type SchoolId = 'tech' | 'design' | 'marketing';

export interface CareerPillar {
  id: 'training' | 'internship' | 'hiring';
  number: string;
  subtitle: string;
  headline: string;
  description: string;
  badge: string;
  highlights: string[];
  ctaLabel: string;
  accentGradient: string;
}

export interface OfficialProgramme {
  code: string;
  id: string;
  title: string;
  schoolId: SchoolId;
  schoolLabel: string;
  tools: string[];
  modules: { label: string; detail: string }[];
  project: string;
  fee3Months: string | null;
  fee6Months: string;
  path3Note?: string;
  path6Note: string;
  accentColor: string;
}

export interface InternshipTrack {
  id: string;
  code: string;
  title: string;
  school: string;
  schoolId: SchoolId;
  duration: string;
  mode: string;
  fee3Months: string | null;
  fee6Months: string;
  pathNote: string;
  summary: string;
  project: string;
  skills: string[];
  modules: { label: string; detail: string }[];
  accentColor: string;
}

export interface OpenRole {
  id: string;
  title: string;
  department: 'Engineering' | 'AI & Data' | 'Design & Brand' | 'Cybersecurity' | 'Infra & Growth';
  location: string;
  type: string;
  experience: string;
  summary: string;
  stack: string[];
  responsibilities: string[];
}

export interface AcademyCourse {
  id: string;
  code: string;
  title: string;
  mode: 'Offline / Online / Hybrid';
  duration: string;
  fee3Months: string | null;
  fee6Months: string;
  featured?: boolean;
  bannerColor: string;
  textColor?: 'light' | 'dark';
  accentPillColor: string;
  description: string;
  project: string;
  tools: string[];
  syllabus: { module: string; topics: string }[];
  illustrationType:
    | 'creative-studio'
    | 'graphic-ai'
    | 'branding'
    | 'uiux'
    | 'video'
    | 'tech-core'
    | 'marketing-growth';
}

export interface TrainingSchool {
  id: SchoolId;
  name: string;
  shortName: string;
  tagline: string;
  heroTitle: string;
  heroItalic?: string;
  heroSub: string;
  theme: 'cosmic-tech' | 'editorial-color' | 'crisp-growth';
  accentHex: string;
  stats: { value: string; label: string }[];
  whyTitle: string;
  whyItems: { title: string; detail: string; accent: string }[];
  courses: AcademyCourse[];
}

export interface SuccessStory {
  id: string;
  name: string;
  role: string;
  track: string;
  outcomeBadge: string;
  projectBuilt: string;
  quote: string;
  image: string;
}

export interface AcademyBlog {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  image: string;
  paragraphs: string[];
}

export const ACADEMY_REGISTRATION_INFO = {
  tagline: 'LEARN TODAY. LEAD TOMORROW.',
  heroHeadline: 'BUILD YOUR FUTURE IN TECHNOLOGY.',
  modes: 'OFFLINE / ONLINE / HYBRID',
  phoneDisplay: '+91 7337753124',
  phoneRaw: '917337753124',
  email: 'academy@e26media.com',
  website: 'www.e26media.com',
  address: 'Shalimar Complex, Kankanady, Mangalore, Karnataka',
  formUrl: 'https://forms.gle/2XjzBBi82HvbuC4Z7',
  cyberNote: 'Cybersecurity: 6 months = 3 months training + 3 months internship (3 months not offered).',
  disclaimer:
    'Confirm course fees, payment terms, taxes, software charges, class timings and internship arrangements with E26 before enrolment. Selected participants may receive live-project opportunities and company rewards; these are not guaranteed.',
};

export const OFFICIAL_PROGRAMME_PATHS = [
  {
    id: '3-months',
    title: '3-month programme',
    breakdown: '2 months training + 1 month internship',
    description:
      'Build core skills through guided sessions and assignments, then apply your learning during the internship phase.',
    note: 'Available across 9 specialisations (Cybersecurity runs exclusively on the 6-month path).',
    accent: '#22c55e',
  },
  {
    id: '6-months',
    title: '6-month programme',
    breakdown: '4 months training + 2 months internship',
    description:
      'Spend more time on concepts, practice and project development, followed by an extended internship phase.',
    note: 'Cybersecurity: 6 months = 3 months training + 3 months internship.',
    accent: '#4C75FF',
  },
];

export const OFFICIAL_TRAINING_CATALOG: OfficialProgramme[] = [
  {
    code: '01',
    id: 'full-stack-development',
    title: 'Full Stack Development',
    schoolId: 'tech',
    schoolLabel: 'Tech & AI School',
    tools: ['React', 'Node.js', 'Express', 'SQL / MongoDB', 'Git'],
    modules: [
      { label: 'Web foundations', detail: 'HTML, CSS, JavaScript and responsive layouts.' },
      { label: 'Frontend development', detail: 'React components, state, forms and user interactions.' },
      { label: 'Backend and data', detail: 'APIs, server logic, CRUD operations and database design.' },
      { label: 'Development practice', detail: 'Git, debugging, testing, basic security and deployment.' },
    ],
    project: 'Build a complete web application with a responsive interface, API and database.',
    fee3Months: 'INR 25,000',
    fee6Months: 'INR 48,000',
    path3Note: '2 training + 1 internship',
    path6Note: '4 training + 2 internship',
    accentColor: '#3b82f6',
  },
  {
    code: '02',
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    schoolId: 'tech',
    schoolLabel: 'Tech & AI School',
    tools: ['React Native', 'Expo', 'JavaScript', 'Git'],
    modules: [
      { label: 'Mobile foundations', detail: 'JavaScript concepts, app structure and mobile UI.' },
      { label: 'App interfaces', detail: 'Reusable components, layouts, forms and navigation.' },
      { label: 'Connected apps', detail: 'API integration, data handling and local storage.' },
      { label: 'Testing and delivery', detail: 'Debugging, device testing and app build basics.' },
    ],
    project: 'Create a functional mobile app with multiple screens and connected data.',
    fee3Months: 'INR 30,000',
    fee6Months: 'INR 55,000',
    path3Note: '2 training + 1 internship',
    path6Note: '4 training + 2 internship',
    accentColor: '#0ea5e9',
  },
  {
    code: '03',
    id: 'python-programming',
    title: 'Python Programming',
    schoolId: 'tech',
    schoolLabel: 'Tech & AI School',
    tools: ['Python', 'VS Code', 'Jupyter Notebook', 'Git'],
    modules: [
      { label: 'Programming basics', detail: 'Variables, data types, operators, conditions and loops.' },
      { label: 'Reusable code', detail: 'Functions, modules, collections and problem solving.' },
      { label: 'Working with data', detail: 'Files, exceptions and object-oriented programming.' },
      { label: 'Automation', detail: 'Scripts, useful libraries and API basics.' },
    ],
    project: 'Develop a practical Python tool that automates a task or processes files.',
    fee3Months: 'INR 23,000',
    fee6Months: 'INR 40,000',
    path3Note: '2 training + 1 internship',
    path6Note: '4 training + 2 internship',
    accentColor: '#6366f1',
  },
  {
    code: '04',
    id: 'digital-marketing',
    title: 'Digital Marketing',
    schoolId: 'marketing',
    schoolLabel: 'Growth & Marketing School',
    tools: ['Google Ads', 'Meta Ads Manager', 'GA4', 'Search Console', 'AI tools'],
    modules: [
      { label: 'Marketing strategy', detail: 'Audience research, customer journeys and campaign planning.' },
      { label: 'Content and social', detail: 'Copywriting, calendars, short-form content and channel strategy.' },
      { label: 'Search and paid media', detail: 'SEO, keywords, landing pages, ad targeting and budgets.' },
      { label: 'AI and measurement', detail: 'AI assisted drafts, human review, analytics and campaign reports.' },
    ],
    project: 'Plan a digital campaign with content, sample ads and a measurement framework.',
    fee3Months: 'INR 23,000',
    fee6Months: 'INR 50,000',
    path3Note: '2 training + 1 internship',
    path6Note: '4 training + 2 internship',
    accentColor: '#4F1DFF',
  },
  {
    code: '05',
    id: 'data-analytics',
    title: 'Data Analytics',
    schoolId: 'tech',
    schoolLabel: 'Tech & AI School',
    tools: ['Excel', 'SQL', 'Power BI', 'Tableau', 'Python', 'Pandas'],
    modules: [
      { label: 'Data preparation', detail: 'Data quality, Excel formulas, lookups and pivot tables.' },
      { label: 'SQL and Python', detail: 'Joins, aggregation and cleaning tabular data with Pandas.' },
      { label: 'Power BI', detail: 'Power Query, data models, DAX basics and interactive reports.' },
      { label: 'Tableau and insights', detail: 'Visualisations, filters, dashboards and clear business reporting.' },
    ],
    project: 'Clean a dataset, answer business questions and build a Power BI or Tableau dashboard.',
    fee3Months: 'INR 22,000',
    fee6Months: 'INR 40,000',
    path3Note: '2 training + 1 internship',
    path6Note: '4 training + 2 internship',
    accentColor: '#14b8a6',
  },
  {
    code: '06',
    id: 'data-science',
    title: 'Data Science',
    schoolId: 'tech',
    schoolLabel: 'Tech & AI School',
    tools: ['Python', 'Jupyter', 'Pandas', 'NumPy', 'scikit-learn', 'Seaborn'],
    modules: [
      { label: 'Data foundations', detail: 'Data collection, cleaning and exploratory analysis.' },
      { label: 'Statistics and visuals', detail: 'Descriptive statistics, probability and meaningful charts.' },
      { label: 'Machine learning', detail: 'Regression, classification and introductory clustering.' },
      { label: 'Model evaluation', detail: 'Train/test splits, metrics, overfitting and interpretation.' },
    ],
    project: 'Build and evaluate a predictive model, then explain its findings and limitations.',
    fee3Months: 'INR 22,000',
    fee6Months: 'INR 40,000',
    path3Note: '2 training + 1 internship',
    path6Note: '4 training + 2 internship',
    accentColor: '#8b5cf6',
  },
  {
    code: '07',
    id: 'video-editing',
    title: 'Video Editing',
    schoolId: 'design',
    schoolLabel: 'Design School',
    tools: ['Adobe Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    modules: [
      { label: 'Editing foundations', detail: 'Importing footage, organisation, timelines and storytelling.' },
      { label: 'Audio and colour', detail: 'Audio cleanup, levels, colour correction and grading basics.' },
      { label: 'Motion and formats', detail: 'Titles, transitions, basic motion graphics and vertical video.' },
      { label: 'Production workflow', detail: 'Captions, export settings and platform-ready delivery.' },
    ],
    project: 'Produce a promotional video and a short-form version for a portfolio.',
    fee3Months: 'INR 28,000',
    fee6Months: 'INR 52,000',
    path3Note: '2 training + 1 internship',
    path6Note: '4 training + 2 internship',
    accentColor: '#1F75FF',
  },
  {
    code: '08',
    id: 'graphic-design',
    title: 'Graphic Design',
    schoolId: 'design',
    schoolLabel: 'Design School',
    tools: ['Adobe Photoshop', 'Illustrator', 'InDesign', 'Canva'],
    modules: [
      { label: 'Design principles', detail: 'Composition, hierarchy, colour, alignment and typography.' },
      { label: 'Image and vector work', detail: 'Layers, masks, retouching, paths and scalable artwork.' },
      { label: 'Brand and marketing', detail: 'Logos, visual identity, social posts, posters and brochures.' },
      { label: 'Production practice', detail: 'File formats, resolution, print preparation and portfolio layouts.' },
    ],
    project: 'Create a brand identity and coordinated marketing designs for a portfolio.',
    fee3Months: 'INR 28,000',
    fee6Months: 'INR 52,000',
    path3Note: '2 training + 1 internship',
    path6Note: '4 training + 2 internship',
    accentColor: '#FF3B00',
  },
  {
    code: '09',
    id: 'cybersecurity',
    title: 'Cybersecurity',
    schoolId: 'tech',
    schoolLabel: 'Tech & AI School',
    tools: ['Linux', 'Wireshark', 'Nmap', 'Burp Suite', 'Authorised labs'],
    modules: [
      { label: 'Security foundations', detail: 'Networking, operating systems, threats and security principles.' },
      { label: 'Linux and traffic', detail: 'Command-line basics, permissions and network analysis.' },
      { label: 'Defensive practice', detail: 'System hardening, access controls and vulnerability awareness.' },
      { label: 'Guided security labs', detail: 'Scope, ethical practice, authorised testing and clear reporting.' },
    ],
    project: 'Complete a guided security review in an authorised lab and write a findings report.',
    fee3Months: null,
    fee6Months: 'INR 32,000',
    path6Note: '3 training + 3 internship',
    accentColor: '#10b981',
  },
  {
    code: '10',
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    schoolId: 'design',
    schoolLabel: 'Design School',
    tools: ['Figma', 'FigJam', 'Prototyping and usability testing'],
    modules: [
      { label: 'Research and definition', detail: 'User research, personas, problem statements and user journeys.' },
      { label: 'Structure and flows', detail: 'Information architecture, user flows and wireframes.' },
      { label: 'Interface design', detail: 'Typography, colour, components and responsive layouts.' },
      { label: 'Prototype and test', detail: 'Interactive prototypes, usability feedback and design iteration.' },
    ],
    project: 'Prototype a digital experience and present the research and design decisions.',
    fee3Months: 'INR 26,000',
    fee6Months: 'INR 48,000',
    path3Note: '2 training + 1 internship',
    path6Note: '4 training + 2 internship',
    accentColor: '#9D00FF',
  },
];

export const CAREER_PILLARS: CareerPillar[] = [
  {
    id: 'training',
    number: '01',
    subtitle: 'Training',
    headline: '10 Specialisations · Guided Sessions & Projects',
    description:
      'Choose a 3-month (2M training + 1M internship) or 6-month (4M training + 2M internship) programme across Tech, Data, Design, Video, Marketing, and Cybersecurity.',
    badge: 'Offline · Online · Hybrid',
    highlights: [
      '10 Official Specialisations (Full Stack to UI/UX)',
      '3 Months (2+1) & 6 Months (4+2) Learning Paths',
      'Cybersecurity Special 6-Month Path (3+3)',
    ],
    ctaLabel: 'Open Training Academy',
    accentGradient: 'from-[#1A4FFF] via-indigo-600 to-violet-700',
  },
  {
    id: 'internship',
    number: '02',
    subtitle: 'Internship',
    headline: 'Apply Your Training in Guided Studio Internships',
    description:
      'Every E26 Training path transitions directly into 1, 2, or 3 months of applied project internship work at Shalimar Complex, Kankanady, Mangalore or online/hybrid.',
    badge: '1 – 3 Months Internship Phase',
    highlights: [
      'Guided Sessions • Hands-on Assignments • Portfolio',
      '10 Track Options with Real Capstone Projects',
      'Direct Admissions Desk (+91 7337753124)',
    ],
    ctaLabel: 'Explore Internship Tracks',
    accentGradient: 'from-emerald-600 via-teal-600 to-cyan-700',
  },
  {
    id: 'hiring',
    number: '03',
    subtitle: 'Hiring',
    headline: 'Join the Core Builders Behind E26 Media',
    description:
      'We are hiring ambitious developers, designers, security engineers, and infrastructure specialists who value speed, fixed-quote accountability, 180ms performance, and systems that scale.',
    badge: 'Full-Time · Hybrid & On-Site',
    highlights: [
      'Mangaluru HQ, Bangalore & Dubai Project Hubs',
      'Direct Ownership From Architecture to Launch',
      'Transparent Growth & Production AI Tooling',
    ],
    ctaLabel: 'View Open Roles',
    accentGradient: 'from-zinc-900 via-zinc-800 to-zinc-950',
  },
];

export const INTERNSHIP_TRACKS: InternshipTrack[] = OFFICIAL_TRAINING_CATALOG.map((item) => ({
  id: item.id,
  code: item.code,
  title: item.title,
  school: item.schoolLabel,
  schoolId: item.schoolId,
  duration: item.fee3Months
    ? '3 Months (2M + 1M) / 6 Months (4M + 2M)'
    : '6 Months Only (3M Training + 3M Internship)',
  mode: ACADEMY_REGISTRATION_INFO.modes,
  fee3Months: item.fee3Months,
  fee6Months: item.fee6Months,
  pathNote: item.fee3Months
    ? `3 months: ${item.path3Note} | 6 months: ${item.path6Note}`
    : `Cybersecurity: ${item.path6Note}`,
  summary: item.modules.map((m) => m.detail).join(' '),
  project: item.project,
  skills: item.tools,
  modules: item.modules,
  accentColor: item.accentColor,
}));

export const OPEN_POSITIONS: OpenRole[] = [
  {
    id: 'role-senior-fullstack',
    title: 'Full-Stack React & Node.js Engineer',
    department: 'Engineering',
    location: 'Mangaluru HQ / Hybrid',
    type: 'Full-Time',
    experience: '1.5 – 4 Years',
    summary:
      'Architect clean, sub-second React + TypeScript frontends and PostgreSQL/Node backends for bespoke ERP, POS, and SaaS builds.',
    stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
    responsibilities: [
      'Own full feature delivery from schema design to Vercel/AWS production deploy.',
      'Maintain sub-200ms API and interaction budgets across client platforms.',
      'Mentor Academy trainees and review pull requests during weekly sprints.',
    ],
  },
  {
    id: 'role-ai-automation',
    title: 'AI Automation & LLM Systems Engineer',
    department: 'AI & Data',
    location: 'Bangalore / Mangaluru',
    type: 'Full-Time',
    experience: '1 – 3 Years',
    summary:
      'Build 24/7 WhatsApp Business AI concierges, multi-step webhook automations, and custom RAG pipelines tailored to enterprise ops.',
    stack: ['Python', 'TypeScript', 'LLMs', 'WhatsApp API', 'Vector DB'],
    responsibilities: [
      'Design guardrailed conversational and workflow agents with human handoff.',
      'Integrate CRM, ERP, and payment webhooks reliably with structured logging.',
      'Continuously benchmark latency, accuracy, and hallucination prevention.',
    ],
  },
  {
    id: 'role-uiux-designer',
    title: 'Senior Product & UI/UX Designer',
    department: 'Design & Brand',
    location: 'Mangaluru HQ',
    type: 'Full-Time',
    experience: '2 – 5 Years',
    summary:
      'Lead UX discovery, Figma component libraries, and high-craft interactive motion prototypes that translate smoothly into React.',
    stack: ['Figma', 'Design Systems', 'Motion Direction', 'Prototyping'],
    responsibilities: [
      'Turn ambiguous business workflows into intuitive multi-device interfaces.',
      'Partner directly with frontend engineers on GSAP/Framer Motion polish.',
      'Lead portfolio reviews and UI critiques inside E26 Design School.',
    ],
  },
  {
    id: 'role-flutter-dev',
    title: 'Mobile App Engineer (React Native / Flutter)',
    department: 'Engineering',
    location: 'Mangaluru / Remote',
    type: 'Full-Time',
    experience: '1 – 3 Years',
    summary:
      'Build offline-resilient Android and iOS applications for field operations, retail ordering, and consumer companions.',
    stack: ['React Native', 'Expo', 'Flutter', 'Firebase', 'REST APIs'],
    responsibilities: [
      'Ship crash-free releases (99.9%+ stability target) to Play Store & App Store.',
      'Implement responsive local caching, push alerts, and payment flows.',
    ],
  },
  {
    id: 'role-vapt-sec',
    title: 'Cybersecurity & Infrastructure Engineer',
    department: 'Cybersecurity',
    location: 'Mangaluru / Bangalore',
    type: 'Full-Time',
    experience: '2 – 4 Years',
    summary:
      'Execute web/API VAPT engagements, enterprise firewall architecture, server hardening, and backup/disaster recovery implementations.',
    stack: ['Burp Suite', 'Nmap', 'Wireshark', 'AWS', 'Docker'],
    responsibilities: [
      'Perform vulnerability assessments and produce actionable remediation plans.',
      'Deploy zero-trust network segmentation, IAM policies, and backup pipelines.',
    ],
  },
  {
    id: 'role-growth-lead',
    title: 'Performance Marketing & SEO Strategist',
    department: 'Infra & Growth',
    location: 'Mangaluru / Dubai Hybrid',
    type: 'Full-Time',
    experience: '1.5 – 4 Years',
    summary:
      'Drive measurable inbound lead pipelines using technical SEO, high-ROI Google/Meta ad funnels, and conversion analytics.',
    stack: ['Google Ads', 'Meta Ads Manager', 'GA4', 'Search Console'],
    responsibilities: [
      'Own attribution tracking and cost-per-lead optimization for India & UAE clients.',
      'Collaborate with web engineers on SEO schema and landing-page speed.',
    ],
  },
];

export const ACADEMY_STATS = [
  { value: 10, suffix: '', label: 'Official Specialisations' },
  { value: 2, suffix: '', label: 'Paths (3M · 2+1 & 6M · 4+2)' },
  { value: 3, suffix: '', label: 'Specialized E26 Schools' },
  { value: 100, suffix: '%', label: 'Guided Hands-On Projects' },
];

export const WHY_ACADEMY_PILLARS = [
  {
    title: 'Two Structured Learning Paths',
    detail:
      'Choose 3 Months (2 months training + 1 month internship) or 6 Months (4 months training + 2 months internship). Cybersecurity offers a dedicated 6-month 3+3 path.',
  },
  {
    title: 'Guided Practical Sessions',
    detail:
      'Move cleanly beyond passive lectures with hands-on assignments, real toolchains, and guided build sprints from Week 1.',
  },
  {
    title: 'Capstone Project Portfolio',
    detail:
      'Every specialisation culminates in a tangible deliverable—full-stack web apps, mobile builds, BI dashboards, predictive models, or brand campaigns.',
  },
  {
    title: 'Studio Internship Phase',
    detail:
      'Transition directly from classroom modules into a 1, 2, or 3-month applied internship phase guided by E26 Media practitioners.',
  },
  {
    title: 'Offline, Online & Hybrid Modes',
    detail:
      'Attend sessions at Shalimar Complex, Kankanady, Mangalore, join live online, or choose hybrid scheduling tailored to your routine.',
  },
  {
    title: 'Flexible 3M & 6M Time Periods',
    detail:
      'Choose our 3-month (2+1) accelerated path or the 6-month (4+2) deep specialisation + extended internship programme.',
  },
  {
    title: 'Active Mentorship',
    detail:
      'Learn directly alongside E26 engineers, designers, analysts, and strategists who guide your code, creatives, and campaign logic.',
  },
  {
    title: 'Portfolio Development & Career Prep',
    detail:
      'Graduate with structured project documentation, Git repositories, design showcases, and performance audit decks.',
  },
];

export const CAMPUS_GALLERY_ITEMS = [
  {
    title: 'Full Stack & Python Labs',
    caption: '01 · 03 Engineering',
    image: '/images/academy/ai-lab.jpg',
    aspect: 'landscape',
  },
  {
    title: 'Team Outing',
    caption: 'E26 Team Culture',
    image: '/images/academy/mock-interview.jpg',
    aspect: 'portrait',
  },
  {
    title: 'UI/UX & Graphic Design',
    caption: '08 · 10 Design Studio',
    image: '/images/academy/design-critique.jpg',
    aspect: 'landscape',
  },
  {
    title: 'Mobile App Development',
    caption: '02 React Native & Expo',
    image: '/images/academy/mobile-build.jpg',
    aspect: 'portrait',
  },
  {
    title: 'Data & Security Workshops',
    caption: '05 · 06 · 09 Labs',
    image: '/images/academy/campus-demo.jpg',
    aspect: 'landscape',
  },
  {
    title: 'Digital Marketing Sprints',
    caption: '04 Growth & Analytics',
    image: '/images/academy/growth-sprint.jpg',
    aspect: 'landscape',
  },
];

const toSchoolCourse = (
  item: OfficialProgramme,
  opts: {
    featured?: boolean;
    bannerColor: string;
    textColor?: 'light' | 'dark';
    accentPillColor: string;
    illustrationType: AcademyCourse['illustrationType'];
  }
): AcademyCourse => ({
  id: item.id,
  code: item.code,
  title: item.title,
  mode: 'Offline / Online / Hybrid',
  duration: item.fee3Months
    ? '3 Months (2+1) | 6 Months (4+2)'
    : '6 Months (3 Training + 3 Internship)',
  fee3Months: item.fee3Months,
  fee6Months: item.fee6Months,
  featured: opts.featured,
  bannerColor: opts.bannerColor,
  textColor: opts.textColor,
  accentPillColor: opts.accentPillColor,
  description: `PROJECT / ${item.project}`,
  project: item.project,
  tools: item.tools,
  syllabus: item.modules.map((m) => ({ module: m.label, topics: m.detail })),
  illustrationType: opts.illustrationType,
});

const byId = (id: string): OfficialProgramme => {
  const found = OFFICIAL_TRAINING_CATALOG.find((c) => c.id === id);
  if (!found) throw new Error(`Missing programme ${id}`);
  return found;
};

export const TRAINING_SCHOOLS: TrainingSchool[] = [
  {
    id: 'tech',
    name: 'E26 Tech & AI School',
    shortName: 'Tech School',
    tagline: 'Software · Mobile · Python · Data · Cybersecurity',
    heroTitle: 'Build Your Future in Technology',
    heroSub:
      'Six official engineering, data, and security tracks—Full Stack Development, Mobile Apps, Python Programming, Data Analytics, Data Science, and Cybersecurity.',
    theme: 'cosmic-tech',
    accentHex: '#7c3aed',
    stats: [
      { value: '06', label: 'Tech, Data & Security Tracks' },
      { value: '3M / 6M', label: '2+1 · 4+2 · Cyber 3+3 Paths' },
      { value: '100%', label: 'Guided Capstone Projects' },
    ],
    whyTitle: 'Tech, Data & Security Learning Ecosystem',
    whyItems: [
      {
        title: 'Full Stack, Mobile & Python Craft',
        detail:
          'Hands-on foundations across React, Node.js, Express, SQL/MongoDB, React Native, Expo, and Python automation scripts.',
        accent: '#a855f7',
      },
      {
        title: 'Applied Data Analytics & Data Science',
        detail:
          'Progress from Excel, SQL, Power BI, and Tableau dashboards to NumPy, scikit-learn predictive models, and validation.',
        accent: '#38bdf8',
      },
      {
        title: 'Authorised Cybersecurity Labs (6M · 3+3)',
        detail:
          'Practice Linux permissions, Wireshark traffic analysis, Nmap, Burp Suite, defensive hardening, and clear security reporting.',
        accent: '#10b981',
      },
    ],
    courses: [
      toSchoolCourse(byId('full-stack-development'), {
        featured: true,
        bannerColor: '#0F172A',
        textColor: 'light',
        accentPillColor: '#3b82f6',
        illustrationType: 'tech-core',
      }),
      toSchoolCourse(byId('mobile-app-development'), {
        bannerColor: '#1E1B4B',
        textColor: 'light',
        accentPillColor: '#0ea5e9',
        illustrationType: 'tech-core',
      }),
      toSchoolCourse(byId('python-programming'), {
        bannerColor: '#18181B',
        textColor: 'light',
        accentPillColor: '#6366f1',
        illustrationType: 'tech-core',
      }),
      toSchoolCourse(byId('data-analytics'), {
        bannerColor: '#0f292e',
        textColor: 'light',
        accentPillColor: '#14b8a6',
        illustrationType: 'tech-core',
      }),
      toSchoolCourse(byId('data-science'), {
        bannerColor: '#1e1038',
        textColor: 'light',
        accentPillColor: '#8b5cf6',
        illustrationType: 'tech-core',
      }),
      toSchoolCourse(byId('cybersecurity'), {
        bannerColor: '#052e22',
        textColor: 'light',
        accentPillColor: '#10b981',
        illustrationType: 'tech-core',
      }),
    ],
  },
  {
    id: 'design',
    name: 'E26 Design School',
    shortName: 'Design School',
    tagline: 'Graphic Design · Video Editing · UI/UX Design',
    heroTitle: 'Design Your',
    heroItalic: 'Future Career',
    heroSub:
      'Three official creative specialisations covering Brand Identity & Graphic Design, Video Editing & Motion, and Research-Driven UI/UX Design.',
    theme: 'editorial-color',
    accentHex: '#FF1E56',
    stats: [
      { value: '03', label: 'Official Creative Programmes' },
      { value: '3M / 6M', label: '2+1 & 4+2 Learning Paths' },
      { value: '100%', label: 'Portfolio Deliverables' },
    ],
    whyTitle: 'Why Creativity Flourishes in the Right Environment',
    whyItems: [
      {
        title: 'Studio-Grade Creative Toolchains',
        detail:
          'Master Adobe Photoshop, Illustrator, InDesign, Canva, Premiere Pro, DaVinci Resolve, After Effects, Figma, and FigJam.',
        accent: '#FF3B00',
      },
      {
        title: 'Learning Through Portfolio Projects',
        detail:
          'Create full brand identities, promotional short-form reels, and interactive usability-tested UX prototypes.',
        accent: '#9D00FF',
      },
      {
        title: 'Offline, Online & Hybrid Flexibility',
        detail:
          'Choose 3 Months (2 training + 1 internship) or 6 Months (4 training + 2 internship) from Mangalore or online.',
        accent: '#00C86F',
      },
    ],
    courses: [
      toSchoolCourse(byId('graphic-design'), {
        bannerColor: '#FF3B00',
        textColor: 'light',
        accentPillColor: '#7C3AED',
        illustrationType: 'graphic-ai',
      }),
      toSchoolCourse(byId('ui-ux-design'), {
        bannerColor: '#9D00FF',
        textColor: 'light',
        accentPillColor: '#FF1E56',
        illustrationType: 'uiux',
      }),
      toSchoolCourse(byId('video-editing'), {
        bannerColor: '#1F75FF',
        textColor: 'light',
        accentPillColor: '#FF3B00',
        illustrationType: 'video',
      }),
    ],
  },
  {
    id: 'marketing',
    name: 'E26 Growth & Marketing School',
    shortName: 'Marketing School',
    tagline: 'Learn the Skill. Build the Demand.',
    heroTitle: 'Digital Marketing & AI Measurement.',
    heroSub:
      'Master audience research, copywriting, SEO, Google Ads, Meta Ads Manager, GA4, Search Console, and AI-assisted campaign planning.',
    theme: 'crisp-growth',
    accentHex: '#4F1DFF',
    stats: [
      { value: '3 Months', label: '(2+1) Training + Internship' },
      { value: '6 Months', label: '(4+2) Training + Internship' },
      { value: '1-on-1', label: 'Campaign & Portfolio Feedback' },
    ],
    whyTitle: 'Why Growth School Feels Like the Right Decision',
    whyItems: [
      {
        title: 'Marketing Strategy & Journeys',
        detail: 'Audience research, customer journey mapping, and structured campaign planning.',
        accent: '#4F1DFF',
      },
      {
        title: 'Content & Social Systems',
        detail: 'Copywriting frameworks, content calendars, short-form concepts, and channel strategy.',
        accent: '#4F1DFF',
      },
      {
        title: 'Search & Paid Media',
        detail: 'Practical SEO foundations, keyword strategy, landing pages, ad targeting, and budgets.',
        accent: '#4F1DFF',
      },
      {
        title: 'AI Tools & Measurement',
        detail: 'AI-assisted drafts with human editorial review, GA4 tracking, Search Console & reporting.',
        accent: '#4F1DFF',
      },
      {
        title: 'Guided Sessions & Assignments',
        detail: 'Step-by-step critiques from practitioners managing live growth accounts.',
        accent: '#4F1DFF',
      },
      {
        title: 'Capstone Campaign Framework',
        detail: 'Plan a full digital campaign with copy, sample ads, and KPI measurement framework.',
        accent: '#4F1DFF',
      },
      {
        title: '2+1 or 4+2 Internship Phase',
        detail: 'Apply your marketing workflow directly inside our studio internship track.',
        accent: '#4F1DFF',
      },
      {
        title: 'Offline / Online / Hybrid',
        detail: 'Flexible attendance options from Shalimar Complex, Mangalore or remote cohorts.',
        accent: '#4F1DFF',
      },
    ],
    courses: [
      toSchoolCourse(byId('digital-marketing'), {
        featured: true,
        bannerColor: '#4F1DFF',
        textColor: 'light',
        accentPillColor: '#22c55e',
        illustrationType: 'marketing-growth',
      }),
    ],
  },
];

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 'story-arjun',
    name: 'Arjun Menon',
    role: 'Full Stack Developer · E26 Media Squad',
    track: '01 Full Stack Development · 6-Month Path (4+2)',
    outcomeBadge: 'Shipped Full Web App + API',
    projectBuilt: 'Complete Web App with React UI, REST API & SQL DB',
    quote:
      'Spending 4 months on React, Node.js, Express and databases followed by 2 months in the internship sprint gave me real confidence in production deployments.',
    image: '/images/academy/story-arjun.jpg',
  },
  {
    id: 'story-fathima',
    name: 'Fathima N.',
    role: 'UI/UX & Brand Designer · Bangalore',
    track: '10 UI/UX Design · 3-Month Path (2+1)',
    outcomeBadge: 'Complete UX Prototype Portfolio',
    projectBuilt: 'Figma Wireframes, Responsive UI & Usability Study',
    quote:
      'Working through user research, FigJam flows, and usability iterations during the 1-month internship made my portfolio stand out to design leads.',
    image: '/images/academy/story-fathima.jpg',
  },
  {
    id: 'story-karthik',
    name: 'Karthik Shetty',
    role: 'Python & Data Associate · Mangaluru',
    track: '05 & 06 Data Analytics & Python Track',
    outcomeBadge: 'Power BI & Predictive Model',
    projectBuilt: 'Cleaned Multi-Table SQL Dataset & Tableau Dashboard',
    quote:
      'Combining SQL joins, Pandas cleanup, and Power BI DAX metrics on practical business datasets prepared me directly for client analytics work.',
    image: '/images/academy/story-karthik.jpg',
  },
  {
    id: 'story-nihal',
    name: 'Nihal Rao',
    role: 'Performance & Growth Specialist',
    track: '04 Digital Marketing · 6-Month Path (4+2)',
    outcomeBadge: 'Full Ad & GA4 Measurement Funnel',
    projectBuilt: 'Google Ads + Meta Ads Campaign & SEO Strategy',
    quote:
      'Planning content calendars, landing pages, and GA4 campaign reports inside E26 Growth School taught me how real performance teams measure ROI.',
    image: '/images/academy/story-nihal.jpg',
  },
];

export const ACADEMY_BLOGS: AcademyBlog[] = [
  {
    id: 'blog-ai-fullstack',
    category: 'Engineering & Security',
    date: 'Dec 2026',
    readTime: '5 min read',
    title: 'Choosing Between the 3-Month (2+1) and 6-Month (4+2) Engineering Paths',
    excerpt:
      'How to decide whether an accelerated 3-month sprint or a deep 6-month build cycle fits your current foundation and career timeline.',
    author: 'E26 Academy Desk · Mangalore',
    image: '/images/academy/blog-arch.jpg',
    paragraphs: [
      'Every learner starts from a different milestone. Our 3-month programme (2 months training + 1 month internship) is built for fast momentum on core tools like React, Node.js, Python, or Figma.',
      'For deeper architecture mastery—covering CRUD APIs, database schemas, security practice, testing, and extended 2-month internship execution—the 6-month path (4+2) provides dedicated room to iterate on larger capstone projects.',
      'For Cybersecurity learners, the mandatory 6-month 3+3 path ensures a full 3 months in guided Linux, Wireshark, Nmap, and Burp Suite labs before 3 months of supervised security reviews.',
    ],
  },
  {
    id: 'blog-figma-to-prod',
    category: 'Design & Video',
    date: 'Dec 2026',
    readTime: '4 min read',
    title: 'Portfolio First: What Recruiters Look For in UI/UX, Graphic & Video Graduates',
    excerpt:
      'Why cohesive brand systems, usability-tested Figma prototypes, and short-form video reels matter more than certificates alone.',
    author: 'E26 Design School',
    image: '/images/academy/blog-design.jpg',
    paragraphs: [
      'Instead of isolated exercises, E26 Design School structures every track around a finished portfolio project—from brand guidelines and print-ready posters to colour-graded promotional videos and responsive Figma prototypes.',
      'Practicing presentation during your 1- or 2-month internship phase ensures you can explain your research, typography, motion timing, and layout decisions clearly in interviews.',
    ],
  },
  {
    id: 'blog-whatsapp-growth',
    category: 'Growth & Data',
    date: 'Nov 2026',
    readTime: '6 min read',
    title: 'Why Modern Digital Marketers Pair GA4 & Search Console With AI Workflows',
    excerpt:
      'Combining human campaign strategy with AI-assisted drafting and accurate attribution builds repeatable demand.',
    author: 'E26 Growth Lab · Mangalore',
    image: '/images/academy/growth-sprint.jpg',
    paragraphs: [
      'In our Digital Marketing track (04), learners use AI tools strictly to speed up draft iterations—never to replace audience research, channel strategy, or GA4 measurement.',
      'By tying Google Ads, Meta Ads Manager, SEO, and Search Console reporting into one coherent project framework, graduates leave ready to run real campaigns cleanly.',
    ],
  },
];

export const ACADEMY_FAQS = [
  {
    q: 'How are the 3-month and 6-month E26 Training + Internship programmes structured?',
    a: 'The 3-month programme consists of 2 months of guided training followed by a 1-month internship phase. The 6-month programme consists of 4 months of training plus 2 months of internship. Cybersecurity runs exclusively as a 6-month programme (3 months training + 3 months internship).',
  },
  {
    q: 'Are classes Offline, Online, or Hybrid?',
    a: 'All E26 Training & Internship programmes support Offline (at Shalimar Complex, Kankanady, Mangalore), Online, and Hybrid modes.',
  },
  {
    q: 'How do I check batch timings, fees, and register?',
    a: 'All tracks run in 3-month (2+1) and 6-month (4+2) formats. Register directly via our form (forms.gle/2XjzBBi82HvbuC4Z7), call +91 7337753124, or email academy@e26media.com to confirm fees, payment terms, and upcoming batch timings.',
  },
  {
    q: 'Are live-project opportunities and rewards guaranteed?',
    a: 'Confirm course fees, payment terms, taxes, software charges, class timings, and internship arrangements with E26 before enrolment. Selected participants may receive live-project opportunities and company rewards; these are not guaranteed.',
  },
];
