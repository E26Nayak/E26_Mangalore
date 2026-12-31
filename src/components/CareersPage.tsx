import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ACADEMY_REGISTRATION_INFO,
  CAREER_PILLARS,
  INTERNSHIP_TRACKS,
  InternshipTrack,
  OFFICIAL_PROGRAMME_PATHS,
  OPEN_POSITIONS,
  OpenRole,
  SchoolId,
  TRAINING_SCHOOLS,
} from '../data/careersData';

gsap.registerPlugin(ScrollTrigger);

interface CareersPageProps {
  initialFocus?: 'internship' | 'hiring' | null;
  onOpenTraining: (school?: SchoolId | null) => void;
  onOpenHiring?: () => void;
  onBackHome: () => void;
}

const DEPARTMENTS: Array<'All' | OpenRole['department']> = [
  'All',
  'Engineering',
  'AI & Data',
  'Design & Brand',
  'Cybersecurity',
  'Infra & Growth',
];

export const CareersPage: React.FC<CareersPageProps> = ({
  initialFocus = null,
  onOpenTraining,
  onOpenHiring,
  onBackHome,
}) => {
  const [selectedDept, setSelectedDept] = useState<'All' | OpenRole['department']>('All');
  const [internFilter, setInternFilter] = useState<'all' | SchoolId>('all');
  const [heroTrackIdx, setHeroTrackIdx] = useState(0);
  const [heroHovered, setHeroHovered] = useState(false);
  const [activePathway, setActivePathway] = useState<'training' | 'internship' | 'hiring'>('training');
  const [selectedTrackId, setSelectedTrackId] = useState<string>(INTERNSHIP_TRACKS[0]?.id ?? '');
  const [modalTarget, setModalTarget] = useState<{
    kind: 'Internship' | 'Full-Time Role';
    title: string;
  } | null>(null);
  const [applicant, setApplicant] = useState({
    name: '',
    email: '',
    phone: '',
    portfolio: '',
    note: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialFocus) {
      window.setTimeout(() => {
        document
          .getElementById(`careers-${initialFocus}`)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }, [initialFocus]);

  // Auto-cycle live career stage card on hero right side
  useEffect(() => {
    if (heroHovered) return;
    const timer = window.setInterval(() => {
      setHeroTrackIdx((prev) => (prev + 1) % 3);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [heroHovered]);

  const HERO_STAGE_ITEMS = [
    {
      step: '01 · Training',
      badge: 'Offline / Online / Hybrid',
      accent: '#4C75FF',
      title: '10 Official Specialisations',
      detail: '3-month (2M training + 1M internship) & 6-month (4M training + 2M internship) guided paths.',
      metric: '3M (2+1) & 6M (4+2) Paths',
      cta: 'Enter Training Academy',
      action: () => onOpenTraining(null),
    },
    {
      step: '02 · Internship',
      badge: 'Guided Projects',
      accent: '#10b981',
      title: 'Apply Learning on Real Builds',
      detail: '1, 2, or 3 months internship phase across Web, Mobile, Python, Data, Security, Design & Marketing.',
      metric: '10 Tracks · Cybersecurity 3+3',
      cta: 'Jump to Internships',
      action: () =>
        { window.location.assign('/careers/internship'); window.scrollTo({ top: 0, behavior: 'smooth' }); },
    },
    {
      step: '03 · Hiring',
      badge: 'Core Studio',
      accent: '#f59e0b',
      title: 'Join Our Engineering Squad',
      detail: 'Build sub-200ms web platforms, ERP/POS software & AI workflows across Mangaluru, Bangalore & Dubai.',
      metric: '6 Open Full-Time Roles',
      cta: 'Browse Open Positions',
      action: () =>
        document.getElementById('careers-hiring')?.scrollIntoView({ behavior: 'smooth' }),
    },
  ];

  const activeStage = HERO_STAGE_ITEMS[heroTrackIdx];

  const handlePillarTiltMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(card, {
      rotateY: px * 7,
      rotateX: -py * 7,
      y: -8,
      transformPerspective: 950,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handlePillarTiltLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.55)',
      overwrite: 'auto',
    });
  };

  useLayoutEffect(() => {
    const el = pageRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.e26-cr-hero', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.e26-cr-pillar', {
        y: 36,
        opacity: 0,
        scale: 0.96,
        duration: 0.72,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Ambient floating effect on Hero Right Stage Card & Satellite Badges
      gsap.to('.e26-cr-stage-card', {
        y: -11,
        rotation: 0.65,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.e26-cr-float-pill', {
        y: 9,
        x: -4,
        rotation: -1,
        duration: 2.7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.45,
      });

      gsap.to('.e26-cr-orbit-cw', {
        rotation: 360,
        duration: 26,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.e26-cr-orbit-ccw', {
        rotation: -360,
        duration: 36,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.e26-cr-orb-a', {
        x: 34,
        y: -24,
        scale: 1.12,
        duration: 6.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.e26-cr-orb-b', {
        x: -28,
        y: 24,
        scale: 0.92,
        duration: 7.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Gentle asynchronous float on the 3 pillar wrappers (pauses cleanly on hover)
      const pillarFloats = gsap.utils.toArray<HTMLElement>('.e26-cr-pillar-float', el);
      pillarFloats.forEach((pf, idx) => {
        const tween = gsap.to(pf, {
          y: idx === 1 ? -10 : -7,
          duration: 2.9 + idx * 0.35,
          delay: idx * 0.25,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        pf.addEventListener('mouseenter', () => tween.pause());
        pf.addEventListener('mouseleave', () => tween.resume());
      });

      gsap.utils.toArray<HTMLElement>('.e26-cr-section').forEach((sec) => {
        const cards = gsap.utils.toArray<HTMLElement>('.e26-cr-card', sec);
        if (!cards.length) return;
        gsap.set(cards, { opacity: 0, y: 26 });
        ScrollTrigger.batch(cards, {
          start: 'top 86%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.62,
              stagger: 0.08,
              ease: 'power2.out',
              clearProps: 'transform',
            }),
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const filteredRoles =
    selectedDept === 'All'
      ? OPEN_POSITIONS
      : OPEN_POSITIONS.filter((r) => r.department === selectedDept);

  const filteredInternships =
    internFilter === 'all'
      ? INTERNSHIP_TRACKS
      : INTERNSHIP_TRACKS.filter((t) => t.schoolId === internFilter);

  const handlePillarClick = (id: 'training' | 'internship' | 'hiring') => {
    if (id === 'training') {
      onOpenTraining(null);
      return;
    }
    if (id === 'internship') {
      window.location.assign('/careers/internship');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (id === 'hiring' && onOpenHiring) {
      onOpenHiring();
      return;
    }
    document
      .getElementById(`careers-${id}`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openApplication = (kind: 'Internship' | 'Full-Time Role', title: string) => {
    setSubmitted(false);
    setModalTarget({ kind, title });
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const buildWhatsAppLink = () => {
    const phone =
      modalTarget?.kind === 'Internship' ? ACADEMY_REGISTRATION_INFO.phoneRaw : '918495901407';
    if (!modalTarget) return `https://wa.me/${phone}`;
    const text = `Hi E26 Team, applying for ${modalTarget.kind}: ${modalTarget.title}. Name: ${applicant.name}, Email: ${applicant.email}, Portfolio: ${applicant.portfolio || 'Attached'}.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div ref={pageRef} className="min-h-screen bg-white bg-arch-grid pt-16 text-zinc-950">
      {/* 1. REDESIGNED CREATIVE HERO: DARK EDITORIAL + INTERACTIVE PATHWAY COMMAND CENTER */}
      <section className="relative overflow-hidden border-b border-zinc-800 bg-[#0A0A0C] text-zinc-100">
        <div className="pointer-events-none absolute -top-36 left-1/2 h-[440px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 lg:px-12 lg:pt-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/80 pb-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-900/90 px-4 py-1.5 text-xs font-semibold text-zinc-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              Careers at E26 · Mangaluru · Bangalore · Dubai
            </div>
            <button
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/80 px-4 py-1.5 text-xs font-semibold text-zinc-300 transition hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
            >
              ← Back to Studio Home
            </button>
          </div>

          <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                TRAIN → INTERN → SHIP
              </div>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
                Build Things That{' '}
                <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                  Actually Ship.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                Founded in Mangaluru in 2023 around clean code and zero bloated templates, E26 Media
                grows talent across three interconnected pathways: studio{' '}
                <span className="font-semibold text-white">Training</span>, production{' '}
                <span className="font-semibold text-white">Internship</span>, and full-time{' '}
                <span className="font-semibold text-white">Hiring</span>.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  onClick={() => onOpenTraining(null)}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300"
                >
                  <GraduationCap className="h-4 w-4" />
                  Launch Training Academy
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() =>
                    document
                      .getElementById('careers-hiring')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/90 px-5 py-3 text-sm font-semibold text-zinc-100 transition hover:border-zinc-500 hover:bg-zinc-800"
                >
                  View {OPEN_POSITIONS.length} Open Roles
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-4 border-t border-zinc-800/80 pt-8">
                <div>
                  <div className="text-2xl font-bold text-white sm:text-3xl">10</div>
                  <div className="mt-1 text-xs text-zinc-400">Official Specialisations</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white sm:text-3xl">
                    {INTERNSHIP_TRACKS.length}
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">Internship Tracks</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white sm:text-3xl">
                    {OPEN_POSITIONS.length}
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">Open Core Roles</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-zinc-800 bg-zinc-900/75 p-2 shadow-2xl backdrop-blur-xl">
                <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-zinc-950/90 p-1.5">
                  {(['training', 'internship', 'hiring'] as const).map((key) => {
                    const isActive = activePathway === key;
                    return (
                      <button
                        key={key}
                        onClick={() => setActivePathway(key)}
                        className={`rounded-xl px-3 py-2.5 text-xs font-semibold capitalize transition ${
                          isActive
                            ? 'bg-zinc-800 text-white shadow-sm'
                            : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        {key}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  {activePathway === 'training' && (
                    <motion.div
                      key="training"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="p-5 sm:p-6"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-violet-300">
                          <GraduationCap className="h-4 w-4" />
                          01 · Studio Training
                        </span>
                        <span className="rounded-full border border-zinc-700 bg-zinc-800/80 px-2.5 py-0.5 text-[11px] text-zinc-300">
                          Offline · Online · Hybrid
                        </span>
                      </div>
                      <h2 className="mt-4 text-xl font-bold text-white sm:text-2xl">
                        Master Production Craft in 3 or 6 Months.
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        10 official specialisations across Engineering, AI &amp; Data, Cybersecurity,
                        Design, Video, and Marketing.
                      </p>
                      <ul className="mt-5 space-y-2.5 text-xs text-zinc-300">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                          3-Month Path: 2M Training + 1M Applied Internship
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                          6-Month Path: 4M Training + 2M Applied Internship
                        </li>
                      </ul>
                      <div className="mt-6 flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4">
                        <div>
                          <div className="text-2xl font-bold text-white">10</div>
                          <div className="text-[11px] text-zinc-400">Official Specialisations</div>
                        </div>
                        <button
                          onClick={() => onOpenTraining(null)}
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:opacity-95"
                        >
                          Enter Academy
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {activePathway === 'internship' && (
                    <motion.div
                      key="internship"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="p-5 sm:p-6"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300">
                          <Compass className="h-4 w-4" />
                          02 · Guided Internship
                        </span>
                        <span className="rounded-full border border-zinc-700 bg-zinc-800/80 px-2.5 py-0.5 text-[11px] text-zinc-300">
                          1–3 Months · Real Builds
                        </span>
                      </div>
                      <h2 className="mt-4 text-xl font-bold text-white sm:text-2xl">
                        Ship Real Client &amp; Studio Systems.
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        Apply your training on live studio builds at Shellmar Complex, Kankanady
                        (Mangaluru) or online/hybrid.
                      </p>
                      <ul className="mt-5 space-y-2.5 text-xs text-zinc-300">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                          Code reviews, live deployments &amp; portfolio proof
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                          Direct PPO conversion pathway into E26 Media
                        </li>
                      </ul>
                      <div className="mt-6 flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4">
                        <div>
                          <div className="text-2xl font-bold text-white">
                            {INTERNSHIP_TRACKS.length}
                          </div>
                          <div className="text-[11px] text-zinc-400">Active Internship Tracks</div>
                        </div>
                        <button
                          onClick={() => {
                            window.location.assign('/careers/internship');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:opacity-95"
                        >
                          Explore Tracks
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {activePathway === 'hiring' && (
                    <motion.div
                      key="hiring"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="p-5 sm:p-6"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300">
                          <Briefcase className="h-4 w-4" />
                          03 · Core Studio Hiring
                        </span>
                        <span className="rounded-full border border-zinc-700 bg-zinc-800/80 px-2.5 py-0.5 text-[11px] text-zinc-300">
                          Full-Time · Hybrid &amp; On-Site
                        </span>
                      </div>
                      <h2 className="mt-4 text-xl font-bold text-white sm:text-2xl">
                        Join the Core Builders Behind E26.
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        We hire ambitious engineers, designers, and security specialists who value
                        180ms performance and clean architecture.
                      </p>
                      <ul className="mt-5 space-y-2.5 text-xs text-zinc-300">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                          Fixed-quote accountability &amp; zero agency bloat
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                          Mangaluru HQ, Bengaluru &amp; Dubai project hubs
                        </li>
                      </ul>
                      <div className="mt-6 flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4">
                        <div>
                          <div className="text-2xl font-bold text-white">
                            {OPEN_POSITIONS.length}
                          </div>
                          <div className="text-[11px] text-zinc-400">Open Core Roles</div>
                        </div>
                        <button
                          onClick={() =>
                            onOpenHiring
                              ? onOpenHiring()
                              : document
                                  .getElementById('careers-hiring')
                                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                          }
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:opacity-95"
                        >
                          View Roles
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden border-t border-zinc-800/80 bg-zinc-950 py-3.5">
          <motion.div
            className="flex w-max gap-8 whitespace-nowrap"
            animate={{ x: ['-50%', '0%'] }}
            transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
          >
            {[
              'FULL-STACK ENGINEERING',
              'AI & DATA SYSTEMS',
              'CYBERSECURITY',
              'UI/UX & PRODUCT DESIGN',
              'PERFORMANCE MARKETING',
              'VIDEO & MOTION',
              'MANGALURU HQ',
              'BENGALURU',
              'DUBAI',
              'FULL-STACK ENGINEERING',
              'AI & DATA SYSTEMS',
              'CYBERSECURITY',
              'UI/UX & PRODUCT DESIGN',
              'PERFORMANCE MARKETING',
              'VIDEO & MOTION',
              'MANGALURU HQ',
              'BENGALURU',
              'DUBAI',
            ].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-8 text-xs font-semibold tracking-[0.2em] text-zinc-500"
              >
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/60" />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section
        id="careers-internship"
        className="e26-cr-section scroll-mt-20 border-t border-zinc-200 px-5 py-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
                02 · Internship &amp; Training Structure
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl">
                Choose Your Learning Path
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-600">
              10 specialisations · Guided sessions • Hands-on assignments • Practical projects •
              Mentorship • Portfolio development across Offline, Online &amp; Hybrid modes.
            </p>
          </div>

          {/* Two Official Programme Paths Summary */}
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {OFFICIAL_PROGRAMME_PATHS.map((path, idx) => (
              <motion.div
                key={path.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:border-zinc-300 hover:shadow-lg sm:p-7"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading text-2xl font-bold text-zinc-950">{path.title}</span>
                  <span
                    className="rounded-full px-3 py-1 text-xs font-bold text-white"
                    style={{ backgroundColor: path.accent }}
                  >
                    {path.breakdown}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">{path.description}</p>
                <p className="mt-3 font-mono text-[11px] font-semibold text-emerald-700">
                  {path.note}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Specialisation Filter Pills */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-heading text-2xl font-bold text-zinc-950">
              10 Official Specialisations ({filteredInternships.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all' as const, label: 'All Tracks (10)' },
                { key: 'tech' as const, label: 'Tech, Data & Security (6)' },
                { key: 'design' as const, label: 'Design & Video (3)' },
                { key: 'marketing' as const, label: 'Digital Marketing (1)' },
              ].map((tab) => {
                const active = internFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setInternFilter(tab.key)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      active
                        ? 'bg-zinc-950 text-white shadow'
                        : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-950'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Column Balanced Bento Grid (5x2 = 10, zero orphan cards) */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filteredInternships.map((track: InternshipTrack, idx: number) => (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: (idx % 2) * 0.08 }}
                whileHover={{ y: -4 }}
                className="group flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:border-zinc-400 hover:shadow-xl sm:p-7"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-4">
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-bold"
                      style={{
                        backgroundColor: `${track.accentColor}18`,
                        color: track.accentColor,
                      }}
                    >
                      {track.code} · {track.school}
                    </span>
                    <span className="rounded-full bg-zinc-100 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-zinc-600">
                      {track.mode}
                    </span>
                  </div>

                  {/* Title & Duration */}
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-heading text-xl font-bold text-zinc-950">
                      {track.title}
                    </h3>
                    <span className="text-xs font-semibold text-zinc-500">{track.duration}</span>
                  </div>

                  {/* Modules in 2-col mini grid */}
                  <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {track.modules.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-zinc-100 bg-zinc-50/80 p-3 text-xs text-zinc-600"
                      >
                        <div className="font-bold text-zinc-900">{m.label}</div>
                        <div className="mt-0.5 leading-relaxed">{m.detail}</div>
                      </div>
                    ))}
                  </div>

                  {/* Time Period Strip */}
                  <div className="mt-4 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-2 text-xs font-bold text-emerald-950">
                    Time Period: 3 MONTHS (2+1) · 6 MONTHS (4+2)
                  </div>

                  {/* Skills */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {track.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-lg bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-700"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-5 flex flex-col gap-3 border-t border-zinc-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-zinc-500">
                    <strong className="text-zinc-800">PROJECT /</strong> {track.project}
                  </p>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => openApplication('Internship', `${track.code} ${track.title}`)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-green-600"
                    >
                      Apply Now <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={ACADEMY_REGISTRATION_INFO.formUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 rounded-xl border border-zinc-200 px-3 py-2.5 text-xs font-bold text-zinc-700 transition hover:border-zinc-950 hover:text-zinc-950"
                      title="Open Registration Form"
                    >
                      Form <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Official Admissions & Contact Strip */}
          <div className="mt-10 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  Registration &amp; Enquiries
                </span>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-zinc-900">
                  <a
                    href={`tel:${ACADEMY_REGISTRATION_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2 transition hover:text-emerald-700"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                      <Phone className="h-4 w-4" />
                    </span>
                    {ACADEMY_REGISTRATION_INFO.phoneDisplay}
                  </a>

                  <a
                    href={`mailto:${ACADEMY_REGISTRATION_INFO.email}`}
                    className="inline-flex items-center gap-2 transition hover:text-emerald-700"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                      <Mail className="h-4 w-4" />
                    </span>
                    {ACADEMY_REGISTRATION_INFO.email}
                  </a>

                  <div className="inline-flex items-center gap-2 text-zinc-700">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <span>{ACADEMY_REGISTRATION_INFO.address}</span>
                  </div>
                </div>
              </div>

              <a
                href={ACADEMY_REGISTRATION_INFO.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-xs font-bold text-white shadow transition hover:bg-emerald-700"
              >
                Register Your Interest <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <p className="mt-5 border-t border-zinc-100 pt-4 text-[11px] leading-relaxed text-zinc-500">
              {ACADEMY_REGISTRATION_INFO.disclaimer}
            </p>
          </div>
        </div>
      </section>


      {/* Application Drawer / Modal */}
      <AnimatePresence>
        {modalTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setModalTarget(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-zinc-200 bg-white p-6 text-zinc-950 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-[11px] font-bold text-green-800">
                    {modalTarget.kind}
                  </span>
                  <h3 className="mt-2 font-heading text-2xl font-bold">{modalTarget.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalTarget(null)}
                  className="rounded-full bg-zinc-100 p-2 text-zinc-500 hover:bg-zinc-200 hover:text-zinc-950"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {submitted ? (
                <div className="mt-6 space-y-4 rounded-2xl border border-green-200 bg-green-50 p-5">
                  <div className="flex items-center gap-2 font-semibold text-green-800">
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Application Ready! Our Talent Desk Reviews Submissions Daily.</span>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-600">
                    Send your details directly via WhatsApp for priority scheduling, or email{' '}
                    <span className="font-semibold">
                      {modalTarget.kind === 'Internship'
                        ? ACADEMY_REGISTRATION_INFO.email
                        : 'hr@e26media.com'}
                    </span>{' '}
                    {modalTarget.kind === 'Internship' &&
                      `(${ACADEMY_REGISTRATION_INFO.phoneDisplay})`}
                    .
                  </p>
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-sm font-bold text-white transition hover:brightness-105"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send Application via WhatsApp
                  </a>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="mt-5 space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-zinc-600">
                        Full Name
                      </label>
                      <input
                        required
                        type="text"
                        value={applicant.name}
                        onChange={(e) => setApplicant({ ...applicant, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm focus:border-green-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-zinc-600">
                        Phone / WhatsApp
                      </label>
                      <input
                        required
                        type="tel"
                        value={applicant.phone}
                        onChange={(e) => setApplicant({ ...applicant, phone: e.target.value })}
                        placeholder="+91 98..."
                        className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm focus:border-green-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-zinc-600">Email</label>
                    <input
                      required
                      type="email"
                      value={applicant.email}
                      onChange={(e) => setApplicant({ ...applicant, email: e.target.value })}
                      placeholder="you@email.com"
                      className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm focus:border-green-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-zinc-600">
                      GitHub / Portfolio / LinkedIn / Behance URL
                    </label>
                    <input
                      type="url"
                      value={applicant.portfolio}
                      onChange={(e) => setApplicant({ ...applicant, portfolio: e.target.value })}
                      placeholder="https://github.com/..."
                      className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm focus:border-green-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-zinc-600">
                      What excites you about building with E26 Media?
                    </label>
                    <textarea
                      rows={3}
                      value={applicant.note}
                      onChange={(e) => setApplicant({ ...applicant, note: e.target.value })}
                      placeholder="Tell us about a real project you engineered or designed..."
                      className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm focus:border-green-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 py-3.5 text-sm font-bold text-white transition hover:bg-green-600"
                  >
                    Submit Application <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
