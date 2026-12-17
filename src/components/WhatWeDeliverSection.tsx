import React, { useLayoutEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES, CaseStudy } from '../data/e26Data';

gsap.registerPlugin(ScrollTrigger);

interface WhatWeDeliverSectionProps {
  onDarkActiveChange?: (isDark: boolean) => void;
  onSelectCaseStudy?: (study: CaseStudy) => void;
}

interface OfferingCard {
  id: string;
  title: string;
  description: string;
  tiltDeg: number;
  color: string;
  studyId: string;
  glyph: 'web' | 'erp' | 'mobile' | 'ai' | 'cloud' | 'design' | 'growth' | 'security';
}

const ROW_1_CARDS: OfferingCard[] = [
  {
    id: 'web-dev',
    title: 'Website Development',
    description:
      'Need a digital headquarters built for speed? We engineer SEO-ready React & Next.js sites with sub-second loads and clear enquiry funnels.',
    tiltDeg: -1.4,
    color: '#0ea5e9',
    studyId: 'cleanpro-platform',
    glyph: 'web',
  },
  {
    id: 'software-erp',
    title: 'Software & ERP',
    description:
      'Replace fragile spreadsheets with custom POS, billing, inventory, and workflow software engineered around how your business operates.',
    tiltDeg: 0.9,
    color: '#10b981',
    studyId: 'mmart-pos',
    glyph: 'erp',
  },
  {
    id: 'mobile-apps',
    title: 'Mobile App Development',
    description:
      'Android, iOS, Flutter, and React Native apps crafted for daily reliability — from digital menus to live Google Play & App Store launches.',
    tiltDeg: -1.0,
    color: '#8b5cf6',
    studyId: 'tawakkal-app',
    glyph: 'mobile',
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    description:
      '24/7 WhatsApp Business AI assistants, smart IVR calling, and custom LLM workflows that answer and qualify leads round-the-clock.',
    tiltDeg: 1.3,
    color: '#eab308',
    studyId: 'floriva-ai',
    glyph: 'ai',
  },
];

const ROW_2_CARDS: OfferingCard[] = [
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    description:
      'Zero-downtime AWS, Vercel, and Docker architectures built to scale smoothly with your users, orders, and API integrations.',
    tiltDeg: -1.2,
    color: '#10b981',
    studyId: 'alfiya-webapp',
    glyph: 'cloud',
  },
  {
    id: 'ui-ux-brand',
    title: 'UI/UX & Brand Systems',
    description:
      'First we map the user journey. Then we craft crisp interfaces and cohesive visual systems designed to turn visitors into customers.',
    tiltDeg: 0.8,
    color: '#8b5cf6',
    studyId: 'lamiya-alkhaleej',
    glyph: 'design',
  },
  {
    id: 'seo-growth',
    title: 'SEO & Digital Growth',
    description:
      'Local SEO across Mangalore & Bangalore paired with precision Google & Meta Ads so your platform drives measurable revenue.',
    tiltDeg: -1.1,
    color: '#0ea5e9',
    studyId: 'almirath-brightleaf',
    glyph: 'growth',
  },
  {
    id: 'cyber-security',
    title: 'Cyber Security',
    description:
      'End-to-end security audits, penetration testing, and hardened cloud architectures to protect your applications and customer data.',
    tiltDeg: 1.0,
    color: '#ef4444',
    studyId: 'alfiya-webapp',
    glyph: 'security',
  },
];

const GeometricGlyph: React.FC<{ glyph: OfferingCard['glyph']; color: string }> = ({
  glyph,
  color,
}) => {
  switch (glyph) {
    case 'web':
      return (
        <svg viewBox="0 0 48 48" className="h-14 w-14" aria-hidden="true">
          <rect x="6" y="10" width="14" height="28" rx="2" fill={color} transform="rotate(-12 13 24)" />
          <rect x="24" y="8" width="14" height="28" rx="2" fill={color} opacity="0.85" transform="rotate(14 31 22)" />
        </svg>
      );
    case 'erp':
      return (
        <svg viewBox="0 0 48 48" className="h-14 w-14" aria-hidden="true">
          <rect x="21" y="6" width="6" height="14" rx="2" fill={color} />
          <rect x="21" y="28" width="6" height="14" rx="2" fill={color} />
          <rect x="6" y="21" width="14" height="6" rx="2" fill={color} transform="rotate(24 13 24)" />
          <rect x="28" y="21" width="14" height="6" rx="2" fill={color} transform="rotate(-24 35 24)" />
        </svg>
      );
    case 'mobile':
      return (
        <svg viewBox="0 0 48 48" className="h-14 w-14" aria-hidden="true">
          <rect x="10" y="10" width="12" height="12" rx="2" fill={color} />
          <rect x="26" y="10" width="12" height="12" rx="2" fill={color} />
          <rect x="18" y="20" width="12" height="12" rx="2" fill={color} transform="rotate(45 24 26)" />
        </svg>
      );
    case 'ai':
      return (
        <svg viewBox="0 0 48 48" className="h-14 w-14" aria-hidden="true">
          <path d="M8 10 H36 V38 H8 V10 Z M18 20 V28 H26 V20 H18 Z" fillRule="evenodd" fill={color} />
          <rect x="28" y="8" width="12" height="12" fill={color} opacity="0.85" />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 48 48" className="h-14 w-14" aria-hidden="true">
          <path d="M8 8 H40 V40 H26 V22 H8 V8 Z" fill={color} />
          <rect x="8" y="26" width="14" height="14" fill={color} opacity="0.75" />
        </svg>
      );
    case 'design':
      return (
        <svg viewBox="0 0 48 48" className="h-14 w-14" aria-hidden="true">
          <rect x="8" y="18" width="14" height="12" rx="2" fill={color} />
          <rect x="26" y="18" width="14" height="12" rx="2" fill={color} />
          <rect x="18" y="8" width="12" height="14" rx="2" fill={color} />
          <rect x="18" y="26" width="12" height="14" rx="2" fill={color} />
        </svg>
      );
    case 'growth':
      return (
        <svg viewBox="0 0 48 48" className="h-14 w-14" aria-hidden="true">
          <polygon points="24,6 38,14 38,34 24,42 10,34 10,14" fill="none" stroke={color} strokeWidth="6" />
          <circle cx="24" cy="24" r="5" fill={color} />
        </svg>
      );
    case 'security':
      return (
        <svg viewBox="0 0 48 48" className="h-14 w-14" aria-hidden="true">
          <path
            d="M24 6 L39 12 V24 C39 33 32 39.5 24 42 C16 39.5 9 33 9 24 V12 L24 6 Z"
            fill="none"
            stroke={color}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="23" r="4.5" fill={color} />
        </svg>
      );
  }
};

export const WhatWeDeliverSection: React.FC<WhatWeDeliverSectionProps> = ({
  onDarkActiveChange,
  onSelectCaseStudy,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const sub = subRef.current;
    const row1 = row1Ref.current;
    const row2 = row2Ref.current;
    if (!section || !title || !sub || !row1 || !row2) return;

    const ctx = gsap.context(() => {
      // Beat 1: Start pure white with dark ink so it pops white then immediately flips pure black
      gsap.set(section, { backgroundColor: '#ffffff' });
      gsap.set(title, { color: '#09090b', y: 18, opacity: 0.9 });
      gsap.set(sub, { color: '#3f3f46', y: 16, opacity: 0.85 });

      const flipTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 86%',
          end: 'bottom 20%',
          toggleActions: 'play reverse play reverse',
          onEnter: () => onDarkActiveChange?.(true),
          onLeaveBack: () => onDarkActiveChange?.(false),
          onEnterBack: () => onDarkActiveChange?.(true),
          onLeave: () => onDarkActiveChange?.(false),
        },
      });

      flipTl
        .to(section, {
          backgroundColor: '#000000',
          duration: 0.28,
          ease: 'power2.inOut',
        })
        .to(
          title,
          {
            color: '#ffffff',
            y: 0,
            opacity: 1,
            duration: 0.26,
            ease: 'power2.out',
          },
          '<'
        )
        .to(
          sub,
          {
            color: '#e4e4e7',
            y: 0,
            opacity: 1,
            duration: 0.26,
            ease: 'power2.out',
          },
          '<0.04'
        );

      // Beat 2: Animate Row 1 (4 Cards) cleanly on scroll
      const row1Cards = row1.querySelectorAll('.e26-offer-card');
      gsap.fromTo(
        row1Cards,
        { opacity: 0, y: 44 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row1,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Beat 3: Animate Row 2 (3 Cards) cleanly on scroll
      const row2Cards = row2.querySelectorAll('.e26-offer-card');
      gsap.fromTo(
        row2Cards,
        { opacity: 0, y: 44 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row2,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [onDarkActiveChange]);

  const handleCardClick = (studyId: string) => {
    const found = CASE_STUDIES.find((c) => c.id === studyId);
    if (found && onSelectCaseStudy) {
      onSelectCaseStudy(found);
    }
  };

  const renderCard = (card: OfferingCard, index: number) => {
    const floatAmplitude = index % 2 === 0 ? -11 : -8;
    const floatDuration = 3.8 + (index % 4) * 0.55;
    const floatDelay = index * 0.35;
    const sway = index % 2 === 0 ? 0.55 : -0.55;

    return (
      <div key={card.id} className="e26-offer-card h-full">
        <motion.div
          className="relative h-full will-change-transform hover:z-20"
          animate={{
            y: [0, floatAmplitude, 0],
            rotate: [card.tiltDeg - sway, card.tiltDeg + sway, card.tiltDeg - sway],
          }}
          transition={{
            duration: floatDuration,
            delay: floatDelay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          whileHover={{
            y: -16,
            rotate: 0,
            scale: 1.025,
            transition: { type: 'spring', stiffness: 260, damping: 18 },
          }}
          whileTap={{ scale: 0.99 }}
        >
          <button
            type="button"
            onClick={() => handleCardClick(card.studyId)}
            className="group relative flex h-full min-h-[360px] w-full flex-col justify-between overflow-hidden rounded-3xl border border-zinc-800/90 bg-zinc-950/95 p-8 text-left shadow-[0_18px_45px_-18px_rgba(0,0,0,0.85)] transition-colors duration-300 hover:z-10 hover:border-zinc-500 hover:bg-zinc-900/95 sm:min-h-[410px] sm:p-9"
          >
            {/* Subtle accent glow revealed when floating card is hovered */}
            <div
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25"
              style={{ backgroundColor: card.color }}
              aria-hidden="true"
            />

            <div className="relative z-10">
              <motion.div
                className="mb-7 inline-block"
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: floatDuration * 0.85,
                  delay: floatDelay + 0.15,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <GeometricGlyph glyph={card.glyph} color={card.color} />
              </motion.div>

              <h3 className="font-heading text-2xl font-semibold leading-snug tracking-tight text-white sm:text-[1.7rem]">
                {card.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base lg:text-[1.05rem]">
                {card.description}
              </p>
            </div>

            <div className="relative z-10 mt-8 inline-flex items-center gap-2 text-sm font-semibold text-zinc-200 transition-colors group-hover:text-green-400 sm:text-base">
              <span>View Project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </button>
        </motion.div>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="what-we-deliver"
      className="relative z-30 w-full rounded-t-[2rem] bg-white px-5 pb-28 shadow-[0_-20px_50px_rgba(0,0,0,0.35)] sm:px-8 lg:px-12"
    >
      {/* SCROLL BEAT 1: Clean Intro Screen (What We Deliver + Subtitle) */}
      <div className="flex min-h-[58vh] w-full items-start justify-center pb-12 pt-24 sm:pt-32">
        <div className="mx-auto max-w-4xl text-center">
          <h2
            ref={titleRef}
            className="font-heading text-5xl font-medium tracking-tight sm:text-6xl lg:text-7xl"
          >
            What We Deliver
          </h2>

          <p
            ref={subRef}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl lg:text-2xl"
          >
            A full stack of engineering, sharp UI/UX, and AI automation,
            <br className="hidden sm:inline" /> all built to scale your business and drive real revenue.
          </p>
        </div>
      </div>

      {/* SCROLL BEAT 2: 4 Large Tilted Floating Cards */}
      <div
        ref={row1Ref}
        className="mx-auto flex w-full max-w-[92rem] items-center justify-center pb-14 pt-4"
      >
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ROW_1_CARDS.map((card, index) => renderCard(card, index))}
        </div>
      </div>

      {/* SCROLL BEAT 3: 3 Large Centered Tilted Floating Cards */}
      <div
        ref={row2Ref}
        className="mx-auto flex w-full max-w-[92rem] items-center justify-center pt-4"
      >
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ROW_2_CARDS.map((card, index) => renderCard(card, index + ROW_1_CARDS.length))}
        </div>
      </div>
    </section>
  );
};
