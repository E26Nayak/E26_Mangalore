import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useInView, animate } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Instagram,
  Youtube,
  Sparkles,
  Code2,
  Cpu,
  Layers,
  CheckCircle2,
  CornerUpLeft,
  Calendar,
  Clock,
  Monitor,
  Quote,
} from 'lucide-react';
import { OFFICIAL_TRAINING_CATALOG } from '../data/careersData';
import { CASE_STUDIES as PORTFOLIO_PROJECTS } from '../data/e26Data';
import { WhyChooseE26Section } from './WhyChooseE26Section';
import { InteractiveDotGrid } from './InteractiveDotGrid';
import { MentorsSection } from './MentorsSection';
import { CommunityGallerySection } from './CommunityGallerySection';
import { GlobalNetworkSection } from './GlobalNetworkSection';
import { TechCoursesSection } from './TechCoursesSection';
import { BlogsPage } from './BlogsPage';

interface TechSchoolPageProps {
  onBackToSchools: () => void;
  onBackToCareers: () => void;
}

type TechNavKey = 'home' | 'courses' | 'projects' | 'success-story' | 'blogs';

const TECH_COURSES = [
  {
    id: 'ai-fullstack',
    title: 'Full-Stack React & AI Engineering',
    duration: '5 Months Training + 1 Month Studio',
    mode: 'Online / Offline',
    description:
      'Architect modern web applications from scratch using React, TypeScript, and Node.js while integrating production LLM workflows. Graduate with deployed products and interview-ready engineering depth.',
  },
  {
    id: 'data-ai',
    title: 'Applied Data Science & Analytics',
    duration: '5 Months + 1 Month Capstone',
    mode: 'Offline / Online',
    description:
      'Turn complex datasets into clear business decisions with Python, SQL, Power BI, and predictive modeling. Learn how modern analytics teams automate reporting and surface actionable insights.',
  },
  {
    id: 'python-cloud',
    title: 'Python, FastAPI & Cloud Systems',
    duration: '5 Months + 1 Month Project',
    mode: 'Offline',
    description:
      'Master backend engineering through real-world APIs, PostgreSQL databases, Docker containers, and AI automation pipelines. Build resilient services designed for scale.',
  },
  {
    id: 'ai-automation',
    title: 'No-Code AI & Workflow Automation',
    duration: '6 Weeks',
    mode: 'Online',
    description:
      'A fast, hands-on sprint into how modern AI agents and automation pipelines work in practice. Build real business workflows using n8n, APIs, and prompt engineering.',
  },
];

const TECH_PROJECTS = [
  {
    id: 'pulsedesk',
    category: 'AI Platform',
    title: 'PulseDesk AI',
    description:
      'An autonomous customer support copilot with live ticket routing, embeddings search, and human-in-the-loop escalation.',
    accent: 'from-violet-600/30 via-indigo-950/80 to-cyan-500/20',
    badge: '68% Faster Resolution',
  },
  {
    id: 'fintrack',
    category: 'Web App',
    title: 'FinTrack Ledger',
    description:
      'A high-throughput payment reconciliation dashboard handling concurrent webhooks with automated anomaly alerts.',
    accent: 'from-emerald-600/25 via-zinc-900/90 to-cyan-500/20',
    badge: '10k+ Tx/Min Simulated',
  },
  {
    id: 'medisync',
    category: 'Full-Stack App',
    title: 'MediSync Portal',
    description:
      'A clinic appointment and digital prescription platform with real-time doctor availability and encrypted patient records.',
    accent: 'from-orange-500/25 via-zinc-900/90 to-violet-600/25',
    badge: 'HIPAA-Ready Architecture',
  },
  {
    id: 'metriclens',
    category: 'Data & BI',
    title: 'MetricLens BI',
    description:
      'An end-to-end e-commerce analytics pipeline tracking cohort retention, CAC, and SKU-level margins in real time.',
    accent: 'from-sky-500/25 via-zinc-900/90 to-purple-600/25',
    badge: '12+ Live Data Sources',
  },
];

const SUCCESS_STORIES = [
  {
    name: 'Aarav Menon',
    role: 'Full-Stack Engineer',
    company: 'Zoho Corp',
    quote:
      'E26 Tech School shifted me from watching tutorials to shipping real APIs every week. My portfolio projects were the main talking point in my interviews.',
  },
  {
    name: 'Fathima N.',
    role: 'Python & AI Developer',
    company: 'TCS Digital',
    quote:
      'The cohort-based code reviews and mock technical rounds gave me the confidence to crack my first engineering role within 4 weeks of graduating.',
  },
  {
    name: 'Rohan Kulkarni',
    role: 'Data Analyst',
    company: 'Swiggy',
    quote:
      'Learning SQL, Python, and storytelling with real messy datasets made all the difference. 100% practical from day one.',
  },
];

const TECH_BLOGS = [
  {
    date: 'Dec 2026',
    readTime: '5 min read',
    title: 'Why AI-Native Developers Are Replacing Traditional Junior Roles',
    excerpt:
      'How mastering prompt engineering, system design, and rapid prototyping sets modern tech graduates apart.',
  },
  {
    date: 'Nov 2026',
    readTime: '4 min read',
    title: 'Inside a 100% Practical Cohort: How We Build 500+ Student Projects',
    excerpt:
      'A behind-the-scenes look at our weekly sprint reviews, GitHub workflows, and production deployment standards.',
  },
  {
    date: 'Oct 2026',
    readTime: '6 min read',
    title: 'Python vs. TypeScript in 2027: What Should You Learn First?',
    excerpt:
      'A practical breakdown of job market demand, salary trajectories, and how both ecosystems complement each other.',
  },
];

const REVEAL_PARAGRAPH_WORDS =
  'Every cohort progresses from clean foundational code to live production deployments, weekly architecture reviews, and direct mock interviews with our hiring partners.'.split(
    ' '
  );

const ScrollRevealWord: React.FC<{
  word: string;
  index: number;
  total: number;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
}> = ({ word, index, total, progress }) => {
  const start = index / total;
  const end = (index + 1) / total;
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block text-white">
      {word}
    </motion.span>
  );
};

const AnimatedCounter: React.FC<{ target: number; suffix: string }> = ({ target, suffix }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, target, {
      duration: 1.8,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-heading text-3xl font-bold text-violet-400 sm:text-4xl">
      {display}
      {suffix}
    </span>
  );
};

export const TechSchoolPage: React.FC<TechSchoolPageProps> = ({
  onBackToSchools,
}) => {
  const [activeNav, setActiveNav] = useState<TechNavKey>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [connectOpen, setConnectOpen] = useState(false);
  const [projectsModalOpen, setProjectsModalOpen] = useState(false);
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [coreExpanded, setCoreExpanded] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', track: 'AI-Infused Full-Stack' });

  const revealRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress: revealProgress } = useScroll({
    target: revealRef,
    offset: ['start 0.85', 'end 0.55'],
  });

  const [techpreneurModalOpen, setTechpreneurModalOpen] = useState(false);
  const [techpreneurSubmitted, setTechpreneurSubmitted] = useState(false);
  const [showCoursesPage, setShowCoursesPage] = useState(false);
  const [showTechBlogs, setShowTechBlogs] = useState(false);

  const scrollToSection = (key: TechNavKey) => {
    setActiveNav(key);
    setMobileMenuOpen(false);
    if (key === 'blogs') {
      setShowCoursesPage(false);
      setShowTechBlogs(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setShowTechBlogs(false);
    if (key === 'courses') {
      setShowCoursesPage(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setShowCoursesPage(false);
    if (key === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setTimeout(() => {
      const el = document.getElementById(`tech-${key}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleConnectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setConnectOpen(false);
      setFormData({ name: '', email: '', phone: '', track: 'AI-Infused Full-Stack' });
    }, 1800);
  };

  const navItems: { key: TechNavKey; label: string }[] = [
    { key: 'home', label: 'Home' },
    { key: 'courses', label: 'Courses' },
    { key: 'projects', label: 'Projects' },
    { key: 'success-story', label: 'Success Story' },
    { key: 'blogs', label: 'Blogs' },
  ];

  return (
    <div className="relative min-h-screen bg-[#08080c] text-white selection:bg-violet-500/30 selection:text-white overflow-x-hidden">
      <InteractiveDotGrid />
      {/* Top Atmospheric Orange-to-Purple Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-85"
        style={{
          background:
            'radial-gradient(ellipse 55% 65% at 20% 0%, rgba(234, 88, 12, 0.55) 0%, transparent 70%), radial-gradient(ellipse 55% 65% at 78% 0%, rgba(139, 92, 246, 0.6) 0%, transparent 70%)',
        }}
      />

      {/* Sticky / Top Header */}
      <header className="relative z-40 mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
        {/* Left: E26 Logo + TECH SCHOOL */}
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="flex items-center gap-2">
            <span className="font-heading text-2xl font-extrabold tracking-tight text-white">
              E26<span className="text-green-500">.</span>
            </span>
          </div>
          <span className="h-6 w-px bg-white/25" />
          <div className="flex flex-col leading-none">
            <span className="text-[11px] font-bold tracking-[0.22em] text-white uppercase">
              TECH
            </span>
            <span className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold tracking-[0.18em] text-white/80 uppercase">
              <span className="inline-block h-1.5 w-2 rounded-sm bg-violet-400" />
              SCHOOL
            </span>
          </div>
        </button>

        {/* Center Navigation Menu: Home, Courses, Projects, Success Story, Blogs */}
        <nav
          aria-label="Tech School Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navItems.map((item) => {
            const isActive = activeNav === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => scrollToSection(item.key)}
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-white/75 hover:text-white'
                }`}
              >
                {isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Let's Connect + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setConnectOpen(true)}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 shadow-lg transition hover:bg-zinc-100 active:scale-95"
          >
            <span>Let&apos;s Connect</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="relative z-30 mx-4 mb-6 rounded-2xl border border-white/10 bg-[#111118]/95 p-5 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => scrollToSection(item.key)}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium ${
                    activeNav === item.key
                      ? 'bg-violet-500/20 text-white'
                      : 'text-white/75 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {activeNav === item.key && (
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                  )}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setConnectOpen(true);
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {showTechBlogs ? (
        <BlogsPage initialCategory="Tech" />
      ) : showCoursesPage ? (
        <div className="pt-16">
          <TechCoursesSection
            onEnquire={() => {
              setTechpreneurSubmitted(false);
              setTechpreneurModalOpen(true);
            }}
          />
        </div>
      ) : (
        <>
      {/* HERO SECTION */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 pt-6 pb-16 sm:px-8 lg:pt-12">
        <div className="relative grid items-center gap-12 lg:grid-cols-12">
          {/* Far-left vertical social icons (desktop) */}
          <div className="hidden xl:flex flex-col gap-3 absolute -left-6 top-1/2 -translate-y-1/2">
            <a
              href="#instagram"
              aria-label="Instagram"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/60 transition hover:border-violet-400 hover:text-white"
            >
              <Instagram className="h-3.5 w-3.5" />
            </a>
            <a
              href="#youtube"
              aria-label="YouTube"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/60 transition hover:border-violet-400 hover:text-white"
            >
              <Youtube className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Left Column: Headline & CTA */}
          <div className="lg:col-span-6 xl:pl-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-3 text-sm font-medium text-white/80 sm:text-base"
            >
              E26 Engineering &amp; AI Academy
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-heading text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
            >
              Build Real Systems. <br />
              Launch Your Tech Career.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollToSection('courses')}
                className="inline-flex items-center gap-2 rounded-full bg-[#7C5CFF] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(124,92,255,0.45)] transition hover:bg-[#6D4AFF] active:scale-95"
              >
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>

            {/* Angled Tech Callout Lines (matching reference style) */}
            <div className="mt-14 hidden sm:flex flex-col gap-6 max-w-xs ml-auto lg:mr-4">
              <button
                type="button"
                onClick={() => scrollToSection('courses')}
                className="group text-left"
              >
                <div className="flex items-center justify-between text-xs font-medium text-white/85 group-hover:text-white">
                  <span>
                    Production-Grade <br /> Engineering
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <svg
                  viewBox="0 0 220 24"
                  className="mt-1.5 h-6 w-full overflow-visible"
                  fill="none"
                >
                  <path
                    d="M0 22 H130 L152 4 H220"
                    stroke="url(#techLine1)"
                    strokeWidth="1.25"
                  />
                  <defs>
                    <linearGradient id="techLine1" x1="0" y1="0" x2="220" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#4C1D95" stopOpacity="0.4" />
                      <stop offset="1" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                </svg>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group text-left"
              >
                <div className="flex items-center justify-between text-xs font-medium text-white/85 group-hover:text-white">
                  <span>
                    Live Mentor-Led <br /> Sprints
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-white/70 transition group-hover:translate-x-0.5" />
                </div>
                <svg
                  viewBox="0 0 220 24"
                  className="mt-1.5 h-6 w-full overflow-visible"
                  fill="none"
                >
                  <path
                    d="M0 22 H130 L152 4 H220"
                    stroke="url(#techLine2)"
                    strokeWidth="1.25"
                  />
                  <defs>
                    <linearGradient id="techLine2" x1="0" y1="0" x2="220" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#4C1D95" stopOpacity="0.4" />
                      <stop offset="1" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                </svg>
              </button>
            </div>
          </div>

          {/* Right Column: Custom Futuristic Neural Core & Orbital Circuit Diagram (Unique, not same VR diagram) */}
          <div className="relative flex items-center justify-center lg:col-span-6">
            <div
              onClick={() => setCoreExpanded((prev) => !prev)}
              title="Click to toggle tech stack orbit"
              className="relative flex h-[340px] w-[340px] cursor-pointer items-center justify-center sm:h-[420px] sm:w-[420px]"
            >
              {/* Interactive Rotating Tech Stack Burst from Center */}
              <AnimatePresence>
                {coreExpanded && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.2, rotate: -45 }}
                    animate={{ opacity: 1, scale: 1, rotate: 360 }}
                    exit={{ opacity: 0, scale: 0.2, rotate: 0 }}
                    transition={{
                      opacity: { duration: 0.35 },
                      scale: { type: 'spring', stiffness: 140, damping: 16 },
                      rotate: { duration: 28, repeat: Infinity, ease: 'linear' },
                    }}
                    className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
                  >
                    {[
                      { label: 'React', color: 'border-cyan-400/50 text-cyan-300', angle: 0 },
                      { label: 'AI / LLM', color: 'border-violet-400/50 text-violet-300', angle: 45 },
                      { label: 'Node.js', color: 'border-emerald-400/50 text-emerald-300', angle: 90 },
                      { label: 'TypeScript', color: 'border-sky-400/50 text-sky-300', angle: 135 },
                      { label: 'Python', color: 'border-amber-400/50 text-amber-300', angle: 180 },
                      { label: 'Cloud', color: 'border-indigo-400/50 text-indigo-300', angle: 225 },
                      { label: 'Next.js', color: 'border-white/40 text-white', angle: 270 },
                      { label: 'Docker', color: 'border-blue-400/50 text-blue-300', angle: 315 },
                    ].map((tech) => {
                      const rad = (tech.angle * Math.PI) / 180;
                      const radius = 155;
                      const x = Math.round(Math.cos(rad) * radius);
                      const y = Math.round(Math.sin(rad) * radius);
                      return (
                        <motion.span
                          key={tech.label}
                          initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                          animate={{ x, y, scale: 1, opacity: 1 }}
                          exit={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 160, damping: 16 }}
                          className={`absolute rounded-full border bg-[#0e0e16]/90 px-3 py-1 font-mono text-[11px] font-semibold shadow-lg backdrop-blur-md ${tech.color}`}
                        >
                          {tech.label}
                        </motion.span>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
              {/* Ambient Glow */}
              <div
                aria-hidden="true"
                className="absolute inset-6 rounded-full opacity-60 blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(139,92,246,0.55) 0%, rgba(56,189,248,0.28) 45%, rgba(234,88,12,0.18) 80%, transparent 100%)',
                }}
              />

              {/* Custom Futuristic SVG Orbital Neural Core */}
              <svg
                viewBox="0 0 400 400"
                className="relative z-10 h-full w-full drop-shadow-[0_0_35px_rgba(139,92,246,0.35)]"
                fill="none"
              >
                <defs>
                  <radialGradient id="coreGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="28%" stopColor="#A78BFA" />
                    <stop offset="65%" stopColor="#6D28D9" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#08080C" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="ringViolet" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="50%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#F97316" />
                  </linearGradient>
                </defs>

                {/* Outer dashed telemetry ring (slow clockwise rotation) */}
                <g>
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 200 200"
                    to="360 200 200"
                    dur="48s"
                    repeatCount="indefinite"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="172"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1"
                    strokeDasharray="4 8"
                  />
                </g>

                {/* Tilted 3D Orbital Ring 1 + Nodes (clockwise rotation) */}
                <g>
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 200 200"
                    to="360 200 200"
                    dur="24s"
                    repeatCount="indefinite"
                  />
                  <ellipse
                    cx="200"
                    cy="200"
                    rx="156"
                    ry="58"
                    transform="rotate(-24 200 200)"
                    stroke="url(#ringViolet)"
                    strokeWidth="1.75"
                    strokeOpacity="0.85"
                  />
                  <circle cx="338" cy="140" r="5" fill="#38BDF8" />
                  <circle cx="62" cy="260" r="5" fill="#F97316" />
                </g>

                {/* Tilted 3D Orbital Ring 2 + Nodes (counter-clockwise rotation) */}
                <g>
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="360 200 200"
                    to="0 200 200"
                    dur="30s"
                    repeatCount="indefinite"
                  />
                  <ellipse
                    cx="200"
                    cy="200"
                    rx="156"
                    ry="58"
                    transform="rotate(28 200 200)"
                    stroke="rgba(56, 189, 248, 0.55)"
                    strokeWidth="1.25"
                    strokeDasharray="10 6"
                  />
                  <circle cx="290" cy="296" r="4" fill="#A78BFA" />
                  <circle cx="110" cy="106" r="4" fill="#FFFFFF" />
                </g>

                <ellipse
                  cx="200"
                  cy="200"
                  rx="120"
                  ry="120"
                  stroke="rgba(167, 139, 250, 0.3)"
                  strokeWidth="1"
                />

                {/* Glowing Neural Core */}
                <motion.circle
                  cx="200"
                  cy="200"
                  r="88"
                  fill="url(#coreGrad)"
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transformOrigin: '200px 200px', transformBox: 'view-box' }}
                />

                {/* Inner Geometric Octagons (gentle counter-rotation) */}
                <g>
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 200 200"
                    to="360 200 200"
                    dur="36s"
                    repeatCount="indefinite"
                  />
                  <polygon
                    points="200,136 245,155 264,200 245,245 200,264 155,245 136,200 155,155"
                    stroke="rgba(255,255,255,0.65)"
                    strokeWidth="1.25"
                    fill="rgba(124, 92, 255, 0.14)"
                  />
                </g>
                <g>
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="360 200 200"
                    to="0 200 200"
                    dur="22s"
                    repeatCount="indefinite"
                  />
                  <polygon
                    points="200,156 231,169 244,200 231,231 200,244 169,231 156,200 169,169"
                    stroke="#38BDF8"
                    strokeWidth="1"
                    fill="rgba(56, 189, 248, 0.08)"
                  />
                </g>
              </svg>

              {/* Floating Tech Badges */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-8 right-2 rounded-full border border-white/15 bg-[#12121a]/90 px-3 py-1.5 text-[11px] font-medium text-cyan-300 backdrop-blur-md"
              >
                AI &amp; Neural Systems
              </motion.div>
              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-10 left-0 rounded-full border border-white/15 bg-[#12121a]/90 px-3 py-1.5 text-[11px] font-medium text-violet-300 backdrop-blur-md"
              >
                Full-Stack &amp; Cloud
              </motion.div>
            </div>
          </div>
        </div>

        {/* STATS BAR (matching reference rounded gradient-border card) */}
        <div className="mt-10 rounded-2xl bg-gradient-to-r from-orange-500/40 via-white/10 to-violet-500/45 p-[1px]">
          <div className="grid grid-cols-1 divide-y divide-white/10 rounded-2xl bg-[#111116]/95 px-6 py-6 backdrop-blur-md sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center justify-center gap-3 py-3 sm:py-0">
              <AnimatedCounter target={1500} suffix="+" />
              <span className="text-xs leading-tight text-white/80 sm:text-sm">
                Students <br /> Placed
              </span>
            </div>
            <div className="flex items-center justify-center gap-3 py-3 sm:py-0">
              <AnimatedCounter target={100} suffix="%" />
              <span className="text-xs leading-tight text-white/80 sm:text-sm">
                Placement <br /> Support
              </span>
            </div>
            <div className="flex items-center justify-center gap-3 py-3 sm:py-0">
              <AnimatedCounter target={500} suffix="+" />
              <span className="text-xs leading-tight text-white/80 sm:text-sm">
                Projects <br /> Completed
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ECOSYSTEM INTRO SECTION */}
      <section className="relative z-10 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
          {/* Left: Heading + Tech Stack Icons */}
          <div className="flex flex-col items-start lg:col-span-5 lg:items-center lg:text-center">
            <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
              Built for Modern <br />
              <span className="bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">
                Tech Builders
              </span>
            </h2>

            {/* Tech Tool Icons Row */}
            <div className="mt-6 flex flex-wrap items-center gap-3.5 lg:justify-center">
              {/* React */}
              <div
                title="React"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#12121a] transition hover:-translate-y-0.5 hover:border-cyan-400/50"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <circle cx="12" cy="12" r="2.2" fill="currentColor" />
                  <ellipse cx="12" cy="12" rx="10" ry="4" />
                  <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
                  <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
                </svg>
              </div>
              {/* Git */}
              <div
                title="Git"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#12121a] transition hover:-translate-y-0.5 hover:border-orange-400/50"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-orange-500" fill="currentColor">
                  <path d="M21.62 11.11l-8.73-8.73a1.3 1.3 0 0 0-1.84 0L9.22 4.21l2.3 2.3a1.54 1.54 0 0 1 1.95 1.96l2.22 2.22a1.54 1.54 0 1 1-.92.87l-2.07-2.07v5.45a1.54 1.54 0 1 1-1.27-.04V9.36a1.54 1.54 0 0 1-.84-2.02L8.32 5.07 2.38 11.01a1.3 1.3 0 0 0 0 1.84l8.73 8.73a1.3 1.3 0 0 0 1.84 0l8.67-8.63a1.3 1.3 0 0 0 0-1.84z" />
                </svg>
              </div>
              {/* TypeScript */}
              <div
                title="TypeScript"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#12121a] transition hover:-translate-y-0.5 hover:border-blue-400/50"
              >
                <span className="font-mono text-xs font-extrabold text-blue-400">TS</span>
              </div>
              {/* Python */}
              <div
                title="Python"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#12121a] transition hover:-translate-y-0.5 hover:border-yellow-400/50"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                  <path d="M12 2c-3.3 0-3.1 1.4-3.1 1.4v1.5h3.2v.5H7.6S5 5.1 5 8.5s2.2 3.3 2.2 3.3h1.3V10s-.1-2.2 2.2-2.2h3.1s2.1 0 2.1-2V3.5S16.2 2 12 2z" fill="#38BDF8" />
                  <path d="M12 22c3.3 0 3.1-1.4 3.1-1.4v-1.5h-3.2v-.5h4.5s2.6.3 2.6-3.1-2.2-3.3-2.2-3.3h-1.3V14s.1 2.2-2.2 2.2h-3.1s-2.1 0-2.1 2v2.3S7.8 22 12 22z" fill="#FACC15" />
                </svg>
              </div>
              {/* Docker / Cloud */}
              <div
                title="Cloud & Containers"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#12121a] transition hover:-translate-y-0.5 hover:border-sky-400/50"
              >
                <Cpu className="h-5 w-5 text-sky-400" />
              </div>
              {/* AI Workflows */}
              <div
                title="AI & LLM Workflows"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#12121a] transition hover:-translate-y-0.5 hover:border-violet-400/50"
              >
                <Sparkles className="h-5 w-5 text-violet-400" />
              </div>
            </div>
          </div>

          {/* Right: Original Two-Paragraph E26 Copy */}
          <div className="space-y-6 lg:col-span-7">
            <p className="text-lg leading-relaxed text-white/90 sm:text-xl">
              <strong className="font-semibold text-white">E26 Tech School</strong> trains
              ambitious learners through a studio-first engineering model. Instead of passive
              lectures, you ship full-stack applications, AI-powered workflows, and scalable cloud
              APIs alongside practicing mentors.
            </p>
            <p
              ref={revealRef}
              className="text-base leading-relaxed sm:text-lg"
            >
              {REVEAL_PARAGRAPH_WORDS.map((word, idx) => (
                <ScrollRevealWord
                  key={`${word}-${idx}`}
                  word={word}
                  index={idx}
                  total={REVEAL_PARAGRAPH_WORDS.length}
                  progress={revealProgress}
                />
              ))}
            </p>
          </div>
        </div>
      </section>

      {/* COURSES SECTION */}
      <section id="tech-courses" className="relative z-10 py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.6rem]">
                Pick Your Track. <br />
                We&apos;ll Build It With You.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/65">
              Every track blends core engineering with practical AI workflows so you ship
              faster, think sharper, and graduate job-ready.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {OFFICIAL_TRAINING_CATALOG.filter((c) => c.schoolId === 'tech').map((course, idx) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: 'easeOut' }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl bg-gradient-to-br from-orange-500/35 via-white/10 to-violet-500/40 p-[1px] transition hover:from-orange-500/60 hover:to-violet-500/70"
              >
                <div className="flex h-full flex-col justify-between rounded-2xl bg-[#121218] p-7 sm:p-8">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-heading text-2xl font-bold leading-snug text-white">
                        {course.title}
                      </h3>
                      <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-violet-300">
                        {course.code}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80">
                        <Clock className="h-3.5 w-3.5 text-violet-300" />
                        <span>3M / 6M Tracks</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80">
                        <Monitor className="h-3.5 w-3.5 text-cyan-300" />
                        <span>Online / Offline</span>
                      </span>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-white/70">
                      {course.project}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {course.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-white/75"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 border-t border-white/10 pt-5">
                    <button
                      type="button"
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, track: course.title }));
                        setConnectOpen(true);
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 shadow-md transition hover:bg-zinc-100 active:scale-95"
                    >
                      <span>Know More</span>
                      <ArrowRight className="h-3.5 w-3.5 text-violet-600" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="tech-projects" className="relative z-10 py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.6rem]">
                Your Code, Your Builds. <br />
                Your Proof.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/65">
              You&apos;ll ship real, working applications that prove what you can build — not
              classroom exercises, but production-ready portfolio pieces.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left: Interactive Project Carousel Card */}
            <div className="lg:col-span-8 rounded-2xl bg-gradient-to-br from-orange-500/35 via-white/10 to-violet-500/40 p-[1px]">
              <div className="flex h-full flex-col justify-between rounded-2xl bg-[#121218] p-5 sm:p-7">
                {/* Visual Preview Frame */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-xl border border-white/10 bg-[#09090d]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={PORTFOLIO_PROJECTS[activeProjectIdx].id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#12121a] p-6 sm:p-8"
                    >
                      <img
                        src={
                          PORTFOLIO_PROJECTS[activeProjectIdx].liveUrl
                            ? `https://image.thum.io/get/width/1200/crop/800/${PORTFOLIO_PROJECTS[activeProjectIdx].liveUrl}`
                            : '/images/projects.jpg'
                        }
                        alt={PORTFOLIO_PROJECTS[activeProjectIdx].title}
                        onError={(e) => {
                          e.currentTarget.src = '/images/projects.jpg';
                        }}
                        className="absolute inset-0 h-full w-full object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30" />
                      <div className="relative z-10 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] font-medium text-emerald-300 backdrop-blur-md">
                          {PORTFOLIO_PROJECTS[activeProjectIdx].metricValue} {PORTFOLIO_PROJECTS[activeProjectIdx].metricLabel}
                        </span>
                      </div>

                      <div className="relative z-10 my-auto">
                        <p className="font-mono text-xs uppercase tracking-widest text-violet-300">
                          E26 Media Portfolio • {PORTFOLIO_PROJECTS[activeProjectIdx].category}
                        </p>
                        <h4 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
                          {PORTFOLIO_PROJECTS[activeProjectIdx].title}
                        </h4>
                      </div>

                      <div className="relative z-10 flex items-center gap-2 text-xs text-white/80">
                        <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
                        <span>{PORTFOLIO_PROJECTS[activeProjectIdx].client}</span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Project Info + Carousel Controls */}
                <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-white/80">
                      {PORTFOLIO_PROJECTS[activeProjectIdx].category}
                    </span>
                    <h3 className="mt-3 font-heading text-2xl font-bold text-white">
                      {PORTFOLIO_PROJECTS[activeProjectIdx].title}
                    </h3>
                    <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-white/70">
                      {PORTFOLIO_PROJECTS[activeProjectIdx].tagline}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 self-end">
                    <span className="font-mono text-xs text-white/70">
                      <strong className="text-white">
                        0{activeProjectIdx + 1}
                      </strong>{' '}
                      / 0{PORTFOLIO_PROJECTS.length}
                    </span>
                    <button
                      type="button"
                      aria-label="Previous Project"
                      onClick={() =>
                        setActiveProjectIdx((prev) =>
                          prev === 0 ? PORTFOLIO_PROJECTS.length - 1 : prev - 1
                        )
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-white hover:text-white"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next Project"
                      onClick={() =>
                        setActiveProjectIdx((prev) =>
                          prev === PORTFOLIO_PROJECTS.length - 1 ? 0 : prev + 1
                        )
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-white hover:text-white"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: 500+ Projects & 250+ Hours Stats Card */}
            <div className="lg:col-span-4 rounded-2xl bg-gradient-to-b from-orange-500/35 via-white/10 to-violet-500/40 p-[1px]">
              <div className="flex h-full flex-col items-center justify-center divide-y divide-white/10 rounded-2xl bg-[#121218] p-8 text-center">
                <div className="pb-8">
                  <div className="font-heading text-4xl font-bold text-white sm:text-5xl">
                    <AnimatedCounter target={500} suffix="+" />
                  </div>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-white/60">
                    Projects
                  </p>
                </div>
                <div className="pt-8">
                  <div className="font-heading text-4xl font-bold text-white sm:text-5xl">
                    <AnimatedCounter target={250} suffix="+" />
                  </div>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-white/60">
                    Hours of Learning
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setProjectsModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#7C5CFF] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(124,92,255,0.4)] transition hover:bg-[#6D4AFF] active:scale-95"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* TECHPRENEUR LIST CTA SECTION */}
      <section className="relative z-10 overflow-hidden py-24 text-center text-white sm:py-32">
        <div className="relative z-10 mx-auto max-w-3xl px-6">
          <h2 className="font-heading text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            Your Name Could Be Next in Our
            <br />
            Techpreneur List
          </h2>
          <div className="mt-8">
            <button
              type="button"
              onClick={() => {
                setTechpreneurSubmitted(false);
                setTechpreneurModalOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#7C3AED] px-7 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(124,58,237,0.45)] transition hover:bg-[#6D28D9] active:scale-95"
            >
              <span>Become a Techpreneur</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Animated Flowing Purple Wave Lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 220"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none mt-10 h-32 w-full sm:h-44"
        >
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <motion.path
              key={i}
              d={`M0,${130 + i * 6} C360,${70 + i * 10} 720,${180 - i * 8} 1080,${95 + i * 7} C1260,${60 + i * 5} 1380,${110 + i * 4} 1440,${105 + i * 5}`}
              stroke="#9333EA"
              strokeOpacity={0.65 - i * 0.08}
              strokeWidth={i === 0 ? 2 : 1.2}
              animate={{
                d: [
                  `M0,${130 + i * 6} C360,${70 + i * 10} 720,${180 - i * 8} 1080,${95 + i * 7} C1260,${60 + i * 5} 1380,${110 + i * 4} 1440,${105 + i * 5}`,
                  `M0,${110 + i * 5} C360,${160 - i * 8} 720,${75 + i * 9} 1080,${150 - i * 6} C1260,${120 + i * 4} 1380,${70 + i * 6} 1440,${125 + i * 4}`,
                  `M0,${130 + i * 6} C360,${70 + i * 10} 720,${180 - i * 8} 1080,${95 + i * 7} C1260,${60 + i * 5} 1380,${110 + i * 4} 1440,${105 + i * 5}`,
                ],
              }}
              transition={{
                duration: 6 + i * 0.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </svg>
      </section>

      {/* Techpreneur Enquiry Modal */}
      <AnimatePresence>
        {techpreneurModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setTechpreneurModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl border border-violet-500/30 bg-[#12121a] p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-white">
                    Become a Techpreneur
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">
                    Share your details and our team will reach out with cohort &amp; mentorship info.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setTechpreneurModalOpen(false)}
                  aria-label="Close enquiry form"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 transition hover:bg-white hover:text-zinc-950"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {techpreneurSubmitted ? (
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                  <h4 className="mt-3 font-heading text-lg font-semibold text-white">
                    Enquiry Submitted!
                  </h4>
                  <p className="mt-1 text-sm text-zinc-300">
                    Thank you for applying. Our E26 Tech School advisors will contact you shortly.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setTechpreneurSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="mb-1 block text-xs font-medium text-zinc-300">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-zinc-300">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-zinc-300">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-zinc-300">
                      Track of Interest
                    </label>
                    <select className="w-full rounded-xl border border-white/15 bg-[#0d0d14] px-4 py-2.5 text-sm text-white outline-none focus:border-violet-500">
                      <option>Full Stack Development</option>
                      <option>Mobile App Development</option>
                      <option>Python Programming &amp; AI</option>
                      <option>Data Analytics</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-zinc-300">
                      Message (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Tell us about your goals..."
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#7C3AED] py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(124,58,237,0.4)] transition hover:bg-[#6D28D9]"
                  >
                    Submit Enquiry
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <MentorsSection />

      <WhyChooseE26Section />

      <CommunityGallerySection />

      <GlobalNetworkSection />
        </>
      )}

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#08080c] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
          <div className="flex items-center gap-2 text-sm text-white/70">
            <span className="font-heading font-bold text-white">
              E26<span className="text-green-500">.</span>
            </span>
            <span>| Tech School — Part of E26 Media Academy</span>
          </div>
          <button
            type="button"
            onClick={onBackToSchools}
            className="inline-flex items-center gap-2 text-xs font-medium text-white/70 hover:text-white"
          >
            <CornerUpLeft className="h-3.5 w-3.5" />
            <span>Back to All E26 Schools</span>
          </button>
        </div>
      </footer>

      {/* Floating Bottom-Right E26 Back Button (matching reference bottom-right pill) */}
      <button
        type="button"
        onClick={onBackToSchools}
        title="Back to E26 Academy"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#12121a]/95 px-4 py-2.5 text-xs font-bold tracking-wide text-white shadow-2xl backdrop-blur-md transition hover:border-violet-400 hover:bg-[#1a1a26]"
      >
        <span>E26</span>
        <CornerUpLeft className="h-3.5 w-3.5 text-violet-400" />
      </button>

      {/* Let's Connect Modal */}
      <AnimatePresence>
        {connectOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#111118] p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setConnectOpen(false)}
                className="absolute right-4 top-4 rounded-full p-1.5 text-white/60 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <h3 className="font-heading text-xl font-bold text-white">
                Connect with E26 Tech School
              </h3>
              <p className="mt-1 text-xs text-white/65">
                Get syllabus details, upcoming cohort dates, and career counseling.
              </p>

              {submitted ? (
                <div className="mt-6 flex flex-col items-center py-6 text-center">
                  <CheckCircle2 className="h-10 w-10 text-emerald-400" />
                  <p className="mt-3 font-medium text-white">Request Received!</p>
                  <p className="mt-1 text-xs text-white/65">
                    Our Tech School advisor will reach out shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleConnectSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-white/75">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-violet-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-white/75">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-violet-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-white/75">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-violet-400 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#7C5CFF] py-3 text-sm font-semibold text-white transition hover:bg-[#6D4AFF]"
                  >
                    Request Callback
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Explore Projects Modal */}
      <AnimatePresence>
        {projectsModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="relative max-h-[85vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#111118] p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setProjectsModalOpen(false)}
                className="absolute right-4 top-4 rounded-full p-2 text-white/60 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-xs uppercase tracking-widest text-violet-400">
                E26 Media Portfolio
              </p>
              <h3 className="mt-1 font-heading text-2xl font-bold text-white">
                Flagship Projects Built by E26
              </h3>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {PORTFOLIO_PROJECTS.map((proj) => (
                  <div
                    key={proj.id}
                    className="rounded-xl border border-white/10 bg-[#171722] p-5"
                  >
                    <div className="flex items-center justify-between text-xs text-white/55">
                      <span>{proj.category}</span>
                      <span className="text-emerald-300">{proj.metricValue} {proj.metricLabel}</span>
                    </div>
                    <h4 className="mt-2 font-heading text-lg font-bold text-white">
                      {proj.title}
                    </h4>
                    <p className="mt-1 text-xs text-violet-300">{proj.client}</p>
                    <p className="mt-2.5 text-xs leading-relaxed text-white/70">
                      {proj.tagline}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
