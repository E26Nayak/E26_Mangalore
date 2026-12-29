import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export interface HeroCourseItem {
  id: string;
  code: string;
  title: string;
  bannerColor: string;
}

interface DesignHeroCourseCardsProps<T extends HeroCourseItem> {
  courses: T[];
  flippedTracks: Record<string, boolean>;
  onToggleFlip: (courseId: string) => void;
  onSelectCourse: (course: T) => void;
}

/**
 * 3D-styled vector pen tool, bezier curve, colour swatches & typography badge
 * integrated into the Graphic Design card.
 */
function GraphicDesignVisual() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
      {/* Subtle geometric grid / aura */}
      <div
        className="absolute -right-8 -top-8 h-36 w-36 rounded-full opacity-25 blur-2xl"
        style={{ background: 'radial-gradient(circle, #FFD600 0%, transparent 70%)' }}
      />

      {/* Floating Colour Swatches */}
      <div className="absolute right-4 top-3 flex items-center gap-1.5 opacity-90">
        <span className="h-2.5 w-2.5 rounded-full bg-white shadow-sm ring-1 ring-white/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300 shadow-sm ring-1 ring-white/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-rose-200 shadow-sm ring-1 ring-white/40" />
      </div>

      {/* Subtle Typography "Aa" watermark */}
      <div className="absolute bottom-10 right-24 select-none font-serif text-3xl font-bold italic tracking-tight text-white/15">
        Aa
      </div>

      {/* 3D Vector Pen Tool + Bezier Curve SVG */}
      <svg
        viewBox="0 0 180 150"
        className="absolute -bottom-3 -right-2 h-36 w-40 drop-shadow-[0_12px_18px_rgba(0,0,0,0.38)] transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="penNibGrad" x1="85" y1="25" x2="145" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="45%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <linearGradient id="penCollarGrad" x1="90" y1="100" x2="135" y2="135" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#090D16" />
          </linearGradient>
        </defs>

        {/* Bezier curve path */}
        <path
          d="M 24 98 C 44 128, 86 116, 108 42"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Bezier handle line */}
        <line
          x1="78"
          y1="26"
          x2="136"
          y2="60"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        {/* Anchor points */}
        <rect x="19" y="93" width="9" height="9" rx="2" fill="#FFFFFF" stroke="#FF1E00" strokeWidth="1.5" />
        <rect x="74" y="22" width="8" height="8" rx="2" fill="#FFFFFF" stroke="#FF1E00" strokeWidth="1.5" />
        <circle cx="136" cy="60" r="4" fill="#FFFFFF" stroke="#FF1E00" strokeWidth="1.5" />

        {/* 3D Pen Nib */}
        <g transform="rotate(14 115 80)">
          <path
            d="M114 26 L138 78 L126 106 L102 106 L90 78 Z"
            fill="url(#penNibGrad)"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="1"
          />
          {/* Nib slit & breather hole */}
          <line x1="114" y1="26" x2="114" y2="68" stroke="#0F172A" strokeWidth="2" />
          <circle cx="114" cy="73" r="4.5" fill="#0F172A" />
          {/* Metallic collar */}
          <rect x="97" y="106" width="34" height="10" rx="3" fill="url(#penCollarGrad)" />
          <rect x="101" y="116" width="26" height="18" rx="4" fill="#0F172A" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Floating 3D-styled mobile app mockup, UI wireframe panels & cursor pointer
 * integrated into the UI/UX Design card.
 */
function UiUxDesignVisual() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
      {/* Soft top-right glow */}
      <div
        className="absolute -right-6 -top-6 h-32 w-32 rounded-full opacity-30 blur-2xl"
        style={{ background: 'radial-gradient(circle, #E879F9 0%, transparent 70%)' }}
      />

      {/* Top-right mini UI wireframe pill */}
      <div className="absolute right-4 top-3.5 flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
        <span className="h-1 w-6 rounded-full bg-white/70" />
      </div>

      {/* Floating 3D Mobile Mockup + Cursor SVG */}
      <svg
        viewBox="0 0 170 155"
        className="absolute -bottom-4 -right-2 h-36 w-40 drop-shadow-[0_14px_20px_rgba(20,0,50,0.4)] transition-transform duration-500 group-hover:scale-105 group-hover:rotate-1"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="phoneBodyGrad" x1="55" y1="15" x2="145" y2="145" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#DDD6FE" />
          </linearGradient>
          <linearGradient id="cardThumbGrad" x1="68" y1="36" x2="128" y2="82" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C4B5FD" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>

        {/* Tilted Mobile Frame */}
        <g transform="rotate(10 105 85)">
          <rect
            x="60"
            y="18"
            width="78"
            height="126"
            rx="14"
            fill="url(#phoneBodyGrad)"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="2"
          />
          {/* Speaker notch */}
          <rect x="88" y="24" width="22" height="3.5" rx="1.75" fill="#C4B5FD" />

          {/* Image placeholder component */}
          <rect x="70" y="36" width="58" height="44" rx="8" fill="url(#cardThumbGrad)" />
          {/* Mountain & sun icon inside placeholder */}
          <circle cx="85" cy="49" r="4.5" fill="#EDE9FE" />
          <path d="M74 74 L90 56 L102 68 L112 58 L124 74 Z" fill="#EDE9FE" opacity="0.9" />

          {/* UI Wireframe text bars */}
          <rect x="70" y="88" width="44" height="5.5" rx="2.75" fill="#7C3AED" opacity="0.85" />
          <rect x="70" y="98" width="56" height="4.5" rx="2.25" fill="#A78BFA" opacity="0.7" />
          <rect x="70" y="107" width="38" height="4.5" rx="2.25" fill="#C4B5FD" opacity="0.7" />
        </g>

        {/* Floating 3D Cursor Badge */}
        <g transform="translate(106, 98)">
          <rect
            x="0"
            y="0"
            width="32"
            height="32"
            rx="9"
            fill="#FFFFFF"
            stroke="#EDE9FE"
            strokeWidth="1.5"
          />
          <path
            d="M11 8 L23 15 L17 17 L14 23 Z"
            fill="#4C1D95"
            stroke="#4C1D95"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}

/**
 * 3D-styled video clapperboard, curving filmstrip, play button & timeline bars
 * integrated into the Video Editing card.
 */
function VideoEditingVisual() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
      {/* Subtle electric cyan glow */}
      <div
        className="absolute -right-6 -top-6 h-32 w-32 rounded-full opacity-25 blur-2xl"
        style={{ background: 'radial-gradient(circle, #38BDF8 0%, transparent 70%)' }}
      />

      {/* Mini timeline tracks at top-right */}
      <div className="absolute right-4 top-3.5 flex flex-col items-end gap-1 opacity-75">
        <div className="flex gap-1">
          <span className="h-1.5 w-6 rounded-full bg-sky-300" />
          <span className="h-1.5 w-3 rounded-full bg-white/70" />
        </div>
        <div className="flex gap-1">
          <span className="h-1.5 w-4 rounded-full bg-white/50" />
          <span className="h-1.5 w-7 rounded-full bg-indigo-200" />
        </div>
      </div>

      {/* 3D Clapperboard + Filmstrip SVG */}
      <svg
        viewBox="0 0 190 145"
        className="absolute -bottom-3 -right-2 h-36 w-44 drop-shadow-[0_14px_20px_rgba(0,15,60,0.45)] transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-1"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="filmStripGrad" x1="25" y1="125" x2="180" y2="75" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="50%" stopColor="#475569" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
        </defs>

        {/* Curving 3D Filmstrip */}
        <path
          d="M 18 138 Q 95 142, 178 88 L 184 114 Q 98 164, 14 156 Z"
          fill="url(#filmStripGrad)"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="1"
        />
        {/* Filmstrip sprocket holes */}
        <rect x="40" y="136" width="7" height="5" rx="1" fill="#E2E8F0" opacity="0.85" transform="rotate(-4 40 136)" />
        <rect x="62" y="135" width="7" height="5" rx="1" fill="#E2E8F0" opacity="0.85" transform="rotate(-8 62 135)" />
        <rect x="85" y="131" width="7" height="5" rx="1" fill="#E2E8F0" opacity="0.85" transform="rotate(-12 85 131)" />
        <rect x="108" y="124" width="7" height="5" rx="1" fill="#E2E8F0" opacity="0.85" transform="rotate(-16 108 124)" />
        <rect x="131" y="114" width="7" height="5" rx="1" fill="#E2E8F0" opacity="0.85" transform="rotate(-20 131 114)" />

        {/* 3D Clapperboard */}
        <g transform="rotate(-10 115 72)">
          {/* Clapperboard main slate */}
          <rect
            x="76"
            y="50"
            width="76"
            height="58"
            rx="10"
            fill="#18181B"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.5"
          />
          {/* Play button */}
          <path d="M107 68 L125 79 L107 90 Z" fill="#FFFFFF" />

          {/* Top clapper arm (open) */}
          <g transform="rotate(-14 76 50)">
            <rect x="76" y="34" width="76" height="13" rx="4" fill="#F8FAFC" />
            <path d="M86 34 L95 47 H85 L76 34 Z" fill="#18181B" />
            <path d="M106 34 L115 47 H105 L96 34 Z" fill="#18181B" />
            <path d="M126 34 L135 47 H125 L116 34 Z" fill="#18181B" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export function DesignHeroCourseCards<T extends HeroCourseItem>({
  courses,
  flippedTracks,
  onToggleFlip,
  onSelectCourse,
}: DesignHeroCourseCardsProps<T>) {
  const getCardStyle = (title: string, fallbackColor: string) => {
    const lower = title.toLowerCase();
    if (lower.includes('graphic')) {
      return {
        gradient: 'linear-gradient(135deg, #FF1010 0%, #E60023 100%)',
        shadow: '0 20px 40px -12px rgba(255, 16, 16, 0.45)',
        visual: <GraphicDesignVisual />,
        backImage:
          'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=600&q=80',
        backTag: 'Brand Identity & Print',
      };
    }
    if (lower.includes('ui')) {
      return {
        gradient: 'linear-gradient(135deg, #C000F5 0%, #9300D8 100%)',
        shadow: '0 20px 40px -12px rgba(192, 0, 245, 0.45)',
        visual: <UiUxDesignVisual />,
        backImage:
          'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=600&q=80',
        backTag: 'Research & Product UI',
      };
    }
    if (lower.includes('video')) {
      return {
        gradient: 'linear-gradient(135deg, #3939F5 0%, #2424D8 100%)',
        shadow: '0 20px 40px -12px rgba(57, 57, 245, 0.45)',
        visual: <VideoEditingVisual />,
        backImage:
          'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80',
        backTag: 'Motion & Post-Production',
      };
    }
    return {
      gradient: fallbackColor,
      shadow: '0 20px 40px -12px rgba(0, 0, 0, 0.25)',
      visual: null,
      backImage:
        'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=600&q=80',
      backTag: 'Creative Studio Track',
    };
  };

  return (
    <div className="relative flex w-full justify-center">
      {/* Subtle decorative grid behind top-right of container */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-6 hidden h-32 w-32 opacity-35 sm:block"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(161, 161, 170, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(161, 161, 170, 0.25) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
        }}
      />

      {/* Main Soft Lavender & Pastel Container */}
      <div className="relative flex w-full items-center overflow-hidden rounded-[2.25rem] border border-violet-200/70 bg-gradient-to-br from-[#F6F3FF] via-[#EFE9FE] to-[#E6DFFF] p-5 shadow-[0_24px_60px_-15px_rgba(124,58,237,0.14)] sm:p-7">
        {/* Decorative orbital ring & sparkles */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 400"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
          fill="none"
        >
          <ellipse
            cx="330"
            cy="275"
            rx="230"
            ry="68"
            transform="rotate(-12 330 275)"
            stroke="#C4B5FD"
            strokeWidth="1.5"
          />
          <path
            d="M535 215 L540 227 L552 232 L540 237 L535 249 L530 237 L518 232 L530 227 Z"
            fill="#A78BFA"
            opacity="0.7"
          />
          <path
            d="M52 268 L55 275 L62 278 L55 281 L52 288 L49 281 L42 278 L49 275 Z"
            fill="#C084FC"
            opacity="0.65"
          />
        </svg>

        {/* Responsive 2-top + 1-bottom-center grid (stacks cleanly on mobile) */}
        <div className="relative z-10 grid w-full grid-cols-1 gap-5 sm:grid-cols-2">
          {courses.map((c, idx) => {
            const isFlipped = !!flippedTracks[c.id];
            const cardStyle = getCardStyle(c.title, c.bannerColor);
            const staticPositions = [
              'sm:col-start-1 sm:row-start-1 w-full',
              'sm:col-start-2 sm:row-start-1 w-full',
              'sm:col-span-2 sm:row-start-2 sm:justify-self-center sm:w-[calc(50%-0.625rem)] w-full',
            ];
            const slotPos = staticPositions[idx] || 'w-full';

            return (
              <motion.div
                key={c.id}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                onClick={() => onToggleFlip(c.id)}
                className={`group relative h-44 cursor-pointer sm:h-48 ${slotPos}`}
                style={{ perspective: '1200px' }}
              >
                <div
                  className="relative h-full w-full transition-transform duration-500"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  {/* Front Face */}
                  <div
                    style={{
                      background: cardStyle.gradient,
                      boxShadow: cardStyle.shadow,
                      backfaceVisibility: 'hidden',
                    }}
                    className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl p-5 text-left text-white ring-1 ring-white/20"
                  >
                    {cardStyle.visual}

                    <div className="relative z-10">
                      <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-white/85">
                        TRACK {c.code}
                      </p>
                      <p className="mt-1.5 font-heading text-xl font-bold leading-snug tracking-tight">
                        {c.title}
                      </p>
                    </div>

                    <div className="relative z-10">
                      <p className="font-mono text-[11px] font-semibold text-white/95">
                        3M (2+1) · 6M (4+2)
                      </p>
                      <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/80">
                        CLICK TO FLIP ↻
                      </p>
                    </div>
                  </div>

                  {/* Back Face */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                    className="absolute inset-0 overflow-hidden rounded-2xl bg-zinc-950 text-white shadow-xl ring-1 ring-white/15"
                  >
                    <img
                      src={cardStyle.backImage}
                      alt={c.title}
                      className="h-full w-full object-cover opacity-85 transition duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/95 via-black/50 to-black/20 p-4">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                        {cardStyle.backTag}
                      </span>
                      <p className="mt-0.5 font-heading text-base font-bold leading-tight">
                        {c.title}
                      </p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectCourse(c);
                        }}
                        className="mt-2.5 inline-flex items-center gap-1.5 self-start rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold text-zinc-950 shadow-sm transition hover:bg-zinc-200"
                      >
                        Explore Course
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
