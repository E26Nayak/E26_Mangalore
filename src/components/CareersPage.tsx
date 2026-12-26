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
        { window.location.hash = '#/careers/internship'; window.scrollTo({ top: 0, behavior: 'smooth' }); },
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
      window.location.hash = '#/careers/internship';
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
      {/* 1. HERO + FLOATING PIPELINE STAGE + 3 CORE PILLARS (Training, Internship, Hiring) */}
      <section className="relative overflow-hidden border-b border-zinc-200 px-5 pb-20 pt-14 sm:px-8 lg:px-12">
        {/* Ambient Background Glow Orbs */}
        <div className="e26-cr-orb-a pointer-events-none absolute -right-24 -top-20 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="e26-cr-orb-b pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-green-400/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="e26-cr-hero inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/90 px-4 py-1.5 text-xs font-semibold text-zinc-700 shadow-sm backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              Careers at E26 Media · Mangaluru · Bangalore · Dubai
            </span>

            <button
              type="button"
              onClick={onBackHome}
              className="e26-cr-hero inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-zinc-600 shadow-sm transition hover:border-zinc-400 hover:text-zinc-950"
            >
              ← Back to Studio Home
            </button>
          </div>

          {/* 12-Col Hero Grid: Left Typography & Quick Metrics | Right Floating Orbital Talent Stage */}
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* LEFT */}
            <div className="lg:col-span-7">
              <h1 className="e26-cr-hero font-heading text-4xl font-bold leading-[1.06] tracking-tight text-zinc-950 sm:text-6xl lg:text-[4.25rem]">
                Learn It. Build It.{' '}
                <span className="relative inline-block text-green-600">
                  Ship With E26.
                  <svg
                    viewBox="0 0 320 18"
                    className="pointer-events-none absolute -bottom-2 left-0 h-3.5 w-full"
                    fill="none"
                  >
                    <motion.path
                      d="M4 12 C78 3, 184 15, 316 6"
                      stroke="#22c55e"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      strokeDasharray={340}
                      initial={{ strokeDashoffset: 340 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ duration: 0.95, delay: 0.2, ease: 'easeOut' }}
                    />
                  </svg>
                </span>
              </h1>

              <p className="e26-cr-hero mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                Founded in Mangaluru in 2023 around clean code and zero bloated templates, E26 Media
                grows talent across three interconnected pathways: studio{' '}
                <strong className="text-zinc-950">Training</strong>, production{' '}
                <strong className="text-zinc-950">Internship</strong>, and full-time{' '}
                <strong className="text-zinc-950">Hiring</strong>.
              </p>

              {/* Quick Studio Proof Strip */}
              <div className="e26-cr-hero mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenTraining(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#4C75FF] to-[#1A4FFF] px-6 py-3.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/25 transition hover:-translate-y-0.5 hover:brightness-110 sm:text-sm"
                >
                  <GraduationCap className="h-4 w-4" />
                  Launch Training Academy
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('careers-hiring')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-5 py-3.5 text-xs font-bold text-zinc-900 shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-950 sm:text-sm"
                >
                  View {OPEN_POSITIONS.length} Open Roles
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* RIGHT SIDE: Creative Orbital Talent Pipeline & Floating Live Cards */}
            <div
              onMouseEnter={() => setHeroHovered(true)}
              onMouseLeave={() => setHeroHovered(false)}
              className="e26-cr-hero relative flex min-h-[340px] items-center justify-center lg:col-span-5"
            >
              {/* Rotating Orbital Rings */}
              <div className="e26-cr-orbit-cw pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-dashed border-indigo-300/80 sm:h-[370px] sm:w-[370px]">
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#4C75FF] shadow-[0_0_12px_rgba(76,117,255,0.8)]" />
                <span className="absolute bottom-8 right-6 h-2.5 w-2.5 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
              </div>
              <div className="e26-cr-orbit-ccw pointer-events-none absolute h-[245px] w-[245px] rounded-full border border-zinc-200 sm:h-[280px] sm:w-[280px]">
                <span className="absolute -bottom-1 left-1/3 h-2.5 w-2.5 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.75)]" />
              </div>

              {/* Top-Right Floating Pill */}
              <div className="e26-cr-float-pill pointer-events-none absolute -top-1 right-0 z-20 hidden items-center gap-2.5 rounded-2xl border border-zinc-200 bg-white/95 px-3.5 py-2 shadow-lg shadow-zinc-900/10 backdrop-blur-md sm:inline-flex">
                <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-900">
                    Active Cohorts &amp; Hiring
                  </p>
                  <p className="text-[10px] text-zinc-500">Mangaluru · Bangalore</p>
                </div>
              </div>

              {/* Bottom-Left Floating Pill */}
              <div className="e26-cr-float-pill pointer-events-none absolute -bottom-2 left-0 z-20 hidden items-center gap-2.5 rounded-2xl border border-zinc-200 bg-white/95 px-3.5 py-2 shadow-lg shadow-zinc-900/10 backdrop-blur-md sm:inline-flex">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-100 text-[#4C75FF]">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-900">
                    Train → Intern → Ship
                  </p>
                  <p className="text-[10px] text-zinc-500">Direct PPO Conversion</p>
                </div>
              </div>

              {/* Main Dark Floating Pipeline Stage Card */}
              <div className="e26-cr-stage-card relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-6 text-white shadow-[0_26px_70px_rgba(9,9,11,0.28)] sm:p-7">
                <div
                  className="absolute inset-x-0 top-0 h-1 transition-colors duration-500"
                  style={{ backgroundColor: activeStage.accent }}
                />
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-25 blur-2xl transition-colors duration-500"
                  style={{ backgroundColor: activeStage.accent }}
                />

                {/* Top Step Switcher Pills */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {HERO_STAGE_ITEMS.map((item, idx) => (
                      <button
                        key={item.step}
                        type="button"
                        onClick={() => setHeroTrackIdx(idx)}
                        className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold transition ${
                          idx === heroTrackIdx
                            ? 'bg-white text-zinc-950 shadow'
                            : 'bg-zinc-900 text-zinc-400 hover:text-white'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>
                  <span className="rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                    {activeStage.badge}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.step}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="relative z-10 mt-5"
                  >
                    <p
                      className="font-mono text-xs font-bold uppercase tracking-widest"
                      style={{ color: activeStage.accent }}
                    >
                      {activeStage.step}
                    </p>
                    <h2 className="mt-1.5 font-heading text-2xl font-bold text-white">
                      {activeStage.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      {activeStage.detail}
                    </p>

                    <div className="mt-5 flex items-center justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/70 px-3.5 py-2.5 text-xs">
                      <span className="font-mono text-[11px] text-zinc-300">
                        {activeStage.metric}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                    </div>

                    <button
                      type="button"
                      onClick={activeStage.action}
                      className="mt-4 inline-flex w-full items-center justify-between rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-zinc-950 transition hover:bg-green-400"
                    >
                      <span>{activeStage.cta}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* 3 Subtitle Pillar Cards with Floating Effect, Diagonal Sheen & 3D Tilt */}
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {CAREER_PILLARS.map((pillar) => {
              const isTraining = pillar.id === 'training';
              const Icon =
                pillar.id === 'training'
                  ? GraduationCap
                  : pillar.id === 'internship'
                  ? Compass
                  : Briefcase;

              return (
                <div key={pillar.id} className="e26-cr-pillar-float will-change-transform">
                  <div
                    onClick={() => handlePillarClick(pillar.id)}
                    onMouseMove={handlePillarTiltMove}
                    onMouseLeave={handlePillarTiltLeave}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handlePillarClick(pillar.id);
                      }
                    }}
                    className={`e26-cr-pillar group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-3xl p-7 text-white shadow-xl transition-shadow duration-300 hover:shadow-2xl ${
                      isTraining ? 'ring-2 ring-[#4C75FF]/60 ring-offset-2' : ''
                    }`}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${pillar.accentGradient}`}
                    />

                    {/* Diagonal Glass Sheen Sweep */}
                    <div className="pointer-events-none absolute -inset-x-full inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition-all duration-700 group-hover:left-full group-hover:opacity-100" />

                    <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/10 blur-2xl transition duration-500 group-hover:scale-125" />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold tracking-widest text-white/75">
                          {pillar.number} · PILLAR
                        </span>
                        <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold backdrop-blur-sm">
                          {pillar.badge}
                        </span>
                      </div>

                      <div className="mt-6 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <h2 className="font-heading text-3xl font-bold tracking-tight">
                          {pillar.subtitle}
                        </h2>
                      </div>

                      <p className="mt-4 text-base font-semibold leading-snug text-white">
                        {pillar.headline}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                        {pillar.description}
                      </p>

                      <ul className="mt-5 space-y-2">
                        {pillar.highlights.map((hl) => (
                          <li key={hl} className="flex items-center gap-2 text-xs text-white/90">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-green-300" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative z-10 mt-8 flex items-center justify-between border-t border-white/15 pt-4">
                      <span className="text-sm font-bold">{pillar.ctaLabel}</span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-zinc-950 transition-all duration-300 group-hover:translate-x-1 group-hover:-rotate-12 group-hover:bg-green-300">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. TRAINING ACADEMY GATEWAY BANNER */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#1E275D] bg-[#000210] p-8 text-white shadow-2xl sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-75"
            style={{
              background:
                'radial-gradient(circle at 85% 20%, rgba(76,117,255,0.32), transparent 48%), radial-gradient(circle at 15% 85%, rgba(124,58,237,0.28), transparent 45%)',
            }}
          />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#9BB4FF]">
                <Sparkles className="h-3.5 w-3.5" />
                01 · Training — Dedicated Academy Experience
              </span>
              <h2 className="mt-4 font-heading text-3xl font-bold leading-tight sm:text-5xl">
                Step Inside E26 Academy.
                <br />
                Three Specialized Schools.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A7ADBE] sm:text-base">
                Launch our dedicated Training portal featuring a custom navigation bar, interactive
                Schools showcase (Tech &amp; AI, Design, Growth &amp; Marketing), alumni Success
                Stories, studio Blogs, and instant course enquiry.
              </p>

              <button
                type="button"
                onClick={() => onOpenTraining(null)}
                className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-b from-[#4C75FF] to-[#1A4FFF] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:scale-105"
              >
                Open Training Page <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-3 lg:col-span-6">
              {TRAINING_SCHOOLS.map((sch, idx) => (
                <button
                  key={sch.id}
                  type="button"
                  onClick={() => onOpenTraining(sch.id)}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.04] p-5 text-left backdrop-blur-sm transition hover:border-white/35 hover:bg-white/[0.09]"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold text-white shadow"
                      style={{ backgroundColor: sch.accentHex }}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <p className="font-heading text-lg font-bold text-white">{sch.shortName}</p>
                      <p className="mt-0.5 text-xs text-[#9AA3C2]">{sch.tagline}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SUBTITLE 02: TRAINING + INTERNSHIP TRACKS (OFFICIAL 10 SPECIALISATIONS) */}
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
            {OFFICIAL_PROGRAMME_PATHS.map((path) => (
              <div
                key={path.id}
                className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-7"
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
              </div>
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

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredInternships.map((track: InternshipTrack) => (
              <div
                key={track.id}
                className="e26-cr-card flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-zinc-300 hover:shadow-xl"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-bold"
                      style={{
                        backgroundColor: `${track.accentColor}18`,
                        color: track.accentColor,
                      }}
                    >
                      {track.code} · {track.school}
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase text-zinc-400">
                      {track.mode}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-xl font-bold text-zinc-950">
                    {track.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold text-zinc-500">{track.duration}</p>

                  {/* Modules List */}
                  <ul className="mt-4 space-y-1.5 text-xs text-zinc-600">
                    {track.modules.map((m) => (
                      <li key={m.label}>
                        <strong className="text-zinc-800">{m.label}:</strong> {m.detail}
                      </li>
                    ))}
                  </ul>

                  {/* Time Period Strip */}
                  <div className="mt-4 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-2.5 text-xs font-bold text-emerald-950">
                    Time Period: 3 MONTHS (2+1) · 6 MONTHS (4+2)
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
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

                <div className="mt-6 border-t border-zinc-100 pt-4">
                  <p className="text-xs text-zinc-500">
                    <strong className="text-zinc-800">PROJECT /</strong> {track.project}
                  </p>
                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => openApplication('Internship', `${track.code} ${track.title}`)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-zinc-950 py-3 text-xs font-bold text-white transition hover:bg-green-600"
                    >
                      Apply Now <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={ACADEMY_REGISTRATION_INFO.formUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 rounded-xl border border-zinc-200 px-3.5 py-3 text-xs font-bold text-zinc-700 transition hover:border-zinc-950 hover:text-zinc-950"
                      title="Open Registration Form"
                    >
                      Form <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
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
