import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Sparkles, Layers, Globe, Zap, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { PROJECTS } from './FeaturedWorkStackSection';

interface CountUpProps {
  end: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
}

const CountUp: React.FC<CountUpProps> = ({
  end,
  suffix = '',
  decimals = 0,
  duration = 1400,
}) => {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let start: number | null = null;
    let rafId = 0;

    const step = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(end * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [end, duration]);

  return (
    <>
      {val.toFixed(decimals)}
      {suffix}
    </>
  );
};

interface OurWorkPageProps {
  onBackHome: () => void;
}

export const OurWorkPage: React.FC<OurWorkPageProps> = ({ onBackHome }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const totalProjects = PROJECTS.length + 11;

  const scrollToProject = (index: number) => {
    const clamped = Math.max(0, Math.min(totalProjects - 1, index));
    setSelectedIndex(clamped);
    const section = sectionRef.current;
    if (!section) return;
    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    const maxScroll = Math.max(1, section.offsetHeight - window.innerHeight);
    const targetY = Math.max(0, sectionTop + (clamped / (totalProjects - 1)) * maxScroll - 80);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  useEffect(() => {
    let rafId = 0;
    const updateOnScroll = () => {
      rafId = 0;
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const maxScroll = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, (-rect.top + 96) / maxScroll));
      const idx = Math.min(totalProjects - 1, Math.floor(progress * totalProjects));
      setSelectedIndex((prev) => (prev === idx ? prev : idx));
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateOnScroll);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [totalProjects]);

  return (
    <div className="min-h-screen bg-white text-zinc-950">
      {/* Rich Hero Header */}
      <section className="relative overflow-hidden border-b border-zinc-100 bg-gradient-to-b from-zinc-50/80 via-white to-white pt-28 pb-12 sm:pt-32 sm:pb-16">
        {/* Subtle Animated Background Glow */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 right-10 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
          <motion.button
            type="button"
            onClick={onBackHome}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
            whileHover={{ x: -3 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 shadow-sm transition-colors hover:border-zinc-900 hover:text-zinc-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </motion.button>

          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="lg:col-span-8"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                <Sparkles className="h-3.5 w-3.5" />
                Our Work &amp; Portfolio
              </span>
              <h1 className="mt-4 font-heading text-4xl font-medium tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
                Products, platforms &amp;{' '}
                <span className="text-emerald-600">digital flagships</span>{' '}
                built to perform.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                From bespoke personal portfolios and multi-outlet restaurant
                systems to enterprise SaaS and mobile apps—every build is
                engineered for speed, clarity, and measurable growth.
              </p>
            </motion.div>

            <div className="grid grid-cols-3 gap-3 lg:col-span-4">
              {[
                { icon: Layers, end: PROJECTS.length, suffix: '+', decimals: 0, label: 'Featured Builds' },
                { icon: Globe, end: 5, suffix: '+', decimals: 0, label: 'Countries' },
                { icon: Zap, end: 99.9, suffix: '%', decimals: 1, label: 'Uptime & Speed' },
              ].map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.15 + idx * 0.1 }}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <Icon className="h-4 w-4 text-emerald-600" />
                    <div className="mt-2 font-heading text-2xl font-semibold text-zinc-950">
                      <CountUp end={stat.end} suffix={stat.suffix} decimals={stat.decimals} />
                    </div>
                    <div className="text-xs text-zinc-500">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 30/70 Split Interactive Showcase */}
      {(() => {
        const extraProjects = [
          {
            id: 'ak-flow-controls',
            brand: 'AK Flow Controls',
            brandTag: 'Industrial · Precision Measurement Solutions',
            topHook: 'Engineering Precision Into Every Measurement.',
            headlineBefore: 'Delivering Industrial Accuracy For',
            highlightText: 'Flow & Level',
            highlightColor: 'bg-cyan-500 text-zinc-950',
            headlineAfter: 'In Demanding Environments.',
            image: '/images/work_akflow.png',
            fallbackImage: '/images/work_akflow.png',
            liveUrl: '#',
          },
          {
            id: 'madrasa-app',
            brand: 'Madrasa App',
            brandTag: 'Mobile App · Islamic Education Platform',
            topHook: 'Empowering Islamic Education, Connecting Parents & Teachers.',
            headlineBefore: 'Tracking Student Attendance &',
            highlightText: 'Quran Progress',
            highlightColor: 'bg-violet-600 text-white',
            headlineAfter: 'In Real-Time.',
            image: '/images/work_madrasa.png',
            fallbackImage: '/images/work_madrasa.png',
            liveUrl: '#',
          },
          {
            id: 'lms',
            brand: 'LMS',
            brandTag: 'EdTech · Modern Learning Platform',
            topHook: 'Smarter Learning. Better Possibilities. — One Powerful LMS Platform.',
            headlineBefore: 'Empowering Learners With',
            highlightText: '500+ Courses',
            highlightColor: 'bg-emerald-700 text-white',
            headlineAfter: 'And Real-Time Progress Tracking.',
            image: '/images/work_lms.png',
            fallbackImage: '/images/work_lms.png',
            liveUrl: '#',
          },
          {
            id: 'hrms',
            brand: 'HRMS',
            brandTag: 'SaaS · HR & Payroll Solution',
            topHook: 'People First. Payroll Simplified. — Complete HR & Payroll Solution.',
            headlineBefore: 'Automating HR Operations With',
            highlightText: '100% Payroll Accuracy',
            highlightColor: 'bg-zinc-900 text-white',
            headlineAfter: 'And Real-Time Attendance.',
            image: '/images/work_hrms.png',
            fallbackImage: '/images/work_hrms.png',
            liveUrl: '#',
          },
          {
            id: 'clinic-management',
            brand: 'Clinic Management',
            brandTag: 'Desktop · Offline Medical Workstation',
            topHook: 'The Ultimate Offline Clinic Management System. No Internet Needed.',
            headlineBefore: 'Running Medical Practices With',
            highlightText: 'Zero Cloud',
            highlightColor: 'bg-emerald-700 text-white',
            headlineAfter: 'And Instant Local PDF Reports.',
            image: '/images/work_clinic.png',
            fallbackImage: '/images/work_clinic.png',
            liveUrl: '#',
          },
          {
            id: 'e26-inventory',
            brand: 'E26 Inventory',
            brandTag: 'SaaS · Inventory & Sales Management',
            topHook: 'Manage Your Inventory and Sales Efficiently.',
            headlineBefore: 'Powering Retail Operations With',
            highlightText: 'Real-Time Stock',
            highlightColor: 'bg-teal-600 text-white',
            headlineAfter: 'And Sales Analytics.',
            image: '/images/work_e26inventory.jpg',
            fallbackImage: '/images/work_e26inventory.jpg',
            liveUrl: '#',
          },
          {
            id: 'e26-nest',
            brand: 'E26 Nest',
            brandTag: 'SaaS · Property & Rental Management',
            topHook: 'Manage Properties, Tenants & Rentals All In One Place.',
            headlineBefore: 'Simplifying Rental Operations With',
            highlightText: 'Automated Rent',
            highlightColor: 'bg-emerald-600 text-white',
            headlineAfter: 'And Real-Time Arrears Tracking.',
            image: '/images/work_e26nest.png',
            fallbackImage: '/images/work_e26nest.png',
            liveUrl: '#',
          },
          {
            id: 'e26-fit',
            brand: 'E26 FIT',
            brandTag: 'SaaS · Gym Management Platform',
            topHook: 'Manage Your Gym Smarter & Faster — All In One Place.',
            headlineBefore: 'Streamlining Gym Operations With',
            highlightText: 'QR Check-In',
            highlightColor: 'bg-lime-400 text-zinc-950',
            headlineAfter: 'And Real-Time Dues Tracking.',
            image: '/images/work_e26fit.jpg',
            fallbackImage: '/images/work_e26fit.jpg',
            liveUrl: '#',
          },
          {
            id: 'repeat',
            brand: 'Repeat',
            brandTag: 'SaaS · Digital Stamp Cards',
            topHook: 'Turn First Visits Into Regulars With QR Digital Stamp Cards.',
            headlineBefore: 'Building Customer Loyalty With',
            highlightText: 'Zero Apps',
            highlightColor: 'bg-orange-600 text-white',
            headlineAfter: 'And 5-Second Visit Confirmation.',
            image: '/images/work_repeat.png',
            fallbackImage: '/images/work_repeat.png',
            liveUrl: '#',
          },
          {
            id: 'adv-thajuddin',
            brand: 'Adv. Thajuddin',
            brandTag: 'Personal Portfolio · Legal',
            topHook: 'Bespoke Legal Portfolio Crafted for Authority, Trust & Client Consultation.',
            headlineBefore: 'Designing a Distinguished',
            highlightText: 'Legal Presence',
            highlightColor: 'bg-zinc-200 text-zinc-950',
            headlineAfter: 'Built on Justice, Integrity & Commitment.',
            image: '/images/work_thajuddin.jpg',
            fallbackImage: '/images/work_thajuddin.jpg',
            liveUrl: '#',
          },
          {
            id: 'floriva-gifts',
            brand: 'Floriva Gifts',
            brandTag: 'Ecommerce · AI',
            topHook: 'One Australia Storefront. One WhatsApp AI Concierge. Zero Missed Orders.',
            headlineBefore: 'How Floriva Automated',
            highlightText: '24/7 AI Sales',
            highlightColor: 'bg-rose-600 text-white',
            headlineAfter: 'Across Australia & WhatsApp.',
            image: '/images/work_floriva.jpg',
            fallbackImage: '/images/work_floriva.jpg',
            liveUrl: '#',
          },
        ];

        const allProjects = [...extraProjects, ...PROJECTS];
        const activeProject = allProjects[selectedIndex] ?? allProjects[0];

        return (
          <section
            ref={sectionRef}
            style={{ minHeight: `calc(${allProjects.length * 420}px + 100vh)` }}
            className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16"
          >
            <div className="sticky top-16 lg:top-20">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="font-heading text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                    Selected Case Studies
                  </h2>
                  <p className="mt-2 text-sm text-zinc-600 sm:text-base">
                    Crafted with precision. Engineered for scale. Select any project to inspect the full build.
                  </p>
                </div>
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 font-mono text-xs font-medium text-zinc-700">
                  {String(selectedIndex + 1).padStart(2, '0')} / {String(allProjects.length).padStart(2, '0')} Projects
                </span>
              </div>

              {/* Mobile Horizontal Selector */}
              <div className="mb-6 flex gap-2 overflow-x-auto pb-2 lg:hidden">
                {allProjects.map((project, idx) => {
                  const isActive = idx === selectedIndex;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => scrollToProject(idx)}
                      className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                        isActive
                          ? 'border-zinc-950 bg-zinc-950 text-white'
                          : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
                      }`}
                    >
                      {project.brand}
                    </button>
                  );
                })}
              </div>

              {/* Desktop 30/70 Split */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-[30%_1fr] lg:items-stretch lg:gap-8">
                {/* Left 30%: Active Project Details Only (matches right card height) */}
                {(() => {
                  const detailsMap: Record<string, { summary: string; highlights: string[] }> = {
                    'ak-flow-controls': {
                      summary:
                        'B2B industrial web platform built for high-precision flow, level, and energy measurement equipment across demanding environments.',
                      highlights: ['Product Catalog & Specs', 'Industrial UI Architecture', 'Quote & Inquiry Funnel'],
                    },
                    'madrasa-app': {
                      summary:
                        'Cross-platform mobile ecosystem connecting parents, teachers, and madrasa administrators with real-time student progress.',
                      highlights: ['Daily Attendance Tracking', 'Quran & Surah Progress', 'Parent-Teacher Alerts'],
                    },
                    lms: {
                      summary:
                        'Modern learning management system designed for structured courses, assessments, and live learner analytics.',
                      highlights: ['Course & Module Builder', 'Automated Assessments', 'Learner Progress Dashboards'],
                    },
                    hrms: {
                      summary:
                        'End-to-end HR and payroll suite automating employee onboarding, attendance, leave workflows, and salary disbursement.',
                      highlights: ['Automated Payroll Runs', 'Attendance & Leave Sync', 'Role-Based Admin Portal'],
                    },
                    'clinic-management': {
                      summary:
                        'Local-first medical workstation engineered for doctors and clinics to manage patients, queues, and billing without internet.',
                      highlights: ['100% Offline Database', 'Smart Patient Queue', 'Instant PDF Reports'],
                    },
                    'e26-inventory': {
                      summary:
                        'Retail inventory and sales command center unifying till billing, multi-branch stock, and exhibition sales tracking.',
                      highlights: ['Real-Time Stock Alerts', 'Till & Credit Management', 'Sales Trend Analytics'],
                    },
                    'e26-nest': {
                      summary:
                        'Property and rental management platform centralizing tenant records, lease agreements, and automated rent collection.',
                      highlights: ['Rent & Arrears Tracking', 'Digital Lease Agreements', 'Occupancy Insights'],
                    },
                    'e26-fit': {
                      summary:
                        'All-in-one gym operations platform streamlining member check-ins, dues tracking, and membership renewals.',
                      highlights: ['QR & Code Check-In', 'Pending Dues Alerts', 'Busiest Hours Analytics'],
                    },
                    repeat: {
                      summary:
                        'Zero-app digital loyalty card system where customers scan a QR code and businesses confirm visits in 5 seconds.',
                      highlights: ['No App Download Needed', 'Instant Stamp Confirmation', 'Customer Retention Loop'],
                    },
                  };

                  const details = detailsMap[activeProject.id] ?? {
                    summary:
                      'Custom-engineered digital product crafted for speed, reliability, and measurable business growth.',
                    highlights: ['Custom UI/UX Design', 'Production Engineering', 'Scalable Architecture'],
                  };

                  return (
                    <div className="hidden lg:flex">
                      <div className="flex h-full w-full flex-col justify-between rounded-3xl border border-zinc-200 bg-zinc-950 p-6 text-white shadow-sm">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-semibold text-emerald-400">
                              {String(selectedIndex + 1).padStart(2, '0')} / {String(allProjects.length).padStart(2, '0')}
                            </span>
                            <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                              {activeProject.brandTag}
                            </span>
                          </div>

                          <h3 className="mt-5 font-heading text-2xl font-bold tracking-tight text-white">
                            {activeProject.brand}
                          </h3>

                          <p className="mt-3 text-base font-medium leading-relaxed text-zinc-200">
                            {activeProject.headlineBefore}{' '}
                            <span className={`inline-block rounded-md px-2 py-0.5 text-sm font-semibold ${activeProject.highlightColor}`}>
                              {activeProject.highlightText}
                            </span>{' '}
                            {activeProject.headlineAfter}
                          </p>

                          <p className="mt-4 border-t border-zinc-800 pt-4 text-sm leading-relaxed text-zinc-400">
                            {details.summary}
                          </p>

                          <div className="mt-5 space-y-2">
                            <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                              Key Capabilities
                            </div>
                            <ul className="space-y-1.5">
                              {details.highlights.map((item) => (
                                <li key={item} className="flex items-center gap-2 text-xs text-zinc-300">
                                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-6 border-t border-zinc-800 pt-4">
                          {activeProject.liveUrl && activeProject.liveUrl !== '#' ? (
                            <a
                              href={activeProject.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
                            >
                              Visit Live Project <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          ) : (
                            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                              Scroll to explore next build ↓
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })()}

              {/* Right 70%: Sticky Natural-Aspect-Ratio Preview */}
              <div className="lg:sticky lg:top-24">
                <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-950 text-white shadow-lg">
                  {/* Top Info Bar */}
                  <div className="flex h-[100px] flex-wrap items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-950 px-5 py-3 sm:px-7 lg:h-auto lg:py-4">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-heading text-lg font-bold text-white sm:text-xl">
                          {activeProject.brand}
                        </h3>
                        <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                          {activeProject.brandTag}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-xs text-zinc-400 sm:text-sm">
                        {activeProject.topHook}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          scrollToProject((selectedIndex - 1 + allProjects.length) % allProjects.length)
                        }
                        aria-label="Previous project"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-200 transition hover:bg-white hover:text-zinc-950"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollToProject((selectedIndex + 1) % allProjects.length)}
                        aria-label="Next project"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-200 transition hover:bg-white hover:text-zinc-950"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      {activeProject.liveUrl && activeProject.liveUrl !== '#' && (
                        <a
                          href={activeProject.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
                        >
                          Live <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Uniform-Size Preview Container */}
                  <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-900 lg:aspect-auto lg:h-[58vh] lg:min-h-[380px] lg:max-h-[540px]">
                    <AnimatePresence initial={false}>
                      <motion.img
                        key={activeProject.id}
                        src={activeProject.image}
                        alt={`${activeProject.brand} preview`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (target.src !== window.location.origin + activeProject.fallbackImage) {
                            target.src = activeProject.fallbackImage;
                          }
                        }}
                        className="block h-full w-full object-fill"
                      />
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </section>
        );
      })()}
    </div>
  );
};
