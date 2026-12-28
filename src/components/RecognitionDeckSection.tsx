import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface RecognitionDeckSectionProps {
  onDarkActiveChange?: (isDark: boolean) => void;
  lightBg?: boolean;
}

interface RecognitionCard {
  id: string;
  title: string;
  tag: string;
  description: string;
  bgClass: string;
  textClass: string;
  mutedClass: string;
  badgeLabel: string;
  trophyType: 'prism' | 'spike' | 'pillar' | 'ribbon' | 'cube' | 'obelisk';
}

const RECOGNITION_CARDS: RecognitionCard[] = [
  {
    id: 'play-store',
    title: 'Google Play Launch',
    tag: 'TAWAKKAL APP',
    description:
      'Engineered and published Tawakkal Muslim as a native Android app on Google Play — serving daily active users with fast API sync and 99.9% crash-free stability.',
    bgClass: 'bg-[#0284c7]',
    textClass: 'text-white',
    mutedClass: 'text-sky-100',
    badgeLabel: 'ANDROID LIVE',
    trophyType: 'prism',
  },
  {
    id: 'retail-erp',
    title: 'Real-Time Retail ERP',
    tag: 'MMART SUPERMARKET',
    description:
      'Replaced manual billing and spreadsheet tracking with custom barcode-ready POS software — speeding up checkout by 3.2x with real-time stock visibility.',
    bgClass: 'bg-[#ea580c]',
    textClass: 'text-white',
    mutedClass: 'text-orange-100',
    badgeLabel: '3.2X FASTER',
    trophyType: 'spike',
  },
  {
    id: 'ai-concierge',
    title: '24/7 AI Concierge',
    tag: 'FLORIVA GIFTS (AU)',
    description:
      'Built a Python LLM and WhatsApp Business AI assistant that answers floral enquiries and captures gift orders across Australia without scaling headcount.',
    bgClass: 'bg-[#7c3aed]',
    textClass: 'text-white',
    mutedClass: 'text-violet-100',
    badgeLabel: 'AI AUTOMATION',
    trophyType: 'pillar',
  },
  {
    id: 'edge-speed',
    title: '180ms Edge Speed',
    tag: 'CLEANPRO & ALFIYA',
    description:
      'Shipped React + TypeScript + Vite web platforms on global edge networks, turning local search traffic into a +140% lift in verified service leads.',
    bgClass: 'bg-[#059669]',
    textClass: 'text-white',
    mutedClass: 'text-emerald-100',
    badgeLabel: '+140% LEADS',
    trophyType: 'ribbon',
  },
  {
    id: 'global-reach',
    title: 'Borderless Delivery',
    tag: 'UAE · AU · INDIA',
    description:
      'Delivered corporate web platforms, SEO foundations, and paid media growth systems for Lamiya Alkhaleej, Al Mirath UAE, and BrightLeaf.',
    bgClass: 'bg-[#2563eb]',
    textClass: 'text-white',
    mutedClass: 'text-blue-100',
    badgeLabel: '6+ COUNTRIES',
    trophyType: 'cube',
  },
  {
    id: 'fixed-quote',
    title: 'Fixed-Quote Trust',
    tag: 'E26 ENGINEERING STANDARD',
    description:
      'Three-plus years of transparent fixed quotes, weekly staging demos, and 24/7 post-launch support — helping Karnataka startups and SMEs achieve a 320% ROI-focused digital core.',
    bgClass: 'bg-[#facc15]',
    textClass: 'text-zinc-950',
    mutedClass: 'text-zinc-800',
    badgeLabel: '320% ROI FOCUS',
    trophyType: 'obelisk',
  },
];

const SculpturalBadge: React.FC<{
  type: RecognitionCard['trophyType'];
  darkInk?: boolean;
}> = ({ type, darkInk = false }) => {
  const stroke = darkInk ? '#18181b' : '#ffffff';
  const fillPrimary = darkInk ? '#18181b' : '#ffffff';
  const fillSoft = darkInk ? 'rgba(24,24,27,0.18)' : 'rgba(255,255,255,0.22)';

  switch (type) {
    case 'prism':
      return (
        <svg viewBox="0 0 90 110" className="h-24 w-20 drop-shadow-lg" aria-hidden="true">
          <polygon points="45,8 78,34 62,92 28,92 12,34" fill={fillSoft} stroke={stroke} strokeWidth="2.5" />
          <polygon points="45,8 45,92 78,34" fill={fillSoft} />
          <rect x="24" y="92" width="42" height="10" rx="3" fill={fillPrimary} />
        </svg>
      );
    case 'spike':
      return (
        <svg viewBox="0 0 90 110" className="h-24 w-20 drop-shadow-lg" aria-hidden="true">
          <polygon points="56,6 28,62 46,62 34,94 68,44 48,44" fill={fillPrimary} />
          <rect x="22" y="92" width="46" height="10" rx="3" fill={fillSoft} stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'pillar':
      return (
        <svg viewBox="0 0 90 110" className="h-24 w-20 drop-shadow-lg" aria-hidden="true">
          <rect x="30" y="14" width="30" height="76" rx="8" fill={fillSoft} stroke={stroke} strokeWidth="2.5" />
          <circle cx="45" cy="40" r="10" fill={fillPrimary} />
          <rect x="22" y="92" width="46" height="10" rx="3" fill={fillPrimary} />
        </svg>
      );
    case 'ribbon':
      return (
        <svg viewBox="0 0 90 110" className="h-24 w-20 drop-shadow-lg" aria-hidden="true">
          <circle cx="45" cy="42" r="24" fill={fillSoft} stroke={stroke} strokeWidth="2.5" />
          <path d="M35 42 L42 49 L56 34" fill="none" stroke={stroke} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="32,64 45,92 58,64" fill={fillPrimary} />
        </svg>
      );
    case 'cube':
      return (
        <svg viewBox="0 0 90 110" className="h-24 w-20 drop-shadow-lg" aria-hidden="true">
          <polygon points="45,14 76,32 45,50 14,32" fill={fillPrimary} />
          <polygon points="14,32 45,50 45,86 14,68" fill={fillSoft} stroke={stroke} strokeWidth="2" />
          <polygon points="76,32 45,50 45,86 76,68" fill={fillSoft} stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'obelisk':
      return (
        <svg viewBox="0 0 90 110" className="h-24 w-20 drop-shadow-lg" aria-hidden="true">
          <polygon points="45,8 62,30 58,90 32,90 28,30" fill={fillSoft} stroke={stroke} strokeWidth="2.5" />
          <circle cx="45" cy="48" r="8" fill={fillPrimary} />
          <rect x="22" y="92" width="46" height="10" rx="3" fill={fillPrimary} />
        </svg>
      );
  }
};

export const RecognitionDeckSection: React.FC<RecognitionDeckSectionProps> = ({
  onDarkActiveChange,
  lightBg = false,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !onDarkActiveChange) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        onDarkActiveChange(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [onDarkActiveChange]);

  return (
    <section
      ref={sectionRef}
      id="recognition"
      className={`relative flex min-h-screen w-full flex-col justify-center overflow-hidden px-5 py-24 transition-colors duration-200 sm:px-8 lg:px-12 ${
        lightBg ? 'bg-white text-zinc-950' : 'bg-black text-white'
      }`}
    >
      {/* Centered Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
        className="mx-auto mb-16 max-w-4xl text-center"
      >
        <h2
          className={`font-heading text-4xl font-medium tracking-tight transition-colors duration-200 sm:text-5xl lg:text-6xl ${
            lightBg ? 'text-zinc-950' : 'text-white'
          }`}
        >
          We Engineered. Impact Followed.
        </h2>
        <p
          className={`mt-4 text-sm leading-relaxed transition-colors duration-200 sm:text-base lg:text-lg ${
            lightBg ? 'text-zinc-600' : 'text-zinc-400'
          }`}
        >
          Turns out, shipping reliable software and smart AI for great clients earns lasting trust too.
        </p>
      </motion.div>

      {/* Desktop: Large Overlapping Card Deck with Pop-Out Tilt Animation */}
      <div
        onMouseLeave={() => setHoveredIdx(null)}
        className="mx-auto hidden w-full max-w-[92rem] items-center justify-center py-6 lg:flex"
      >
        {RECOGNITION_CARDS.map((card, idx) => {
          const isPopped = hoveredIdx === idx;
          const isGold = card.id === 'fixed-quote';

          return (
            <motion.button
              key={card.id}
              type="button"
              onMouseEnter={() => setHoveredIdx(idx)}
              onClick={() => setHoveredIdx(isPopped ? null : idx)}
              animate={{
                scale: isPopped ? 1.08 : 1,
                rotate: isPopped ? -3.2 : 0,
                y: isPopped ? -14 : 0,
              }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              style={{
                zIndex: isPopped ? 50 : 10 + idx,
              }}
              className={`relative flex h-[470px] w-[380px] shrink-0 flex-col justify-between overflow-hidden rounded-3xl p-8 text-left focus:outline-none xl:h-[510px] xl:w-[420px] xl:p-9 ${
                idx > 0 ? '-ml-[225px] xl:-ml-[235px]' : ''
              } ${
                card.bgClass
              } ${card.textClass} ${
                isPopped
                  ? 'shadow-[0_32px_90px_rgba(0,0,0,0.78)]'
                  : 'shadow-[0_18px_50px_rgba(0,0,0,0.45)]'
              }`}
            >
              <div>
                <h3 className="font-heading text-3xl font-bold leading-tight tracking-tight xl:text-4xl">
                  {card.title}
                </h3>
                <p className={`mt-4 text-base leading-relaxed xl:text-lg ${card.mutedClass}`}>
                  {card.description}
                </p>
              </div>

              <div className="mt-6 flex items-end justify-between gap-3">
                <SculpturalBadge type={card.trophyType} darkInk={isGold} />
                <div className="text-right">
                  <span
                    className={`inline-block rounded-full border px-3.5 py-1 font-mono text-xs font-bold tracking-wider ${
                      isGold
                        ? 'border-zinc-900/30 bg-zinc-950/10 text-zinc-950'
                        : 'border-white/30 bg-black/20 text-white'
                    }`}
                  >
                    {card.badgeLabel}
                  </span>
                  <p
                    className={`mt-2 font-mono text-[11px] font-semibold uppercase tracking-widest ${card.mutedClass}`}
                  >
                    {card.tag}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Mobile / Tablet: Clean Interactive Grid */}
      <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
        {RECOGNITION_CARDS.map((card) => {
          const isGold = card.id === 'fixed-quote';
          return (
            <div
              key={card.id}
              className={`flex min-h-[260px] flex-col justify-between rounded-3xl p-6 ${card.bgClass} ${card.textClass}`}
            >
              <div>
                <span
                  className={`font-mono text-[10px] font-bold uppercase tracking-widest ${card.mutedClass}`}
                >
                  {card.tag}
                </span>
                <h3 className="mt-1 font-heading text-2xl font-bold">{card.title}</h3>
                <p className={`mt-3 text-sm leading-relaxed ${card.mutedClass}`}>
                  {card.description}
                </p>
              </div>
              <div className="mt-5 flex items-end justify-between">
                <SculpturalBadge type={card.trophyType} darkInk={isGold} />
                <span
                  className={`rounded-full border px-3 py-1 font-mono text-[10px] font-bold ${
                    isGold
                      ? 'border-zinc-900/30 bg-zinc-950/10 text-zinc-950'
                      : 'border-white/30 bg-black/20 text-white'
                  }`}
                >
                  {card.badgeLabel}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
