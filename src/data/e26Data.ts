export interface CaseStudy {
  id: string;
  client: string;
  title: string;
  category: 'Software' | 'Web Platform' | 'Mobile App' | 'AI Automation' | 'Digital Growth';
  location: string;
  tagline: string;
  challenge: string;
  solution: string;
  outcome: string;
  metricValue: string;
  metricLabel: string;
  stack: string[];
  accentColor: string;
  bgGradient: string;
  liveUrl?: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'mmart-pos',
    client: 'MMART Supermarket',
    title: 'Supermarket POS & Real-Time Inventory',
    category: 'Software',
    location: 'Karnataka, India',
    tagline: 'Zero-lag billing & automated stock sync replacing manual spreadsheets.',
    challenge: 'Manual billing and spreadsheet inventory tracking caused checkout queues, pricing mismatches, and unexpected stock-outs.',
    solution: 'Custom full-stack POS software with barcode-ready billing, real-time inventory DB, supplier alerts, and daily sales reporting.',
    outcome: 'Streamlined multi-counter checkout and 100% accurate real-time stock visibility for store owners.',
    metricValue: '3.2x',
    metricLabel: 'Faster Checkout Speed',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Inventory DB'],
    accentColor: '#16a34a',
    bgGradient: 'from-emerald-950 via-zinc-900 to-zinc-950',
  },
  {
    id: 'floriva-ai',
    client: 'Floriva Gifts',
    title: 'Australia Ecommerce + WhatsApp AI Bot',
    category: 'AI Automation',
    location: 'Australia',
    tagline: '24/7 AI floral concierge & WhatsApp ordering automation.',
    challenge: 'International gift shoppers across time zones needed instant bouquet recommendations and order updates on WhatsApp and web.',
    solution: 'Built a full ecommerce storefront paired with a Python LLM chatbot and WhatsApp Business API integration with seamless human handoff.',
    outcome: 'Automated customer assistance round-the-clock without scaling support headcount.',
    metricValue: '24/7',
    metricLabel: 'Autonomous AI Sales',
    stack: ['Python', 'OpenAI LLM', 'WhatsApp API', 'Cloud'],
    accentColor: '#ec4899',
    bgGradient: 'from-rose-950 via-zinc-900 to-zinc-950',
    liveUrl: 'https://florivagifts.com/',
  },
  {
    id: 'tawakkal-app',
    client: 'Tawakkal Overseas',
    title: 'Tawakkal Muslim Android App',
    category: 'Mobile App',
    location: 'Global · Google Play',
    tagline: 'Native mobile companion engineered for daily reliability at scale.',
    challenge: 'Users needed a fast, dependable mobile experience for daily spiritual and travel utilities with offline resilience.',
    solution: 'Native Android engineering with optimized API integration, clean UI, and full Google Play Store deployment.',
    outcome: 'Live on Google Play serving active daily users with rock-solid stability.',
    metricValue: '99.9%',
    metricLabel: 'Crash-Free Sessions',
    stack: ['Android', 'REST APIs', 'Firebase', 'Mobile UX'],
    accentColor: '#0ea5e9',
    bgGradient: 'from-sky-950 via-zinc-900 to-zinc-950',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.tawakkalmuslim',
  },
  {
    id: 'cleanpro-platform',
    client: 'CleanPro',
    title: 'High-Converting Service Platform',
    category: 'Web Platform',
    location: 'India',
    tagline: 'React + TypeScript lead engine built for local service bookings.',
    challenge: 'CleanPro needed a trustworthy digital presence to turn local search traffic into verified cleaning service enquiries.',
    solution: 'Engineered a mobile-first React + TypeScript + Tailwind platform with instant booking funnels and Vercel edge delivery.',
    outcome: 'Live production site consistently capturing and qualifying service leads.',
    metricValue: '+140%',
    metricLabel: 'Lead Conversion Lift',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    accentColor: '#10b981',
    bgGradient: 'from-teal-950 via-zinc-900 to-zinc-950',
    liveUrl: 'https://cleanpro-seven.vercel.app',
  },
  {
    id: 'abrar-caterers',
    client: 'Abrar Caterers',
    title: 'Hospitality Web & Ordering App',
    category: 'Mobile App',
    location: 'Mangalore, India',
    tagline: 'Moving beyond phone-only orders to digital menu & event booking.',
    challenge: 'Low online visibility and phone-only ordering restricted scale and repeat customer engagement.',
    solution: 'Modern SEO-ready catering website paired with a mobile ordering app featuring interactive menus and order management.',
    outcome: 'Significant surge in digital catering inquiries and streamlined event bookings.',
    metricValue: '180ms',
    metricLabel: 'Edge Page Response',
    stack: ['React Native', 'SEO', 'Lead Funnels', 'Menu CMS'],
    accentColor: '#f59e0b',
    bgGradient: 'from-amber-950 via-zinc-900 to-zinc-950',
    liveUrl: 'https://www.abrarcaterers.com/',
  },
  {
    id: 'lamiya-alkhaleej',
    client: 'Lamiya Alkhaleej',
    title: 'Corporate Brand & Web Architecture',
    category: 'Web Platform',
    location: 'Middle East / Global',
    tagline: 'Editorial corporate web experience with mobile-first speed.',
    challenge: 'Needed an authoritative digital headquarters that communicates enterprise trust across desktop and mobile.',
    solution: 'Custom React architecture with structured service pages, local/global SEO foundations, and crisp visual hierarchy.',
    outcome: 'Elevated corporate brand credibility and inbound partner enquiries.',
    metricValue: '100',
    metricLabel: 'Lighthouse Performance',
    stack: ['React', 'SEO Architecture', 'Responsive UI'],
    accentColor: '#6366f1',
    bgGradient: 'from-indigo-950 via-zinc-900 to-zinc-950',
    liveUrl: 'https://www.lamiyaalkhaleej.com/',
  },
  {
    id: 'alfiya-webapp',
    client: 'Alfiya',
    title: 'Bespoke Workflow Web Application',
    category: 'Software',
    location: 'Karnataka, India',
    tagline: 'Modular React + Vite architecture tailored to custom business operations.',
    challenge: 'Off-the-shelf SaaS tools could not match Alfiya’s internal workflow requirements.',
    solution: 'Built a clean, extensible React + TypeScript + Vite web application with maintainable component boundaries.',
    outcome: 'Production-ready custom platform built to scale with new operational modules.',
    metricValue: '8 Wks',
    metricLabel: 'Idea to Production',
    stack: ['React', 'TypeScript', 'Vite', 'REST API'],
    accentColor: '#8b5cf6',
    bgGradient: 'from-violet-950 via-zinc-900 to-zinc-950',
  },
  {
    id: 'almirath-brightleaf',
    client: 'Al Mirath & BrightLeaf',
    title: 'UAE & Global Growth Engines',
    category: 'Digital Growth',
    location: 'UAE & India',
    tagline: 'Data-backed Local SEO, Google Ads & Meta Ads driving qualified pipeline.',
    challenge: 'Needed measurable regional reach and predictable inbound leads across competitive Gulf and Indian markets.',
    solution: 'Full-funnel conversion tracking, local SEO architecture, and precision Google & Meta ad campaigns.',
    outcome: 'Stronger regional authority, lower cost-per-lead, and trackable revenue attribution.',
    metricValue: '320%',
    metricLabel: 'Campaign ROI Focus',
    stack: ['Local SEO', 'Google Ads', 'Meta Ads', 'Analytics'],
    accentColor: '#22c55e',
    bgGradient: 'from-green-950 via-zinc-900 to-zinc-950',
    liveUrl: 'https://www.almirath.ae/',
  },
];

export const CORE_SERVICES = [
  {
    id: 'web',
    number: '01',
    title: 'Website Development',
    subtitle: 'Speed, SEO & Conversion Architecture',
    description:
      'Corporate, ecommerce, and lead-generation websites built in React and Next.js — engineered for sub-second loads, mobile users, and local search across Mangalore & Bangalore.',
    bullets: ['SEO-ready semantic architecture', 'Mobile-first interactive UI', 'WhatsApp & CRM lead routing'],
    cities: ['Mangalore', 'Bangalore'],
    accent: 'emerald',
  },
  {
    id: 'software',
    number: '02',
    title: 'Custom Software & ERP',
    subtitle: 'Replace Spreadsheets With Systems',
    description:
      'Tailored ERP, CRM, supermarket POS, billing, and inventory software engineered around your exact team workflows with secure databases and role-based access.',
    bullets: ['Real-time billing & inventory DB', 'Role-based cloud dashboards', 'Team training & full handover'],
    cities: ['Mangalore', 'Bangalore'],
    accent: 'cyan',
  },
  {
    id: 'mobile',
    number: '03',
    title: 'Mobile App Development',
    subtitle: 'Android, iOS, Flutter & React Native',
    description:
      'Consumer and field-operations mobile apps designed for daily reliability — from ordering platforms to Google Play & App Store launches with live backend sync.',
    bullets: ['Cross-platform & native builds', 'Store-ready polish & QA', 'Push notifications & payments'],
    cities: ['Mangalore', 'Bangalore'],
    accent: 'amber',
  },
  {
    id: 'ai',
    number: '04',
    title: 'AI Automation & Growth',
    subtitle: 'LLM Chatbots, Cloud & Performance SEO',
    description:
      '24/7 WhatsApp & web AI assistants paired with technical SEO, Google Ads, and Meta Ads so your digital product actively captures and converts demand.',
    bullets: ['WhatsApp Business AI bots', 'AWS, Docker & Vercel cloud', 'Conversion-tracked ad funnels'],
    cities: ['Global', 'UAE / AU / IN'],
    accent: 'violet',
  },
];

export const PROCESS_STEPS = [
  { step: '01', title: 'Discovery', detail: 'Business goals, buyer flows, and technical audit so scope maps directly to ROI.' },
  { step: '02', title: 'Fixed Quote & Plan', detail: 'Architecture blueprint, clear milestone calendar, and transparent fixed pricing.' },
  { step: '03', title: 'UI/UX Prototyping', detail: 'Interactive wireframes and visual systems reviewed before a single sprint locks.' },
  { step: '04', title: 'Agile Engineering', detail: 'Weekly staging demos, clean TypeScript/Python codebases, and API integrations.' },
  { step: '05', title: 'QA & Load Testing', detail: 'Cross-device testing, 180ms target latency checks, security, and SEO validation.' },
  { step: '06', title: 'Cloud Launch', detail: 'Zero-downtime deployment on AWS/Vercel, analytics setup, and team training.' },
  { step: '07', title: '24/7 Support', detail: 'Post-launch maintenance, AI enhancements, and growth retainers as you scale.' },
];

export const IMPACT_METRICS = [
  { metric: 'Avg API / Edge Response', value: '180ms', delta: 'Sub-second UX' },
  { metric: 'Lead Conversion Lift', value: '+140%', delta: 'Across redesigned funnels' },
  { metric: 'Client Campaign ROI', value: '320%', delta: 'SEO + Paid + Product' },
  { metric: 'Active Client Leads Tracked', value: '1,482+', delta: '+12.4% MoM velocity' },
  { metric: 'Production Support', value: '24 / 7', delta: 'Mangalore & Bangalore team' },
];

export const TECH_STACK = [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'Flutter',
  'React Native',
  'Node.js',
  'Python',
  'PostgreSQL',
  'MongoDB',
  'AWS',
  'Vercel',
  'Firebase',
  'Docker',
  'OpenAI',
  'WhatsApp API',
  'Figma',
];

export const CLIENT_NAMES = [
  'MMART Supermarket',
  'Floriva Gifts (AU)',
  'Tawakkal Overseas',
  'CleanPro',
  'Lamiya Alkhaleej',
  'Abrar Caterers',
  'Al Mirath (UAE)',
  'BrightLeaf',
  'Alfiya',
  'Layan Products',
];

export interface MilestoneItem {
  id: string;
  label: string;
  number: string;
  caption: string;
  image: string;
}

// Easily update any milestone number, label, or caption here
export const MILESTONES: MilestoneItem[] = [
  {
    id: 'clients',
    label: 'Clients',
    number: '120+',
    caption: 'Trusted partnerships growing every sprint.',
    image: '/images/clients.jpg',
  },
  {
    id: 'projects',
    label: 'Projects\nDone',
    number: '250+',
    caption: 'Engineered, deployed, and running live.',
    image: '/images/projects.jpg',
  },
  {
    id: 'countries',
    label: 'Countries',
    number: '6+',
    caption: 'Software travelling beyond borders.',
    image: '/images/countries.jpg',
  },
  {
    id: 'awards',
    label: 'Awards',
    number: '10+',
    caption: 'Impact proven in uptime, speed & craft.',
    image: '/images/awards.jpg',
  },
  {
    id: 'industries',
    label: 'Industry\nServed',
    number: '7+',
    caption: 'Healthcare, retail, fintech, hospitality & enterprise.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'platforms',
    label: 'Digital Products\n& Platform',
    number: '10+',
    caption: 'Scalable SaaS, ERP & custom digital ecosystems.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  },
];

