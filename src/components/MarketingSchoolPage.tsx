import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView, animate, useScroll, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Compass,
  CornerUpLeft,
  Cpu,
  Flame,
  Layers,
  Menu,
  MessageSquare,
  Mic,
  Play,
  Plus,
  Sparkles,
  TrendingUp,
  X,
  ArrowDown,
  MessageCircle,
} from 'lucide-react';
import { MarketingCoursesSection } from './MarketingCoursesSection';
import { BlogsPage } from './BlogsPage';

interface MarketingSchoolPageProps {
  onBackToSchools: () => void;
  onBackToCareers?: () => void;
}

type MarketingNavKey = 'home' | 'course' | 'success-story' | 'blog';

const NAV_ITEMS: { key: MarketingNavKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'course', label: 'Course' },
  { key: 'success-story', label: 'Success Story' },
  { key: 'blog', label: 'Blog' },
];

const STUDIO_METRICS = [
  { target: 500, label: 'Hours of Live Studio Labs' },
  { target: 1500, label: 'Graduates Placed Across Brands' },
  { target: 800, label: 'Hiring & Agency Partners' },
  { target: 200, label: 'Practicing Growth Mentors' },
];

const APPROACH_PILLARS = [
  {
    icon: Flame,
    title: 'Live Ad-Spend Labs',
    description:
      'Manage real campaign budgets on Meta and Google instead of watching recorded slides.',
  },
  {
    icon: Cpu,
    title: 'AI-First Marketing Stack',
    description:
      'Automate creative testing, funnel copy, and reporting with modern AI workflows.',
  },
  {
    icon: Layers,
    title: 'Agency-Floor Sprints',
    description:
      'Work inside weekly agency sprints with real briefs, deadlines, and client-style reviews.',
  },
  {
    icon: MessageSquare,
    title: '1:1 Growth Mentorship',
    description:
      'Direct feedback loops with practicing performance marketers and brand leads.',
  },
  {
    icon: Briefcase,
    title: 'Proof-of-Work Portfolio',
    description:
      'Graduate with live dashboards, ROAS case studies, and shipped landing pages.',
  },
  {
    icon: Mic,
    title: 'Founder & CMO Firesides',
    description:
      'Candid teardown sessions with D2C founders, creative directors, and growth heads.',
  },
  {
    icon: BarChart3,
    title: 'Live Brand Analytics',
    description:
      'Track attribution, CAC, LTV, and funnel drop-offs using GA4 and Looker Studio.',
  },
  {
    icon: Compass,
    title: 'Dedicated Placement Cell',
    description:
      'Mock interviews, portfolio critiques, and direct intros to 800+ hiring partners.',
  },
];

const MARKETING_MENTORS = [
  {
    name: 'Aarav Nair',
    role: 'Performance Marketing Lead',
    specialty: 'Meta & Google Ads · ₹12Cr+ Ad Spend',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Meera Krishnan',
    role: 'Brand & Content Strategist',
    specialty: 'D2C Storytelling · Viral Loops',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Rohan Shetty',
    role: 'SEO & Growth Architect',
    specialty: 'Technical SEO · Funnel CRO',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Zoya Fatima',
    role: 'Paid Social & Creative Director',
    specialty: 'UGC Hooks · High-ROAS Creatives',
    image:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
  },
];

const CULTURE_GALLERY = [
  {
    src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    label: 'Campaign War Room',
    span: 'lg:col-span-1 lg:row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80',
    label: 'Demo Day Pitches',
    span: 'lg:col-span-2 lg:row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80',
    label: 'Strategy Sprints',
    span: 'lg:col-span-1 lg:row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
    label: 'Mentor Critiques',
    span: 'lg:col-span-1 lg:row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    label: 'Live Ad Labs',
    span: 'lg:col-span-1 lg:row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    label: 'Cohort Community',
    span: 'lg:col-span-2 lg:row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    label: 'Creative Jam',
    span: 'lg:col-span-1 lg:row-span-1',
  },
];

const MARKETING_TESTIMONIALS = [
  {
    initial: 'R',
    name: 'Riya Sharma',
    role: 'Performance Marketer · D2C Growth Agency',
    quote:
      'Running live Meta and Google campaigns with real budgets changed everything for me. By the end of my 4+2 path, I walked into interviews with actual ROAS dashboards instead of just certificates.',
  },
  {
    initial: 'K',
    name: 'Karthik Rao',
    role: 'SEO & Content Strategist · SaaS Startup',
    quote:
      'The weekly agency-floor sprints pushed me out of my comfort zone. My mentors reviewed every piece of copy and technical audit line-by-line until it was ready for real clients.',
  },
  {
    initial: 'S',
    name: 'Sana Merchant',
    role: 'Brand & Social Media Lead · Retail Brand',
    quote:
      'E26 felt less like a classroom and more like a creative studio. From shooting UGC hooks to reading GA4 attribution, every skill I use at work today started here.',
  },
];

const MARKETING_FAQS = [
  {
    question: 'Do I need any prior marketing background to join E26?',
    answer:
      'No prior experience is required. We start from core audience psychology and copywriting fundamentals before moving into Meta & Google Ads, SEO, GA4, and AI-assisted campaign workflows.',
  },
  {
    question: 'What is the difference between the 2+1 and 4+2 paths?',
    answer:
      'The 2+1 Path (3 months) covers core digital marketing in 2 months followed by a 1-month studio internship. The 4+2 Path (6 months) goes deeper into advanced performance media, AI measurement, and multi-channel funnels for 4 months, followed by a 2-month agency internship.',
  },
  {
    question: 'Can working professionals or students attend online?',
    answer:
      'Yes. E26 offers Offline cohorts at our Mangalore studio (Shalimar Complex) as well as Online and Hybrid batches with live mentor sessions and recorded critiques.',
  },
  {
    question: 'Will I work on real ad budgets and live campaigns?',
    answer:
      'Yes. Instead of only theory slides, you will plan, launch, and optimize live Meta and Google campaigns, audit real websites for SEO, and build GA4/Looker Studio dashboards you can present in interviews.',
  },
  {
    question: 'What career roles and placement support does E26 provide?',
    answer:
      'Graduates step into roles like Performance Marketer, Social Media Strategist, SEO Specialist, and Growth Associate. Our placement cell supports you with portfolio reviews, mock interviews, and intros to 800+ hiring partners.',
  },
];

const AnimatedCounter: React.FC<{ target: number }> = ({ target }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, target]);

  return <span ref={ref}>{display}</span>;
};

export const MarketingSchoolPage: React.FC<MarketingSchoolPageProps> = ({
  onBackToSchools,
}) => {
  const [activeNav, setActiveNav] = useState<MarketingNavKey>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);

  const cultureRef = useRef<HTMLElement>(null);
  const { scrollYProgress: cultureScroll } = useScroll({
    target: cultureRef,
    offset: ['start 90%', 'start 35%'],
  });
  const cultureBg = useTransform(cultureScroll, [0, 1], ['#F7F6F2', '#121316']);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    track: 'Performance Marketing & Growth',
  });

  const handleNavClick = (key: MarketingNavKey) => {
    setActiveNav(key);
    setMobileMenuOpen(false);
    if (key === 'blog') {
      window.location.hash = '#/blogs';
      return;
    }
    if (key === 'course') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setTimeout(() => {
      const el = document.getElementById(`marketing-${key}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(
        'https://formsubmit.co/ajax/hr@e26media.com',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            School: 'E26 Marketing School',
            'Full Name': formData.name,
            'Phone / WhatsApp': formData.phone,
            Email: formData.email,
            _subject: 'New E26 Marketing School Enquiry',
            _template: 'table',
          }),
        }
      );

      if (!response.ok) {
        return;
      }

      setEnquirySubmitted(true);
    } catch {
      // Keep modal open on network error
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#121316] selection:bg-[#FF4D2D] selection:text-white">
      {/* Top Navigation Bar */}
      <header className="relative z-50 border-b border-black/10 bg-[#F7F6F2]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          {/* Left: Brand + Back to Schools */}
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToSchools}
              className="group flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-[#121316] transition hover:border-black hover:bg-[#121316] hover:text-white"
              title="Back to Schools"
              aria-label="Back to Schools"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            </button>
            <div
              onClick={() => handleNavClick('home')}
              className="flex cursor-pointer items-center gap-2.5"
            >
              <span className="text-xl font-black tracking-tight text-[#121316]">
                E26
              </span>
              <span className="h-5 w-[1.5px] bg-black/20" />
              <div className="leading-none">
                <span className="block text-xs font-bold uppercase tracking-wider text-[#121316]">
                  Marketing
                </span>
                <span className="flex items-center gap-1 text-[11px] font-semibold text-[#FF4D2D]">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#FF4D2D]" />
                  School
                </span>
              </div>
            </div>
          </div>

          {/* Center: Navigation Menu (Home, Course, Success Story, Blog) */}
          <nav className="hidden items-center gap-1 rounded-full border border-black/10 bg-white p-1.5 shadow-sm md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => handleNavClick(item.key)}
                  className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-[#121316] text-white shadow-sm'
                      : 'text-[#121316]/70 hover:text-[#121316]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Single CTA Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setEnquirySubmitted(false);
                setEnquiryOpen(true);
              }}
              className="group hidden items-center gap-2 rounded-full bg-[#FF4D2D] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#e53e20] sm:inline-flex"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-[#121316] md:hidden"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-black/10 bg-[#F7F6F2] px-4 py-4 md:hidden"
            >
              <div className="flex flex-col gap-2">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.key}
                    onClick={() => handleNavClick(item.key)}
                    className={`rounded-xl px-4 py-3 text-left text-sm font-semibold ${
                      activeNav === item.key
                        ? 'bg-[#121316] text-white'
                        : 'bg-white text-[#121316]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setEnquirySubmitted(false);
                    setEnquiryOpen(true);
                  }}
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#FF4D2D] px-4 py-3 text-sm font-semibold text-white"
                >
                  <span>Contact Us</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {activeNav === 'course' ? (
        <MarketingCoursesSection
          onEnquire={(trackTitle) => {
            setFormData((prev) => ({ ...prev, track: trackTitle }));
            setEnquirySubmitted(false);
            setEnquiryOpen(true);
          }}
        />
      ) : activeNav === 'blog' ? (
        <BlogsPage />
      ) : (
        <>
      {/* Hero Section */}
      <section
        id="marketing-home"
        className="relative overflow-hidden border-b border-black/10"
      >
        {/* Subtle Architectural Grid Background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(18,19,22,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(18,19,22,0.06) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Headline, CTA, Recognition */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7"
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#121316] shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#FF4D2D]" />
                <span>E26 Marketing School · 2026 Cohort</span>
              </div>

              <h1 className="text-4xl font-black leading-[1.05] tracking-tight text-[#121316] sm:text-5xl lg:text-6xl">
                Master the Craft.
                <br />
                Command the Market.
                <br />
                <span className="text-[#FF4D2D]">Join Marketing School.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#121316]/75 sm:text-lg">
                Learn in a studio-first space where campaigns go live, real ad
                budgets are tested, and your career growth is the priority.
              </p>

              {/* CTA Row */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => {
                    setEnquirySubmitted(false);
                    setEnquiryOpen(true);
                  }}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#121316] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#FF4D2D]"
                >
                  <span>Enquire Now</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>

                <button
                  onClick={() => handleNavClick('course')}
                  className="inline-flex items-center gap-2 rounded-full border border-black/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#121316] transition hover:border-black"
                >
                  <span>Explore Courses</span>
                </button>
              </div>

              {/* Recognition / Award Strip */}
              <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-black/10 pt-8">
                <div className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white px-4 py-3 shadow-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF4D2D]/10 text-[#FF4D2D]">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#121316]">
                      Best Institute for Practical Marketing
                    </p>
                    <p className="text-[11px] text-[#121316]/60">
                      Agency-Led Curriculum · 2026
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm">
                  <div>
                    <p className="text-xl font-black text-[#121316]">100%</p>
                    <p className="text-xs text-[#121316]/60">Live Campaign Labs</p>
                  </div>
                  <div className="h-8 w-[1px] bg-black/10" />
                  <div>
                    <p className="text-xl font-black text-[#121316]">4.8x</p>
                    <p className="text-xs text-[#121316]/60">Avg. Student ROAS</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Editorial Visual Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative lg:col-span-5"
            >
              <div className="relative overflow-hidden rounded-3xl border border-black/15 bg-[#121316] p-6 text-white shadow-2xl sm:p-8">
                {/* Top Pill */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Admissions Open
                  </span>
                  <TrendingUp className="h-5 w-5 text-[#FF4D2D]" />
                </div>

                {/* Editorial Statement inside Card */}
                <div className="mt-10 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#FF4D2D]">
                    Studio-First Learning
                  </p>
                  <h2 className="text-2xl font-bold leading-snug sm:text-3xl">
                    “We don’t just explain marketing — we make you run ads, write
                    copy, and scale real brands.”
                  </h2>
                </div>

                {/* Metric Pills */}
                <div className="mt-10 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs text-white/60">Core Tracks</p>
                    <p className="mt-1 text-sm font-bold text-white">
                      Performance, Brand &amp; Content
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs text-white/60">Format</p>
                    <p className="mt-1 text-sm font-bold text-white">
                      Offline Studio + Live Mentors
                    </p>
                  </div>
                </div>

                {/* Bottom Scroll Hint */}
                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/60">
                  <span>Scroll down to discover</span>
                  <ArrowDown className="h-4 w-4 animate-bounce text-[#FF4D2D]" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About & Live Studio Reel Section */}
      <section className="relative overflow-hidden border-b border-black/10 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Editorial Split */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-4"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-[#F7F6F2] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#121316]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF4D2D]" />
                <span>About Marketing School</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-8"
            >
              <p className="text-2xl font-bold leading-snug tracking-tight text-[#121316] sm:text-3xl">
                Here, we don&apos;t just explain marketing — we put you on the
                agency floor. You&apos;ll launch live ad campaigns, write
                high-converting copy, audit SEO funnels, and optimize real
                budgets with mentors beside you.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {[
                  'Paid Ads & ROAS',
                  'Conversion Copy',
                  'SEO & Content',
                  'Brand Strategy',
                ].map((pill, idx) => (
                  <motion.span
                    key={pill}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: 0.15 + idx * 0.06 }}
                    className="rounded-full border border-black/10 bg-[#F7F6F2] px-4 py-1.5 text-xs font-semibold text-[#121316]"
                  >
                    {pill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Interactive Live Agency Floor Reel Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65 }}
            className="relative mt-14 overflow-hidden rounded-[2rem] border border-black/15 bg-[#121316] p-8 text-white shadow-2xl sm:p-12 lg:p-16"
          >
            {/* Animated Ambient Glow */}
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.28, 0.45, 0.28],
              }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#FF4D2D] blur-[110px]"
            />
            <motion.div
              animate={{
                scale: [1.1, 1, 1.1],
                opacity: [0.2, 0.35, 0.2],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-emerald-500 blur-[120px]"
            />

            {/* Floating Live Campaign Cards */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md lg:absolute lg:left-10 lg:top-10 lg:block"
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                Live Meta Ads Lab
              </p>
              <p className="mt-0.5 text-sm font-bold text-white">+312% CTR Lift</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md lg:absolute lg:bottom-10 lg:right-10 lg:block"
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#FF4D2D]">
                Mentor Critique
              </p>
              <p className="mt-0.5 text-sm font-bold text-white">
                Weekly Live Audits
              </p>
            </motion.div>

            {/* Center Reel Trigger */}
            <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center py-6 text-center sm:py-10">
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-white/80">
                Inside E26 Marketing School
              </span>

              <h3 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-5xl">
                Built Like an Agency.
                <br />
                <span className="text-[#FF4D2D]">Taught by Practitioners.</span>
              </h3>

              <button
                onClick={() => setReelOpen(true)}
                className="group relative mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#121316] shadow-xl transition hover:scale-105 hover:bg-[#FF4D2D] hover:text-white"
              >
                <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#FF4D2D] text-white transition group-hover:bg-white group-hover:text-[#FF4D2D]">
                  <Play className="h-3.5 w-3.5 fill-current pl-0.5" />
                </span>
                <span>Watch Studio Reel</span>
              </button>
            </div>
          </motion.div>

          {/* Animated Impact Counters */}
          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {STUDIO_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-black/10 bg-[#F7F6F2] p-6 transition-shadow hover:shadow-md"
              >
                <div className="text-3xl font-black tracking-tight text-[#121316] sm:text-4xl">
                  <AnimatedCounter target={metric.target} />
                  <span className="text-[#FF4D2D]">+</span>
                </div>
                <p className="mt-2 text-xs font-medium leading-relaxed text-[#121316]/70 sm:text-sm">
                  {metric.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Reel Modal */}
      <AnimatePresence>
        {reelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setReelOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-[#121316] p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-[#FF4D2D]">
                  E26 Marketing School · Studio Reel
                </span>
                <button
                  onClick={() => setReelOpen(false)}
                  className="rounded-full bg-white/10 p-2 text-white/80 hover:bg-white/20 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-6 flex aspect-video flex-col items-center justify-center rounded-2xl border border-white/10 bg-black/50 p-6 text-center">
                <Play className="h-12 w-12 text-[#FF4D2D]" />
                <p className="mt-4 text-lg font-bold">
                  Studio Showreel Ready
                </p>
                <p className="mt-1 max-w-md text-sm text-white/60">
                  Connect your YouTube/Vimeo embed or local MP4 here to showcase
                  live student campaigns and agency-floor sessions.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Our Approach Section */}
      <section className="relative overflow-hidden border-b border-black/10 bg-[#F7F6F2] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-4"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#121316]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF4D2D]" />
                <span>Our Approach</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-8"
            >
              <h2 className="text-3xl font-black leading-tight tracking-tight text-[#121316] sm:text-4xl lg:text-5xl">
                How E26 Turns Learners Into{' '}
                <span className="text-[#FF4D2D]">Growth Operators</span>
              </h2>
            </motion.div>
          </div>

          {/* 8-Card Animated Grid */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {APPROACH_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  whileHover={{ y: -6 }}
                  className="group relative flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-6 transition-all duration-300 hover:border-[#FF4D2D]/40 hover:shadow-xl"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF4D2D]/10 text-[#FF4D2D] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#FF4D2D] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold tracking-tight text-[#121316]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#121316]/65">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section
        id="marketing-course"
        className="border-b border-black/10 bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-4"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-[#F7F6F2] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#121316]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF4D2D]" />
                <span>Courses</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-8"
            >
              <h2 className="text-3xl font-black leading-tight tracking-tight text-[#121316] sm:text-4xl lg:text-5xl">
                Career-Focused Programs{' '}
                <span className="text-[#FF4D2D]">Built for Real Growth</span>
              </h2>
            </motion.div>
          </div>

          <div className="mt-12 divide-y divide-black/10 border-y border-black/10">
            {[
              {
                badge: 'Offline / Hybrid · 4 Months + 2 Months Internship',
                title: 'Digital Marketing & AI Measurement (4+2 Path)',
                description:
                  'Our flagship 6-month agency-floor program covering audience research, copywriting, SEO, Google & Meta Ads, GA4, Search Console, and AI-assisted campaign planning, followed by a 2-month studio internship.',
              },
              {
                badge: 'Offline / Online · 2 Months + 1 Month Internship',
                title: 'Digital Marketing & AI Measurement (2+1 Path)',
                description:
                  'A fast-track 3-month cohort designed for rapid skill mastery — learn core paid media, SEO, content systems, and analytics in 2 months, then ship live campaigns during a 1-month internship.',
              },
            ].map((course, idx) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                onClick={() => {
                  setFormData((prev) => ({ ...prev, track: course.title }));
                  setEnquirySubmitted(false);
                  setEnquiryOpen(true);
                }}
                className="group grid cursor-pointer gap-6 py-8 transition-colors hover:bg-[#F7F6F2]/70 sm:px-4 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-5">
                  <span className="inline-block rounded-full border border-black/10 bg-[#F7F6F2] px-3.5 py-1 text-xs font-semibold text-[#121316]/80">
                    {course.badge}
                  </span>
                  <h3 className="mt-3 text-xl font-black tracking-tight text-[#121316] transition-colors group-hover:text-[#FF4D2D] sm:text-2xl">
                    {course.title}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-[#121316]/70 lg:col-span-6">
                  {course.description}
                </p>

                <div className="flex justify-start lg:col-span-1 lg:justify-end">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white text-[#121316] transition-all duration-300 group-hover:scale-110 group-hover:border-[#FF4D2D] group-hover:bg-[#FF4D2D] group-hover:text-white">
                    <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mentors Section */}
      <motion.section
        style={{ backgroundColor: cultureBg }}
        className="py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-4"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#121316]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF4D2D]" />
                <span>Mentors</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-8"
            >
              <h2 className="text-3xl font-black leading-tight tracking-tight text-[#121316] sm:text-4xl lg:text-5xl">
                The Practitioners Behind{' '}
                <span className="text-[#FF4D2D]">Your Growth</span>
              </h2>
            </motion.div>
          </div>

          {/* Mentors Grid */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MARKETING_MENTORS.map((mentor, idx) => (
              <motion.div
                key={mentor.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -8 }}
                className="group overflow-hidden rounded-3xl border border-black/10 bg-white p-3 shadow-sm transition-shadow duration-300 hover:shadow-xl"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#121316]">
                  <img
                    src={mentor.image}
                    alt={mentor.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="inline-block rounded-full bg-[#FF4D2D] px-3 py-1 text-[11px] font-semibold text-white">
                      {mentor.specialty}
                    </span>
                  </div>
                </div>

                <div className="px-2 pb-2 pt-4">
                  <h3 className="text-lg font-black tracking-tight text-[#121316]">
                    {mentor.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#121316]/65">
                    {mentor.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-12 flex justify-center"
          >
            <button
              onClick={() => {
                setEnquirySubmitted(false);
                setEnquiryOpen(true);
              }}
              className="group inline-flex items-center gap-3 rounded-full bg-[#121316] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#FF4D2D]"
            >
              <span>Book a Mentor Intro</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </motion.section>

      {/* Culture Section */}
      <motion.section
        ref={cultureRef}
        style={{ backgroundColor: cultureBg }}
        className="relative overflow-hidden py-16 text-white sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-4"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF4D2D]" />
                <span>Culture</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-8"
            >
              <h2 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                The Energy Here{' '}
                <span className="text-[#FF4D2D]">Feels Different</span>
              </h2>
            </motion.div>
          </div>

          {/* Asymmetric Bento Photo Collage */}
          <div className="mt-12 grid auto-rows-[200px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CULTURE_GALLERY.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.95, y: 18 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 ${item.span}`}
              >
                <img
                  src={item.src}
                  alt={item.label}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute bottom-3 left-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="rounded-full bg-[#FF4D2D] px-3 py-1 text-xs font-semibold text-white">
                    {item.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <section
        id="marketing-success-story"
        className="relative overflow-hidden border-t border-white/10 bg-[#121316] py-16 text-white sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-4"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF4D2D]" />
                <span>Testimonials</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-8"
            >
              <h2 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Hear It From Those{' '}
                <span className="text-[#FF4D2D]">Who&apos;ve Been There</span>
              </h2>
            </motion.div>
          </div>

          {/* Animated Testimonial Card */}
          <div className="mx-auto mt-14 max-w-3xl">
            <div className="relative rounded-3xl border border-white/15 bg-white/[0.03] p-8 sm:p-10">
              <div className="mb-4 text-5xl font-black leading-none text-[#FF4D2D]">
                &ldquo;
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonialIndex}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="text-base leading-relaxed text-white/85 sm:text-lg">
                    {MARKETING_TESTIMONIALS[testimonialIndex].quote}
                  </p>

                  <div className="mt-8 flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FF4D2D] text-sm font-black text-white">
                      {MARKETING_TESTIMONIALS[testimonialIndex].initial}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">
                        {MARKETING_TESTIMONIALS[testimonialIndex].name}
                      </p>
                      <p className="text-xs text-white/60">
                        {MARKETING_TESTIMONIALS[testimonialIndex].role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Prev / Next Controls */}
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                onClick={() =>
                  setTestimonialIndex((prev) =>
                    prev === 0 ? MARKETING_TESTIMONIALS.length - 1 : prev - 1
                  )
                }
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FF4D2D] text-white transition hover:scale-105 hover:bg-[#e53e20]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() =>
                  setTestimonialIndex(
                    (prev) => (prev + 1) % MARKETING_TESTIMONIALS.length
                  )
                }
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FF4D2D] text-white transition hover:scale-105 hover:bg-[#e53e20]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="border-t border-white/10 bg-[#121316] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-4"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF4D2D]" />
                <span>FAQs</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-8"
            >
              <h2 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Most Asked Questions by{' '}
                <span className="text-[#FF4D2D]">Students Like You</span>
              </h2>
            </motion.div>
          </div>

          <div className="mx-auto mt-14 max-w-4xl divide-y divide-white/15 border-y border-white/15">
            {MARKETING_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-base font-semibold text-white sm:text-lg">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 transition-transform duration-300 ${
                        isOpen
                          ? 'rotate-45 bg-[#FF4D2D] text-white border-[#FF4D2D]'
                          : 'bg-white/5 text-[#FF4D2D]'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 text-sm leading-relaxed text-white/70 sm:pr-12">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
        </>
      )}

      {/* Enquiry Modal */}
      <AnimatePresence>
        {enquiryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setEnquiryOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black text-[#121316]">
                  Enquire — Marketing School
                </h3>
                <button
                  onClick={() => setEnquiryOpen(false)}
                  className="rounded-full p-1.5 text-black/50 hover:bg-black/5 hover:text-black"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {enquirySubmitted ? (
                <div className="mt-6 rounded-2xl bg-emerald-50 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                  <p className="mt-3 font-bold text-[#121316]">
                    Enquiry Received!
                  </p>
                  <p className="mt-1 text-sm text-[#121316]/70">
                    Our admissions team will reach out to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#121316]/70">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-black/15 px-4 py-2.5 text-sm outline-none focus:border-[#FF4D2D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#121316]/70">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+91 98765 43210"
                      className="mt-1.5 w-full rounded-xl border border-black/15 px-4 py-2.5 text-sm outline-none focus:border-[#FF4D2D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#121316]/70">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-black/15 px-4 py-2.5 text-sm outline-none focus:border-[#FF4D2D]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="mt-2 w-full rounded-full bg-[#FF4D2D] py-3 text-sm font-semibold text-white transition hover:bg-[#e53e20]"
                  >
                    Submit Enquiry
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Floating Bottom-Right E26 Back Button */}
      {/* Floating WhatsApp Icon Button above E26 Button */}
      <a
        href="https://wa.me/917337753124"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-16 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition hover:scale-105 hover:bg-[#20bd5a]"
      >
        <MessageCircle className="h-5 w-5" />
      </a>

      <button
        type="button"
        onClick={onBackToSchools}
        title="Back to E26 Academy"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-black/15 bg-[#121316]/95 px-4 py-2.5 text-xs font-bold tracking-wide text-white shadow-2xl backdrop-blur-md transition hover:border-[#FF4D2D] hover:bg-[#1a1b20]"
      >
        <span>E26</span>
        <CornerUpLeft className="h-3.5 w-3.5 text-[#FF4D2D]" />
      </button>
    </div>
  );
};
