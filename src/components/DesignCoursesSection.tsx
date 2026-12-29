import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, RotateCw, RotateCcw, Sparkles } from 'lucide-react';

interface DesignCourseItem {
  id: string;
  track: string;
  badge: string;
  duration: string;
  title: string;
  cardBg: string;
  backBg: string;
  accentColor: string;
  overview: string[];
  learn: string[];
  roles: string[];
}

const DESIGN_COURSES: DesignCourseItem[] = [
  {
    id: 'graphic-design',
    track: 'TRACK 08',
    badge: 'Online / Offline | 3M / 6M',
    duration: '3M (2+1) • 6M (4+2)',
    title: 'Graphic Design',
    cardBg: 'linear-gradient(135deg, #FF1A00 0%, #FF0000 100%)',
    backBg: 'linear-gradient(135deg, #D91200 0%, #990000 100%)',
    accentColor: '#FF1A00',
    overview: [
      'Master visual communication, brand identity, typography, and layout systems through real-world studio briefs.',
      'Ship a complete brand identity and marketing design portfolio.',
    ],
    learn: [
      'Core design principles, grid & layout systems',
      'Typography, color theory & visual hierarchy',
      'Logo design & brand identity guidelines',
      'Social media, print & digital campaign assets',
    ],
    roles: ['Graphic Designer', 'Brand Identity Designer', 'Visual Designer'],
  },
  {
    id: 'ui-ux-design',
    track: 'TRACK 10',
    badge: 'Online / Offline | 3M / 6M',
    duration: '3M (2+1) • 6M (4+2)',
    title: 'UI/UX Design',
    cardBg: 'linear-gradient(135deg, #B800FF 0%, #8A00E6 100%)',
    backBg: 'linear-gradient(135deg, #8A00E6 0%, #5B0099 100%)',
    accentColor: '#A800FF',
    overview: [
      'Learn research-driven product design—from user flows and wireframes to interactive Figma design systems.',
      'Deliver end-to-end web and mobile app case studies ready for hiring teams.',
    ],
    learn: [
      'User research, personas & journey mapping',
      'Information architecture & wireframing',
      'Figma auto-layout, components & design tokens',
      'Interactive prototyping & usability testing',
    ],
    roles: ['UI/UX Designer', 'Product Designer', 'Interaction Designer'],
  },
  {
    id: 'video-editing',
    track: 'TRACK 07',
    badge: 'Online / Offline | 3M / 6M',
    duration: '3M (2+1) • 6M (4+2)',
    title: 'Video Editing',
    cardBg: 'linear-gradient(135deg, #2948FF 0%, #1633E6 100%)',
    backBg: 'linear-gradient(135deg, #1633E6 0%, #0D1F99 100%)',
    accentColor: '#2948FF',
    overview: [
      'Craft high-retention reels, brand films, and motion graphics using industry-standard editing and color grading workflows.',
      'Produce a commercial-grade showreel built for agencies and creator brands.',
    ],
    learn: [
      'Storytelling, pacing & narrative rhythm',
      'Premiere Pro / DaVinci Resolve editing workflows',
      'Color grading, LUTs & audio mastering',
      'Motion graphics, titles & kinetic typography',
    ],
    roles: ['Video Editor', 'Motion Graphics Artist', 'Reels & Short-Form Editor'],
  },
];

/* 3D Pen Nib + Bezier Curve Illustration for Graphic Design */
const PenNib3D: React.FC = () => (
  <svg
    viewBox="0 0 140 140"
    className="w-28 h-28 md:w-32 md:h-32 drop-shadow-[0_14px_18px_rgba(0,0,0,0.42)] pointer-events-none select-none"
    fill="none"
  >
    <defs>
      <linearGradient id="nibMetal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F5F5F7" />
        <stop offset="45%" stopColor="#9CA3AF" />
        <stop offset="100%" stopColor="#27272A" />
      </linearGradient>
      <linearGradient id="nibDark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3F3F46" />
        <stop offset="100%" stopColor="#09090B" />
      </linearGradient>
    </defs>
    {/* Bezier curve */}
    <path
      d="M 18 96 Q 55 95 78 46"
      stroke="rgba(255,255,255,0.85)"
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
    />
    {/* Bezier handle line */}
    <line x1="56" y1="36" x2="108" y2="54" stroke="rgba(255,255,255,0.7)" strokeWidth="2" />
    {/* Anchor squares */}
    <rect x="13" y="91" width="9" height="9" rx="2" fill="#FFFFFF" />
    <rect x="74" y="41" width="9" height="9" rx="2" fill="#FFFFFF" />
    <circle cx="56" cy="36" r="4" fill="#FFFFFF" />
    <circle cx="108" cy="54" r="4" fill="#FFFFFF" />
    {/* 3D Pen Nib body */}
    <g transform="translate(46, 34) rotate(12)">
      <path
        d="M 38 4 L 62 46 L 52 82 L 24 82 L 14 46 Z"
        fill="url(#nibMetal)"
        stroke="#18181B"
        strokeWidth="1.5"
      />
      <line x1="38" y1="4" x2="38" y2="48" stroke="#18181B" strokeWidth="2.5" />
      <circle cx="38" cy="50" r="6" fill="#18181B" />
      {/* Base collar */}
      <rect x="20" y="80" width="36" height="14" rx="5" fill="url(#nibDark)" />
      <rect x="23" y="82" width="30" height="3" rx="1.5" fill="rgba(255,255,255,0.25)" />
    </g>
  </svg>
);

/* 3D Smartphone UI + Cursor Illustration for UI/UX Design */
const PhoneUI3D: React.FC = () => (
  <svg
    viewBox="0 0 140 140"
    className="w-28 h-28 md:w-32 md:h-32 drop-shadow-[0_14px_18px_rgba(0,0,0,0.38)] pointer-events-none select-none"
    fill="none"
  >
    <defs>
      <linearGradient id="phoneBody" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#D8B4FE" />
      </linearGradient>
    </defs>
    <g transform="translate(28, 12) rotate(14)">
      {/* Phone outer frame */}
      <rect x="8" y="4" width="76" height="118" rx="16" fill="#1E1B4B" />
      <rect x="11" y="6" width="70" height="114" rx="14" fill="url(#phoneBody)" />
      {/* Notch */}
      <rect x="33" y="11" width="26" height="5" rx="2.5" fill="#1E1B4B" />
      {/* Image placeholder card */}
      <rect x="19" y="24" width="54" height="38" rx="8" fill="#C4B5FD" />
      <circle cx="33" cy="36" r="4.5" fill="#7C3AED" />
      <path d="M 24 56 L 38 42 L 48 51 L 56 44 L 68 56 Z" fill="#7C3AED" />
      {/* Skeleton lines */}
      <rect x="19" y="70" width="42" height="6" rx="3" fill="#8B5CF6" />
      <rect x="19" y="81" width="54" height="5" rx="2.5" fill="#C4B5FD" />
      <rect x="19" y="90" width="36" height="5" rx="2.5" fill="#DDD6FE" />
    </g>
    {/* Floating 3D Cursor Tile */}
    <g transform="translate(80, 82) rotate(-8)">
      <rect x="0" y="0" width="36" height="36" rx="10" fill="#FFFFFF" />
      <path d="M 12 10 L 26 17 L 19 20 L 16 27 Z" fill="#18181B" />
    </g>
  </svg>
);

/* 3D Clapperboard + Film Strip Illustration for Video Editing */
const Clapper3D: React.FC = () => (
  <svg
    viewBox="0 0 150 140"
    className="w-28 h-28 md:w-32 md:h-32 drop-shadow-[0_14px_18px_rgba(0,0,0,0.42)] pointer-events-none select-none"
    fill="none"
  >
    {/* Film strip */}
    <path
      d="M 10 116 Q 60 128 134 94"
      stroke="#1E1B4B"
      strokeWidth="22"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M 10 116 Q 60 128 134 94"
      stroke="#6366F1"
      strokeWidth="18"
      strokeDasharray="6 7"
      strokeLinecap="butt"
      fill="none"
    />
    {/* Clapperboard */}
    <g transform="translate(32, 26) rotate(-6)">
      {/* Top clapper arm */}
      <g transform="rotate(-14, 0, 18)">
        <rect x="4" y="4" width="76" height="16" rx="4" fill="#18181B" />
        <path d="M 14 4 L 24 4 L 18 20 L 8 20 Z" fill="#E4E4E7" />
        <path d="M 34 4 L 44 4 L 38 20 L 28 20 Z" fill="#E4E4E7" />
        <path d="M 54 4 L 64 4 L 58 20 L 48 20 Z" fill="#E4E4E7" />
      </g>
      {/* Main board */}
      <rect x="4" y="22" width="76" height="54" rx="10" fill="#18181B" />
      <rect x="8" y="26" width="68" height="46" rx="7" fill="#27272A" />
      {/* Play triangle */}
      <path d="M 36 39 L 54 49 L 36 59 Z" fill="#F4F4F5" />
    </g>
  </svg>
);

interface DesignCoursesSectionProps {
  onEnquire: (courseTitle: string) => void;
}

export const DesignCoursesSection: React.FC<DesignCoursesSectionProps> = ({ onEnquire }) => {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const flipAll = () => {
    const allFlipped = DESIGN_COURSES.every((c) => flippedIds[c.id]);
    const next: Record<string, boolean> = {};
    DESIGN_COURSES.forEach((c) => {
      next[c.id] = !allFlipped;
    });
    setFlippedIds(next);
  };

  const renderIllustration = (id: string) => {
    if (id === 'graphic-design') return <PenNib3D />;
    if (id === 'ui-ux-design') return <PhoneUI3D />;
    return <Clapper3D />;
  };

  return (
    <section
      id="design-courses"
      className="relative w-full overflow-hidden bg-[#F8F8FA] py-16 md:py-24 px-4 sm:px-8 lg:px-14"
    >
      {/* Top-right subtle grid background */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-72 h-72 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E2E2EC 1px, transparent 1px), linear-gradient(to bottom, #E2E2EC 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Bottom-left black curved blob + 3D pencil cup */}
      <div className="pointer-events-none absolute -bottom-12 -left-12 w-64 h-44 bg-[#111111] rounded-tr-[120px] hidden md:block" />
      <div className="pointer-events-none absolute bottom-6 left-10 hidden md:block">
        <svg viewBox="0 0 90 110" className="w-20 h-24 drop-shadow-[0_12px_18px_rgba(0,0,0,0.3)]" fill="none">
          {/* Pencil */}
          <g transform="rotate(-12, 32, 45)">
            <rect x="26" y="14" width="8" height="46" rx="2" fill="#27272A" />
            <polygon points="26,14 34,14 30,4" fill="#D4D4D8" />
          </g>
          {/* Paintbrush */}
          <g transform="rotate(14, 56, 45)">
            <rect x="52" y="20" width="7" height="44" rx="2" fill="#18181B" />
            <path d="M 51 20 C 51 10 56 4 56 4 C 56 4 61 10 60 20 Z" fill="#52525B" />
          </g>
          {/* White Cup */}
          <path d="M 22 46 L 68 46 L 63 94 C 62 99 58 102 52 102 L 38 102 C 32 102 28 99 27 94 Z" fill="#F4F4F5" />
          <ellipse cx="45" cy="46" rx="23" ry="5" fill="#E4E4E7" />
        </svg>
      </div>

      {/* Bottom-left small checkerboard */}
      <div className="pointer-events-none absolute bottom-10 left-[23%] hidden lg:grid grid-cols-3 gap-1 opacity-85 rotate-12">
        <span className="w-2 h-2 bg-[#111111]" />
        <span className="w-2 h-2 bg-transparent" />
        <span className="w-2 h-2 bg-[#111111]" />
        <span className="w-2 h-2 bg-transparent" />
        <span className="w-2 h-2 bg-[#111111]" />
        <span className="w-2 h-2 bg-transparent" />
        <span className="w-2 h-2 bg-[#111111]" />
        <span className="w-2 h-2 bg-transparent" />
        <span className="w-2 h-2 bg-[#111111]" />
      </div>

      {/* Floating 3D "Aa" keycap */}
      <div className="pointer-events-none absolute bottom-12 left-[35%] hidden lg:flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-[0_14px_28px_rgba(0,0,0,0.08)] border border-gray-100 -rotate-12">
        <span className="text-2xl font-bold text-[#3F3F46] tracking-tight">Aa</span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-5 flex flex-col items-start relative">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#EC4899]" />
            <span className="text-xs font-medium text-gray-700">E26 Design School</span>
          </div>

          {/* Decorative 4-point black star */}
          <svg
            viewBox="0 0 24 24"
            className="w-6 h-6 text-[#111111] absolute top-10 right-6 hidden sm:block"
            fill="currentColor"
          >
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>

          {/* Main Heading */}
          <h2 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-[#111111] leading-[1.08] tracking-tight mb-6">
            <span className="block">Explore Our</span>
            <span className="inline-block bg-[#111111] text-white px-4 py-1 rounded-2xl my-1.5 -rotate-1 shadow-sm">
              Creative
            </span>
            <span className="block">Courses</span>
          </h2>

          {/* Subtitle */}
          <p className="text-gray-600 text-base sm:text-[17px] leading-relaxed max-w-md mb-8">
            Learn Graphic Design, UI/UX Design and Video Editing with industry-focused training and hands-on projects.
          </p>

          {/* Hand-drawn curved arrow pointing to cards */}
          <svg
            viewBox="0 0 90 50"
            className="w-20 h-12 text-[#111111] hidden lg:block absolute right-0 top-[62%]"
            fill="none"
          >
            <path
              d="M 4 42 C 18 12, 54 12, 78 24"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M 70 14 L 80 25 L 67 28"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* CTA Button */}
          <button
            type="button"
            onClick={flipAll}
            className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-white border border-gray-800 text-[#111111] font-semibold text-sm hover:bg-[#111111] hover:text-white transition-all duration-300 shadow-sm cursor-pointer"
          >
            <span>View All Courses</span>
            <span className="w-8 h-8 rounded-full bg-[#111111] text-white group-hover:bg-white group-hover:text-[#111111] flex items-center justify-center transition-colors">
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>

        {/* RIGHT COLUMN: Lavender Container with 3 Flip Cards */}
        <div className="lg:col-span-7 relative">
          <div className="relative rounded-[36px] bg-gradient-to-br from-[#F3EEFF] via-[#EFE8FF] to-[#E9DFFF] p-6 sm:p-8 md:p-10 border border-white/80 shadow-[0_24px_60px_rgba(124,58,237,0.08)]">
            {/* Subtle orbital ring & purple star */}
            <div className="pointer-events-none absolute inset-x-8 bottom-12 h-24 rounded-[100%] border border-purple-400/35 -rotate-6" />
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none w-9 h-9 text-[#A855F7] absolute bottom-20 right-10 opacity-85"
              fill="currentColor"
            >
              <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
            </svg>

            {/* 2-top, 1-bottom-centered Grid */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {DESIGN_COURSES.map((course, idx) => {
                const isFlipped = !!flippedIds[course.id];
                const isBottomCentered = idx === 2;

                return (
                  <div
                    key={course.id}
                    className={`[perspective:1200px] h-[230px] sm:h-[240px] ${
                      isBottomCentered ? 'sm:col-span-2 sm:w-[calc(50%-0.625rem)] sm:mx-auto' : ''
                    }`}
                  >
                    <motion.div
                      onClick={() => toggleFlip(course.id)}
                      animate={{ rotateY: isFlipped ? 180 : 0 }}
                      transition={{ duration: 0.55, type: 'spring', stiffness: 220, damping: 24 }}
                      className="relative w-full h-full cursor-pointer [transform-style:preserve-3d]"
                    >
                      {/* FRONT FACE */}
                      <div
                        style={{ background: course.cardBg }}
                        className="absolute inset-0 rounded-[24px] p-6 text-white flex flex-col justify-between overflow-hidden shadow-[0_18px_35px_rgba(0,0,0,0.16)] [backface-visibility:hidden]"
                      >
                        {/* Top row */}
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-white/85">
                              {course.track}
                            </span>
                            <span className="w-8 h-[1.5px] bg-white/60 rounded-full" />
                          </div>
                          <h3 className="text-2xl font-extrabold tracking-tight leading-snug">
                            {course.title}
                          </h3>
                        </div>

                        {/* Bottom-left metadata */}
                        <div className="relative z-10">
                          <p className="text-xs font-semibold text-white/95 tracking-wide mb-1">
                            {course.duration}
                          </p>
                          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-white/85">
                            <span>CLICK TO FLIP</span>
                            <RotateCw className="w-3 h-3" />
                          </div>
                        </div>

                        {/* Bottom-right 3D Illustration */}
                        <div className="absolute -bottom-3 -right-3">
                          {renderIllustration(course.id)}
                        </div>
                      </div>

                      {/* BACK FACE */}
                      <div
                        style={{ background: course.backBg }}
                        className="absolute inset-0 rounded-[24px] p-5 text-white flex flex-col justify-between overflow-hidden shadow-[0_18px_35px_rgba(0,0,0,0.2)] [backface-visibility:hidden] [transform:rotateY(180deg)]"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-white/80">
                              {course.track} • {course.badge}
                            </span>
                            <RotateCcw className="w-3.5 h-3.5 text-white/80" />
                          </div>
                          <h3 className="text-lg font-extrabold mb-2">{course.title}</h3>
                          <ul className="space-y-1 text-xs text-white/90">
                            {course.learn.slice(0, 3).map((item, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                                <span className="line-clamp-1">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/20">
                          <span className="text-[11px] text-white/80 truncate">
                            {course.roles[0]}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onEnquire(course.title);
                            }}
                            className="px-3.5 py-1.5 rounded-full bg-white text-[#111111] text-xs font-bold hover:bg-white/90 transition-colors shrink-0"
                          >
                            Enquire
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
