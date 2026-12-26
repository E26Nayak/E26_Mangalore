import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Cpu,
  Globe,
  GraduationCap,
  Layers,
  Laptop,
  Sparkles,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { AnimatePresence, MotionValue, motion, useInView, useScroll, useTransform } from 'framer-motion';
import {
  ACADEMY_REGISTRATION_INFO,
  AcademyCourse,
  SchoolId,
  TRAINING_SCHOOLS,
  TrainingSchool,
} from '../data/careersData';

interface TrainingSchoolsShowcaseProps {
  school: TrainingSchool;
  onSelectSchool: (id: SchoolId | null) => void;
  onEnquireCourse: (schoolName: string, courseTitle: string) => void;
}

const TOOL_BADGE_STYLES: Record<string, { bg: string; fg: string; ring?: string; label?: string }> = {
  'Adobe Photoshop': { bg: '#001E36', fg: '#31A8FF', ring: '#31A8FF44', label: 'Ps · Photoshop' },
  Illustrator: { bg: '#330000', fg: '#FF9A00', ring: '#FF9A0044', label: 'Ai · Illustrator' },
  InDesign: { bg: '#49021F', fg: '#FF3366', ring: '#FF336644', label: 'Id · InDesign' },
  Canva: { bg: '#00C4CC', fg: '#FFFFFF', label: 'Canva' },
  'Adobe Premiere Pro': { bg: '#00005B', fg: '#9999FF', ring: '#9999FF44', label: 'Pr · Premiere Pro' },
  'DaVinci Resolve': { bg: '#111827', fg: '#38BDF8', ring: '#22C55E55', label: 'DaVinci Resolve' },
  'After Effects': { bg: '#00005B', fg: '#B89EFF', ring: '#B89EFF44', label: 'Ae · After Effects' },
  Figma: { bg: '#18181B', fg: '#F472B6', ring: '#A855F755', label: 'Figma' },
  FigJam: { bg: '#9747FF', fg: '#FFFFFF', label: 'FigJam' },
  'Prototyping and usability testing': { bg: '#09090B', fg: '#34D399', label: 'Prototyping & Usability' },
};

const AnimatedStatValue: React.FC<{ value: string; durationMs?: number }> = ({
  value,
  durationMs = 1400,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView) return;
    const matches = Array.from(value.matchAll(/\d+/g));
    if (matches.length === 0) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);

      let result = '';
      let lastIndex = 0;
      for (const m of matches) {
        const idx = m.index ?? 0;
        const target = parseInt(m[0], 10);
        const current = Math.round(target * eased);
        const formatted =
          m[0].length > 1 && m[0].startsWith('0')
            ? String(current).padStart(m[0].length, '0')
            : String(current);
        result += value.slice(lastIndex, idx) + formatted;
        lastIndex = idx + m[0].length;
      }
      result += value.slice(lastIndex);
      setDisplay(result);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, durationMs]);

  return <span ref={ref}>{display}</span>;
};

const SchoolIllustration: React.FC<{ type: AcademyCourse['illustrationType'] }> = ({ type }) => {
  switch (type) {
    case 'creative-studio':
      return (
        <motion.svg
          viewBox="0 0 380 310"
          className="h-64 w-full max-w-[360px] drop-shadow-[0_22px_35px_rgba(0,0,0,0.28)] sm:h-72"
          fill="none"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Floating dynamic studio backdrop glow */}
          <circle cx="195" cy="155" r="118" fill="rgba(255,255,255,0.12)" />
          <motion.path
            d="M46 134 C66 84, 118 68, 152 84"
            stroke="#FFE066"
            strokeWidth="6"
            strokeLinecap="round"
            animate={{ rotate: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Left creative phone & multi-arm sparks */}
          <rect x="64" y="108" width="54" height="92" rx="12" transform="rotate(-14 64 108)" fill="#6D28D9" stroke="#18181B" strokeWidth="3.5" />
          <rect x="73" y="119" width="36" height="58" rx="6" transform="rotate(-14 73 119)" fill="#DDD6FE" />
          {/* Sticky note & marker */}
          <rect x="172" y="34" width="66" height="62" rx="8" transform="rotate(8 172 34)" fill="#FFE066" stroke="#18181B" strokeWidth="3" />
          <path d="M188 64 C198 54, 210 74, 224 58" stroke="#7C3AED" strokeWidth="3.5" strokeLinecap="round" />
          {/* Stylus pen */}
          <path d="M132 40 L176 58 L168 68 L124 50 Z" fill="#FF1E56" stroke="#18181B" strokeWidth="3" />
          {/* Central character torso & tablet canvas */}
          <rect x="134" y="120" width="128" height="104" rx="22" fill="#FFFFFF" stroke="#18181B" strokeWidth="3.5" />
          <rect x="150" y="138" width="96" height="62" rx="10" fill="#F4F4F5" stroke="#18181B" strokeWidth="2.5" />
          <circle cx="176" cy="166" r="14" fill="#7C3AED" />
          <path d="M196 180 L218 148 L236 180 Z" fill="#00D66C" stroke="#18181B" strokeWidth="2.5" />
          {/* Floating laptop & emerald palette */}
          <rect x="242" y="128" width="84" height="64" rx="10" transform="rotate(14 242 128)" fill="#00D66C" stroke="#18181B" strokeWidth="3.5" />
          <path d="M276 74 L284 94 L304 94 L288 106 L294 126 L276 114 L258 126 L264 106 L248 94 L268 94 Z" fill="#FFE066" stroke="#18181B" strokeWidth="2.5" />
          {/* Playful shoes / kinetic base */}
          <ellipse cx="164" cy="252" rx="34" ry="16" transform="rotate(-12 164 252)" fill="#EC4899" stroke="#18181B" strokeWidth="3" />
          <ellipse cx="236" cy="254" rx="34" ry="16" transform="rotate(12 236 254)" fill="#22D3EE" stroke="#18181B" strokeWidth="3" />
        </motion.svg>
      );
    case 'graphic-ai':
      return (
        <motion.svg
          viewBox="0 0 380 310"
          className="h-64 w-full max-w-[360px] drop-shadow-[0_22px_35px_rgba(0,0,0,0.28)] sm:h-72"
          fill="none"
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Neon green crown starburst behind monitor */}
          <path
            d="M84 128 L66 74 L122 92 L156 36 L194 82 L248 34 L258 92 L316 86 L282 142 Z"
            fill="#00D66C"
            stroke="#18181B"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Floating curved mouse cord */}
          <path d="M88 156 C52 214, 108 260, 152 240" stroke="#FFE066" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="98" cy="126" rx="22" ry="30" transform="rotate(-24 98 126)" fill="#FFE066" stroke="#18181B" strokeWidth="3.5" />
          {/* Designer character headphones & face */}
          <circle cx="256" cy="118" r="30" fill="#FB7185" stroke="#18181B" strokeWidth="3.5" />
          <circle cx="248" cy="116" r="4.5" fill="#18181B" />
          <circle cx="266" cy="116" r="4.5" fill="#18181B" />
          <path d="M250 128 C254 134, 262 134, 266 128" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
          <path d="M224 114 C224 92, 288 92, 288 114" stroke="#18181B" strokeWidth="6" strokeLinecap="round" />
          {/* Golden glowing display with happy UI spark */}
          <rect x="108" y="142" width="154" height="106" rx="16" fill="#FFE066" stroke="#18181B" strokeWidth="3.5" />
          <rect x="122" y="156" width="126" height="78" rx="10" fill="#FEF08A" stroke="#18181B" strokeWidth="2.5" />
          <path d="M162 206 C176 226, 206 220, 218 194" stroke="#00A859" strokeWidth="6" strokeLinecap="round" />
          <line x1="150" y1="224" x2="218" y2="162" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
          {/* Tilted bright red keyboard at base */}
          <polygon points="154,264 294,244 316,274 176,294" fill="#FF3B00" stroke="#18181B" strokeWidth="3.5" strokeLinejoin="round" />
        </motion.svg>
      );
    case 'branding':
      return (
        <motion.svg
          viewBox="0 0 380 310"
          className="h-64 w-full max-w-[360px] drop-shadow-[0_22px_35px_rgba(0,0,0,0.28)] sm:h-72"
          fill="none"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* High-five emerald burst */}
          <motion.path
            d="M190 26 L216 86 L280 76 L232 122 L262 180 L194 148 L136 184 L156 124 L104 82 L168 88 Z"
            fill="#00D66C"
            stroke="#18181B"
            strokeWidth="3.5"
            strokeLinejoin="round"
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '192px 110px' }}
          />
          {/* Dynamic overlapping brand identity stationery & laptops */}
          <rect x="44" y="168" width="112" height="76" rx="14" transform="rotate(-12 44 168)" fill="#FFFFFF" stroke="#18181B" strokeWidth="3.5" />
          <circle cx="88" cy="196" r="14" fill="#FF1E56" />
          <rect x="112" y="182" width="32" height="10" rx="5" fill="#18181B" />
          <rect x="220" y="164" width="114" height="78" rx="14" transform="rotate(11 220 164)" fill="#FFE066" stroke="#18181B" strokeWidth="3.5" />
          <path d="M248 214 L274 188 L298 220 Z" fill="#1F75FF" stroke="#18181B" strokeWidth="2.5" />
          {/* Approved mark medallion */}
          <circle cx="192" cy="126" r="34" fill="#FFFFFF" stroke="#18181B" strokeWidth="3.5" />
          <path d="M177 126 L188 137 L210 113" stroke="#FF1E56" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      );
    case 'uiux':
      return (
        <motion.svg
          viewBox="0 0 380 310"
          className="h-64 w-full max-w-[360px] drop-shadow-[0_22px_35px_rgba(0,0,0,0.28)] sm:h-72"
          fill="none"
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Floating cobalt gear */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '112px 96px' }}
          >
            <circle cx="112" cy="96" r="28" fill="#1F75FF" stroke="#18181B" strokeWidth="3.5" />
            <circle cx="112" cy="96" r="10" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
          </motion.g>
          {/* Tall golden 3D mobile wireframe monolith */}
          <rect x="148" y="34" width="154" height="236" rx="26" fill="#FFE066" stroke="#18181B" strokeWidth="4" />
          <rect x="164" y="54" width="122" height="196" rx="16" fill="#FFFFFF" stroke="#18181B" strokeWidth="3" />
          <rect x="178" y="72" width="94" height="44" rx="10" fill="#FF3B00" stroke="#18181B" strokeWidth="2.5" />
          <rect x="178" y="128" width="94" height="32" rx="8" fill="#E4E4E7" stroke="#18181B" strokeWidth="2" />
          <path d="M190 144 C205 136, 220 152, 256 142" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
          <rect x="178" y="172" width="94" height="32" rx="8" fill="#DBEAFE" stroke="#18181B" strokeWidth="2" />
          <polygon points="222,180 232,190 218,196" fill="#1F75FF" />
          {/* Floating designer cursor chip */}
          <path d="M96 202 L124 214 L112 222 L106 234 Z" fill="#FF1E56" stroke="#18181B" strokeWidth="3" />
          <rect x="52" y="148" width="76" height="48" rx="10" fill="#FFFFFF" stroke="#18181B" strokeWidth="3" />
          <line x1="66" y1="166" x2="112" y2="166" stroke="#9D00FF" strokeWidth="4" strokeLinecap="round" />
          <line x1="66" y1="180" x2="96" y2="180" stroke="#00C86F" strokeWidth="4" strokeLinecap="round" />
        </motion.svg>
      );
    case 'video':
      return (
        <motion.svg
          viewBox="0 0 380 310"
          className="h-64 w-full max-w-[360px] drop-shadow-[0_22px_35px_rgba(0,0,0,0.28)] sm:h-72"
          fill="none"
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 4.3, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Twin rotating cinema film reels */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '122px 92px' }}
          >
            <circle cx="122" cy="92" r="44" fill="#9D00FF" stroke="#18181B" strokeWidth="3.5" />
            <circle cx="122" cy="92" r="14" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
            <circle cx="122" cy="64" r="6" fill="#18181B" />
            <circle cx="122" cy="120" r="6" fill="#18181B" />
          </motion.g>
          <motion.g
            animate={{ rotate: -360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '266px 84px' }}
          >
            <circle cx="266" cy="84" r="44" fill="#9D00FF" stroke="#18181B" strokeWidth="3.5" />
            <circle cx="266" cy="84" r="14" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
            <circle cx="266" cy="56" r="6" fill="#18181B" />
            <circle cx="266" cy="112" r="6" fill="#18181B" />
          </motion.g>
          {/* Film strip ribbon */}
          <path d="M122 136 C160 154, 224 150, 266 128" stroke="#18181B" strokeWidth="10" strokeLinecap="round" />
          {/* Timeline NLE monitor */}
          <rect x="104" y="148" width="176" height="104" rx="16" fill="#FFFFFF" stroke="#18181B" strokeWidth="3.5" />
          <polygon points="178,176 218,198 178,220" fill="#FF3B00" stroke="#18181B" strokeWidth="3" />
          {/* Clapperboard at lower left */}
          <rect x="52" y="218" width="74" height="54" rx="8" fill="#FFE066" stroke="#18181B" strokeWidth="3" />
          <path d="M52 234 H126" stroke="#18181B" strokeWidth="3" />
        </motion.svg>
      );
    default:
      return null;
  }
};

interface DesignCourseStackCardProps {
  course: AcademyCourse;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onExplore: (course: AcademyCourse) => void;
}

const DesignCourseStackCard: React.FC<DesignCourseStackCardProps> = ({
  course,
  index,
  total,
  progress,
  onExplore,
}) => {
  const start = index / total;
  const end = Math.min(1, (index + 1.15) / total);
  const scale = useTransform(progress, [start, end], [1, 0.96]);
  const imgParallax = useTransform(progress, [Math.max(0, start - 0.15), end], [14, -10]);

  return (
    <div
      id={`course-${course.id}`}
      className="sticky mb-8 sm:mb-10"
      style={{
        top: `${88 + Math.min(index, 4) * 16}px`,
        zIndex: 50 + index,
      }}
    >
      <motion.div
        style={{
          scale,
          backgroundColor: course.bannerColor,
        }}
        className="relative flex min-h-[420px] w-full items-center overflow-hidden rounded-3xl border border-white/15 px-6 py-10 text-white shadow-[0_20px_60px_rgba(0,0,0,0.22)] sm:px-12 sm:py-12 lg:min-h-[460px] lg:px-16"
      >
        {/* Subtle gradient depth overlay so bright brand colors look refined */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/35"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1200px] items-center gap-10 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-zinc-950 shadow-sm">
                <span>{course.mode}</span>
                <span
                  className="h-3.5 w-[2px]"
                  style={{ backgroundColor: course.bannerColor }}
                />
                <span>{course.duration}</span>
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-white/90 backdrop-blur-sm">
                Track {course.code}
              </span>
            </div>

            <h3 className="mt-6 font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {course.title}
            </h3>

            <p className="mt-4 max-w-xl text-sm font-medium leading-relaxed text-white/90 sm:text-base">
              {course.description}
            </p>

            {/* Time Period Pill Strip */}
            <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-xl border border-white/20 bg-black/25 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm">
              <span className="uppercase tracking-wider text-white/75">Time Period:</span>
              <span>3 Months (2+1)</span>
              <span className="text-white/40">|</span>
              <span>6 Months (4+2)</span>
            </div>

            {/* Authentic Dock-Style Tool Tiles */}
            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-white/80">
                Tools you will Study
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {course.tools.map((tool) => {
                  const style = TOOL_BADGE_STYLES[tool] ?? {
                    bg: '#18181B',
                    fg: '#FFFFFF',
                  };
                  return (
                    <motion.span
                      key={tool}
                      whileHover={{ y: -2, scale: 1.04 }}
                      style={{
                        backgroundColor: style.bg,
                        color: style.fg,
                        borderColor: style.ring ?? 'rgba(255,255,255,0.2)',
                      }}
                      className="inline-flex h-10 min-w-[44px] items-center justify-center rounded-xl border px-3 text-xs font-bold tracking-tight shadow-sm"
                      title={tool}
                    >
                      {style.label ?? tool}
                    </motion.span>
                  );
                })}
              </div>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => onExplore(course)}
                style={{ backgroundColor: course.accentPillColor }}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/25 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-[1.03] hover:brightness-110"
              >
                Explore Now <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Framed Illustration */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <motion.div
              style={{ y: imgParallax }}
              className="flex w-full max-w-[340px] items-center justify-center rounded-2xl border border-white/15 bg-white/10 p-8 shadow-inner backdrop-blur-md"
            >
              <SchoolIllustration type={course.illustrationType} />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const TrainingSchoolsShowcase: React.FC<TrainingSchoolsShowcaseProps> = ({
  school,
  onSelectSchool,
  onEnquireCourse,
}) => {
const DESIGN_TESTIMONIALS = [
  {
    name: 'Ananya Shetty',
    role: 'Brand & Graphic Design Cohort',
    quote:
      'Learning at E26 Design School shifted me from copying tutorials to building real brand identity systems. The studio critiques made my portfolio stand out.',
  },
  {
    name: 'Karthik Rao',
    role: 'UI/UX Product Design Cohort',
    quote:
      'Working on live product flows in Figma with practicing E26 mentors gave me the confidence to present case studies to real hiring teams.',
  },
  {
    name: 'Fathima Zahra',
    role: 'Video Editing & Motion Cohort',
    quote:
      'From Premiere Pro pacing to DaVinci color grading, every assignment felt like an actual agency brief.',
  },
];

const DESIGN_FAQS = [
  {
    question: 'How does E26 Design School structure its studio-first training?',
    answer:
      'Every cohort is built around live studio briefs, mentor design reviews, and shipping real portfolio projects rather than passive theory.',
  },
  {
    question: 'Will I learn both creative direction and industry-standard tools?',
    answer:
      'Yes—we pair Figma, Photoshop, Illustrator, Premiere Pro, and DaVinci Resolve with strong visual hierarchy, storytelling, and problem-solving.',
  },
  {
    question: 'Can beginners without a design degree join the 3M or 6M tracks?',
    answer:
      'Absolutely. Both our 3-month and 6-month tracks start from core fundamentals and guide you to production-ready portfolio work.',
  },
  {
    question: 'What career paths open up after completing Graphic Design, UI/UX, or Video Editing?',
    answer:
      'Graduates step into roles such as Graphic Designer, UI/UX Designer, Product Designer, Brand Identity Designer, and Video Editor.',
  },
  {
    question: 'How does E26 Media support internships and job placements?',
    answer:
      'We provide portfolio reviews, mock interviews, resume refinement, and direct referrals to E26 Media partner agencies and hiring teams.',
  },
];

  const [selectedCourse, setSelectedCourse] = useState<AcademyCourse | null>(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [showColorWipe, setShowColorWipe] = useState(school.id === 'design');
  const [flippedTracks, setFlippedTracks] = useState<Record<string, boolean>>({});
  const [slotStep, setSlotStep] = useState(0);

  useEffect(() => {
    if (school.theme !== 'editorial-color') return;
    const timer = setInterval(() => {
      setSlotStep((prev) => (prev + 1) % 3);
    }, 2600);
    return () => clearInterval(timer);
  }, [school.theme]);
  const designDeckRef = useRef<HTMLElement>(null);
  const { scrollYProgress: designDeckProgress } = useScroll({
    target: designDeckRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    if (school.id === 'design') {
      setShowColorWipe(true);
      const t = window.setTimeout(() => setShowColorWipe(false), 780);
      return () => window.clearTimeout(t);
    }
    setShowColorWipe(false);
  }, [school.id]);

  const scrollToCourseCard = (id: string) => {
    document.getElementById(`course-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="relative min-h-screen">
      {/* Playful 5-Stripe Vibrant Palette Wipe (from Design School screenshot reference) */}
      <AnimatePresence>
        {showColorWipe && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none fixed inset-0 z-50 grid grid-cols-5"
          >
            {['#FF3B00', '#9D00FF', '#FF1E56', '#00D66C', '#1F75FF'].map((color, idx) => (
              <motion.div
                key={color}
                initial={{ y: 0 }}
                animate={{ y: '-105%' }}
                transition={{
                  duration: 0.52,
                  delay: 0.14 + idx * 0.05,
                  ease: [0.76, 0, 0.24, 1],
                }}
                style={{ backgroundColor: color }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top School Switcher Strip */}


      {/* =================================================================== */}
      {/* THEME 1: DESIGN SCHOOL (Editorial Serif + Vibrant Color Blocks)     */}
      {/* =================================================================== */}
      {school.theme === 'editorial-color' && (
        <div className="bg-white text-zinc-950">
          {/* Editorial Hero */}
          <section className="mx-auto max-w-7xl px-6 pb-20 pt-14 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <div className="w-full">
                <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-1.5 text-xs font-semibold text-zinc-700">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF1E56]" />
                  E26 Design School · Portfolio-First Studio
                </span>

                <h1 className="mt-6 font-heading text-5xl font-bold leading-[1.02] tracking-tight text-zinc-950 sm:text-6xl lg:text-7xl">
                  Design <br />
                  <span className="font-serif italic font-normal text-zinc-900">Your </span>
                  <span className="inline-flex items-center rounded-2xl bg-[#FF3B00] px-3 py-0.5 text-white shadow-md">
                    FUTURE
                  </span>{' '}
                  Career
                </h1>

                <p className="mt-6 text-base leading-relaxed text-zinc-600 sm:text-lg">
                  {school.heroSub}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onEnquireCourse(school.name, school.courses[0].title)}
                    className="inline-flex items-center gap-3 rounded-full border border-[#9D00FF] px-6 py-3.5 text-sm font-semibold text-zinc-900 transition hover:bg-[#9D00FF] hover:text-white"
                  >
                    Join the Next Batch
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#9D00FF] text-white">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToCourseCard(school.courses[0].id)}
                    className="rounded-full bg-zinc-100 px-5 py-3.5 text-sm font-semibold text-zinc-800 hover:bg-zinc-200"
                  >
                    Explore {school.courses.length} Courses ↓
                  </button>
                </div>
              </div>

              {/* Creative Studio Official Track Matrix (50% width, 3D Flip Boxes) */}
              <div className="relative flex w-full justify-center">
                <div className="relative flex aspect-square w-full max-w-[460px] items-center overflow-hidden rounded-[2.25rem] border border-zinc-200 bg-gradient-to-br from-orange-500/10 via-violet-500/15 to-blue-500/15 p-4 sm:p-5">
                  <div className="grid w-full grid-cols-2 grid-rows-2 gap-4">
                    {school.courses.map((c, idx) => {
                      const isFlipped = !!flippedTracks[c.id];
                      const layouts = [
                        [
                          'col-start-1 row-start-1 w-full',
                          'col-start-2 row-start-1 w-full',
                          'col-span-2 row-start-2 justify-self-center w-[calc(50%-0.5rem)]',
                        ],
                        [
                          'col-span-2 row-start-1 justify-self-center w-[calc(50%-0.5rem)]',
                          'col-start-1 row-start-2 w-full',
                          'col-start-2 row-start-2 w-full',
                        ],
                        [
                          'col-start-1 row-span-2 self-center w-full',
                          'col-start-2 row-start-1 w-full',
                          'col-start-2 row-start-2 w-full',
                        ],
                      ];
                      const slotPos = layouts[slotStep][idx];
                      return (
                        <motion.div
                          key={c.id}
                          layout
                          transition={{
                            layout: { type: 'spring', stiffness: 110, damping: 18 },
                          }}
                          whileHover={{ scale: 1.03 }}
                          onClick={() =>
                            setFlippedTracks((prev) => ({ ...prev, [c.id]: !prev[c.id] }))
                          }
                          className={`group relative aspect-square cursor-pointer ${slotPos}`}
                          style={{ perspective: '1000px' }}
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
                                backgroundColor: c.bannerColor,
                                backfaceVisibility: 'hidden',
                              }}
                              className="absolute inset-0 flex flex-col justify-between rounded-2xl p-5 text-left text-white shadow-lg"
                            >
                              <div>
                                <p className="font-mono text-[11px] uppercase opacity-80">
                                  Track {c.code}
                                </p>
                                <p className="mt-2 font-heading text-lg font-bold leading-snug">
                                  {c.title}
                                </p>
                              </div>
                              <div>
                                <p className="font-mono text-[11px] font-semibold text-white/90">
                                  3M (2+1) · 6M (4+2)
                                </p>
                                <p className="mt-2 text-[10px] font-medium uppercase tracking-wider text-white/75">
                                  Click to flip ↻
                                </p>
                              </div>
                            </div>

                            {/* Back Face (Image + View Course) */}
                            <div
                              style={{
                                backfaceVisibility: 'hidden',
                                transform: 'rotateY(180deg)',
                              }}
                              className="absolute inset-0 overflow-hidden rounded-2xl bg-zinc-900 text-white shadow-lg"
                            >
                              <img
                                src={
                                  c.title.toLowerCase().includes('graphic')
                                    ? 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=600&q=80'
                                    : c.title.toLowerCase().includes('ui')
                                    ? 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=600&q=80'
                                    : 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80'
                                }
                                alt={c.title}
                                className="h-full w-full object-cover opacity-90 transition duration-300 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20 p-4 flex flex-col justify-end">
                                <p className="font-heading text-sm font-bold leading-tight">
                                  {c.title}
                                </p>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedCourse(c);
                                  }}
                                  className="mt-2 inline-flex items-center gap-1 self-start rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-zinc-950 transition hover:bg-zinc-200"
                                >
                                  View Course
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
            </div>
          </section>

          {/* White Stats Row with Colored Vertical Dividers + "Creative Career Programs" */}
          <section className="bg-white px-5 pb-12 pt-8 text-zinc-950 sm:px-8">
            <div className="mx-auto max-w-5xl">
              <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4">
                {[
                  { val: '250+', lbl: 'Projects & Launches', divider: '#FF3B00' },
                  { val: '550+', lbl: 'Hours of Studio Learning', divider: '#9D00FF' },
                  { val: '25+', lbl: 'Industry Mentors', divider: '#00C86F' },
                  { val: '100%', lbl: 'Portfolio-First Support', divider: null },
                ].map((stat) => (
                  <div
                    key={stat.lbl}
                    className="relative flex flex-col items-center px-4 text-center"
                  >
                    <p className="font-heading text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
                      {stat.val}
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-zinc-600 sm:text-sm">
                      {stat.lbl}
                    </p>
                    {stat.divider && (
                      <span
                        className="hidden md:block absolute right-0 top-2 h-14 w-[2px] rounded-full"
                        style={{ backgroundColor: stat.divider }}
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-16 text-center">
                <h2 className="inline-block font-heading text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl">
                  Creative{' '}
                  <span className="relative inline-block font-serif italic font-normal">
                    Career
                    <svg
                      viewBox="0 0 180 18"
                      className="absolute -bottom-2 left-0 h-3.5 w-full"
                      fill="none"
                    >
                      <motion.path
                        d="M4 11 C46 4, 118 14, 176 7"
                        stroke="#B88CFF"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeDasharray={200}
                        initial={{ strokeDashoffset: 200 }}
                        whileInView={{ strokeDashoffset: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.85, ease: 'easeOut' }}
                      />
                    </svg>
                  </span>{' '}
                  Programs
                </h2>
              </div>
            </div>
          </section>

          {/* Sticky Stacking Vibrant Course Artboards */}
          <section ref={designDeckRef} className="relative flex flex-col gap-16 bg-white pb-0 pt-4">
            {school.courses.map((course, idx) => (
              <DesignCourseStackCard
                key={course.id}
                course={course}
                index={idx}
                total={school.courses.length}
                progress={designDeckProgress}
                onExplore={setSelectedCourse}
              />
            ))}
          </section>

          {/* Dark "Pick One to Explore" Strip */}
          <section className="relative z-[60] flex min-h-screen items-center justify-center overflow-hidden bg-zinc-950 px-6 py-28 text-white sm:px-8 sm:py-36">
            {/* Subtle ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.18),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(255,59,0,0.12),transparent_55%)]"
            />
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="relative z-10 mx-auto max-w-6xl"
            >
              <div className="text-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/80">
                  Choose Your Specialisation
                </span>
                <h2 className="mt-5 font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                  Pick One to <span className="font-serif italic font-normal text-violet-400">Explore</span>
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-sm text-zinc-400 sm:text-base">
                  Select a creative track below to jump straight to its curriculum, tools, and portfolio outcomes.
                </p>
              </div>

              <div className="mt-12 grid gap-5 md:grid-cols-3">
                {school.courses.map((course) => (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() => scrollToCourseCard(course.id)}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.08]"
                  >
                    {/* Top colored accent bar */}
                    <span
                      className="absolute inset-x-0 top-0 h-1 transition-opacity duration-300 group-hover:opacity-100"
                      style={{ backgroundColor: course.bannerColor }}
                    />
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold text-zinc-400">
                        <span className="font-mono uppercase tracking-wider">Track {course.code}</span>
                        <span>{course.duration}</span>
                      </div>
                      <h3 className="mt-4 font-heading text-2xl font-bold text-white">
                        {course.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
                        {course.description}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-white">
                      <span>Explore Track</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </section>

          {/* E26 Design Studio Vision Section */}
          <section className="relative z-[70] bg-white px-6 py-24 sm:px-10">
            <div className="mx-auto max-w-6xl">
              <h2 className="font-heading text-3xl font-bold leading-tight text-zinc-950 sm:text-5xl">
                Built for <span className="font-serif italic font-normal text-violet-600">Real</span>
                <br />
                Creative <span className="underline decoration-[#FF3B00] decoration-4 underline-offset-8">Shipping</span>
              </h2>

              <div className="mt-14 grid gap-6 md:grid-cols-3">
                {school.whyItems.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="rounded-3xl border border-zinc-200 bg-zinc-50/70 p-7 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-sm"
                      style={{ backgroundColor: item.accent }}
                    >
                      {idx === 0 ? <Layers className="h-5 w-5" /> : idx === 1 ? <Sparkles className="h-5 w-5" /> : <Laptop className="h-5 w-5" />}
                    </span>
                    <h3 className="mt-5 font-heading text-xl font-bold text-zinc-950">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                      {item.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Words from Those Who Learned Here */}
          <section className="relative z-[70] bg-white px-6 py-20 text-zinc-950 sm:px-10">
            <div className="mx-auto max-w-4xl text-center">
              <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-5xl">
                Words from Those
                <br />
                Who <span className="font-serif italic font-normal underline decoration-[#FF3B00] decoration-4 underline-offset-8">Learned Here</span>
              </h2>

              <div className="mt-12 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIdx((prev) =>
                      prev === 0 ? DESIGN_TESTIMONIALS.length - 1 : prev - 1
                    )
                  }
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-violet-300 bg-white text-violet-600 transition hover:bg-violet-50"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>

                <motion.div
                  key={testimonialIdx}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full max-w-2xl rounded-3xl border border-zinc-200 bg-zinc-50 p-8 shadow-sm sm:p-12"
                >
                  <p className="text-base leading-relaxed text-zinc-800 sm:text-lg">
                    &ldquo;{DESIGN_TESTIMONIALS[testimonialIdx].quote}&rdquo;
                  </p>
                  <div className="mt-6 flex flex-col items-center">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white">
                      {DESIGN_TESTIMONIALS[testimonialIdx].name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .slice(0, 2)}
                    </span>
                    <p className="mt-2 font-heading text-sm font-semibold text-zinc-950">
                      — {DESIGN_TESTIMONIALS[testimonialIdx].name}
                    </p>
                    <p className="text-xs text-zinc-500">
                      {DESIGN_TESTIMONIALS[testimonialIdx].role}
                    </p>
                  </div>
                </motion.div>

                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIdx((prev) => (prev + 1) % DESIGN_TESTIMONIALS.length)
                  }
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-violet-300 bg-white text-violet-600 transition hover:bg-violet-50"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </section>

          {/* A Few Things Worth Knowing (FAQ) */}
          <section className="relative z-[70] bg-white px-6 pb-28 pt-12 text-zinc-950 sm:px-10">
            <div className="mx-auto max-w-3xl">
              <div className="text-center">
                <span className="font-serif text-4xl italic text-violet-600">?</span>
                <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                  A Few Things{' '}
                  <span className="font-serif italic font-normal underline decoration-violet-500 decoration-4 underline-offset-8">
                    Worth Knowing
                  </span>
                </h2>
              </div>

              <div className="mt-12 divide-y divide-zinc-200">
                {DESIGN_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={faq.question} className="py-5">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 text-left"
                      >
                        <span className="font-heading text-base font-semibold text-zinc-900 sm:text-lg">
                          {faq.question}
                        </span>
                        <span className="text-xl font-medium text-violet-600">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                      {isOpen && (
                        <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* THEME 2: MARKETING & GROWTH SCHOOL (Crisp White + Electric Indigo)  */}
      {/* =================================================================== */}
      {school.theme === 'crisp-growth' && (
        <div className="bg-white text-zinc-950">
          {/* Split Hero */}
          <section className="bg-arch-grid border-b border-zinc-200 px-6 pb-20 pt-14 sm:px-10">
            <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h1 className="font-heading text-4xl font-bold leading-[1.08] tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
                  Learn the skill.
                  <br />
                  Build the demand.
                  <br />
                  <span className="text-[#4F1DFF]">Join Growth School.</span>
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600">
                  {school.heroSub}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onEnquireCourse(school.name, school.courses[0].title)}
                    className="inline-flex items-center gap-2.5 rounded-full border border-indigo-200 bg-indigo-50 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-[#4F1DFF] hover:text-white"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4F1DFF] text-white">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                    Enquire Now
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-zinc-200 bg-white p-7 shadow-xl">
                  <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4F1DFF]">
                      Studio Benchmark
                    </span>
                    <span className="rounded-full bg-green-100 px-3 py-0.5 text-xs font-bold text-green-700">
                      India &amp; UAE Accounts
                    </span>
                  </div>
                  <div className="mt-6 grid grid-cols-3 gap-4">
                    {school.stats.map((st) => (
                      <div key={st.label}>
                        <p className="font-heading text-2xl font-bold text-zinc-950">{st.value}</p>
                        <p className="mt-1 text-xs text-zinc-500">{st.label}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-6 rounded-2xl bg-indigo-50/80 p-4 text-xs leading-relaxed text-zinc-700">
                    Practical training grounded in E26 Media&apos;s real lead-generation systems across Google Ads, Meta CAPI, SEO &amp; WhatsApp automation.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 4x2 Why Grid (Screenshot 3 exact structure) */}
          <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-700">
                  <span className="h-2 w-2 rounded-full bg-[#4F1DFF]" />
                  Our Approach
                </span>
              </div>
              <div className="lg:col-span-8">
                <h2 className="font-heading text-3xl font-bold leading-tight text-zinc-950 sm:text-4xl">
                  {school.whyTitle}
                </h2>
              </div>
            </div>

            <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {school.whyItems.map((item, idx) => {
                const Icons = [Wallet, Laptop, GraduationCap, Users, Layers, Briefcase, Sparkles, Globe];
                const Icon = Icons[idx % Icons.length];
                return (
                  <div key={item.title} className="space-y-3">
                    <Icon className="h-6 w-6 text-[#4F1DFF]" />
                    <h3 className="font-heading text-lg font-bold text-zinc-950">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-zinc-600">{item.detail}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Featured Banner + Course Rows (Screenshot 2 exact structure) */}
          <section className="mx-auto max-w-6xl px-6 pb-24 sm:px-10">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-700">
                  <span className="h-2 w-2 rounded-full bg-[#4F1DFF]" />
                  Courses
                </span>
                <h2 className="mt-2 font-heading text-3xl font-bold text-zinc-950 sm:text-4xl">
                  We&apos;ve Career-Focused Programs Just for You
                </h2>
              </div>
            </div>

            <div className="space-y-4">
              {school.courses.map((course) =>
                course.featured ? (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() => setSelectedCourse(course)}
                    className="group flex w-full flex-col justify-between gap-6 rounded-3xl bg-[#4F1DFF] p-8 text-left text-white shadow-xl transition hover:bg-[#4315e6] md:flex-row md:items-center"
                  >
                    <div className="max-w-md space-y-3">
                      <p className="font-mono text-xs uppercase tracking-wider text-indigo-200">
                        {course.mode} &nbsp;|&nbsp; {course.duration}
                      </p>
                      <h3 className="font-heading text-2xl font-bold sm:text-3xl">{course.title}</h3>
                    </div>
                    <p className="max-w-sm text-sm leading-relaxed text-indigo-100">
                      {course.description}
                    </p>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 transition group-hover:translate-x-1 group-hover:bg-white group-hover:text-[#4F1DFF]">
                      <ArrowRight className="h-5 w-5" />
                    </span>
                  </button>
                ) : (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() => setSelectedCourse(course)}
                    className="group flex w-full flex-col justify-between gap-4 border-b border-zinc-200 py-7 text-left transition hover:bg-zinc-50/70 md:flex-row md:items-center md:px-4"
                  >
                    <div className="max-w-md space-y-2">
                      <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#4F1DFF]">
                        {course.mode} | {course.duration}
                      </span>
                      <h3 className="font-heading text-xl font-bold text-zinc-950 sm:text-2xl">
                        {course.title}
                      </h3>
                    </div>
                    <p className="max-w-md text-sm text-zinc-600">{course.description}</p>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#4F1DFF] transition group-hover:bg-indigo-50">
                      <ArrowUpRight className="h-6 w-6" />
                    </span>
                  </button>
                )
              )}
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* THEME 3: TECH & AI SCHOOL (Dark Aura)                              */}
      {/* =================================================================== */}
      {school.theme === 'cosmic-tech' && (
        <div className="relative overflow-hidden bg-[#06070E] text-white">
          {/* Top atmospheric glow + floating ambient aurora orbs */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.75, 0.95, 0.75], scale: [1, 1.04, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[440px]"
            style={{
              background:
                'radial-gradient(ellipse 65% 80% at 15% 0%, rgba(234,88,12,0.45), transparent 65%), radial-gradient(ellipse 60% 85% at 85% 0%, rgba(124,58,237,0.55), transparent 65%)',
            }}
          />
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -24, 0], x: [0, 18, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -left-24 top-48 h-72 w-72 rounded-full bg-orange-500/15 blur-[110px]"
          />
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, 28, 0], x: [0, -20, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -right-24 top-[42%] h-80 w-80 rounded-full bg-violet-600/20 blur-[120px]"
          />

          <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-16 sm:px-10">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="lg:col-span-7"
              >
                <motion.p
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="font-mono text-xs uppercase tracking-widest text-zinc-300"
                >
                  {school.tagline}
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.18 }}
                  className="mt-4 font-heading text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl"
                >
                  {school.heroTitle}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.28 }}
                  className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300"
                >
                  {school.heroSub}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.36 }}
                  className="mt-8 flex flex-wrap items-center gap-4"
                >
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04, boxShadow: '0 0 28px rgba(168,85,247,0.45)' }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onEnquireCourse(school.name, school.courses[0].title)}
                    style={{ backgroundColor: school.accentHex }}
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
                  >
                    I&apos;m Ready <ArrowRight className="h-4 w-4" />
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03, backgroundColor: 'rgba(255,255,255,0.12)' }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => scrollToCourseCard(school.courses[0].id)}
                    className="rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition"
                  >
                    Inspect Curriculum ↓
                  </motion.button>
                </motion.div>
              </motion.div>

              {/* Futuristic Core Graphic (Floating Card) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
                className="lg:col-span-5"
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative rounded-3xl border border-white/15 bg-black/50 p-7 shadow-[0_24px_60px_rgba(124,58,237,0.18)] backdrop-blur-xl"
                >
                  <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-zinc-400">
                    <motion.span
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                      className="inline-flex"
                    >
                      <Cpu className="h-4 w-4 text-violet-400" />
                    </motion.span>
                    E26 Studio Lab Tracks
                  </div>
                  <div className="mt-5 space-y-3">
                    {school.courses.map((c, idx) => (
                      <motion.button
                        key={c.id}
                        type="button"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.3 + idx * 0.06 }}
                        whileHover={{ x: 6, borderColor: 'rgba(167,139,250,0.55)', backgroundColor: 'rgba(255,255,255,0.09)' }}
                        whileTap={{ scale: 0.985 }}
                        onClick={() => scrollToCourseCard(c.id)}
                        className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-left transition"
                      >
                        <div>
                          <p className="text-sm font-semibold text-white">{c.title}</p>
                          <p className="text-xs text-zinc-400">
                            {c.mode} · {c.duration}
                          </p>
                        </div>
                        <span className="font-mono text-xs text-zinc-400">0{idx + 1} ↗</span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Glassmorphic Stats Bar */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="mt-14 grid gap-6 rounded-2xl border border-violet-500/30 bg-white/[0.03] px-8 py-6 backdrop-blur-md sm:grid-cols-3"
            >
              {school.stats.map((st, idx) => (
                <motion.div
                  key={st.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  whileHover={{ y: -3 }}
                  className="flex items-center gap-4"
                >
                  <span
                    className="font-heading text-4xl font-bold sm:text-5xl"
                    style={{ color: '#d8b4fe' }}
                  >
                    <AnimatedStatValue value={st.value} />
                  </span>
                  <span className="text-sm leading-snug text-zinc-300">{st.label}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Ecosystem Split Section */}
            <div className="mt-20 grid items-center gap-10 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-5"
              >
                <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
                  {school.whyTitle}
                </h2>
                <div className="mt-6 flex flex-wrap gap-2">
                  {Array.from(new Set(school.courses.flatMap((c) => c.tools))).map((tool, idx) => (
                    <motion.span
                      key={tool}
                      initial={{ opacity: 0, scale: 0.88 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: Math.min(idx * 0.025, 0.45) }}
                      whileHover={{
                        y: -3,
                        scale: 1.06,
                        borderColor: 'rgba(167,139,250,0.6)',
                        backgroundColor: 'rgba(139,92,246,0.16)',
                      }}
                      className="cursor-default rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-zinc-200 transition"
                    >
                      {tool}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
              <div className="space-y-4 lg:col-span-7">
                {school.whyItems.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    whileHover={{ x: 6, borderColor: 'rgba(167,139,250,0.4)', backgroundColor: 'rgba(255,255,255,0.06)' }}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition"
                  >
                    <h3 className="font-heading text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-zinc-400">{item.detail}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Courses Grid */}
            <div className="mt-20 space-y-6">
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5 }}
                className="font-heading text-3xl font-bold text-white"
              >
                Available Specialisations
              </motion.h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {school.courses.map((course, idx) => (
                  <motion.div
                    key={course.id}
                    id={`course-${course.id}`}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: (idx % 3) * 0.1, ease: 'easeOut' }}
                    whileHover={{
                      y: -8,
                      scale: 1.015,
                      borderColor: 'rgba(167,139,250,0.5)',
                      boxShadow: '0 22px 45px -15px rgba(124,58,237,0.28)',
                    }}
                    className="group flex flex-col justify-between rounded-3xl border border-white/15 bg-zinc-950/90 p-7 transition"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="inline-flex rounded-full px-3 py-1 text-xs font-semibold text-white"
                          style={{ backgroundColor: `${course.accentPillColor}33`, color: '#e9d5ff' }}
                        >
                          {course.mode}
                        </span>
                        <span className="font-mono text-xs font-bold text-zinc-400 transition group-hover:text-violet-300">
                          {course.code}
                        </span>
                      </div>

                      <h3 className="mt-4 font-heading text-2xl font-bold text-white">
                        {course.title}
                      </h3>
                      <p className="mt-1.5 font-mono text-[11px] text-zinc-400">
                        {course.duration}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                        {course.description}
                      </p>

                      <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-green-300">
                        Time Period: 3 MONTHS (2+1) · 6 MONTHS (4+2)
                      </div>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {course.tools.map((t) => (
                          <span
                            key={t}
                            className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-mono text-zinc-300 transition group-hover:border-white/20"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSelectedCourse(course)}
                      className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold text-zinc-950 transition hover:bg-green-400"
                    >
                      View Syllabus &amp; Time Period <ArrowUpRight className="h-4 w-4" />
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Course Syllabus Inspector Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setSelectedCourse(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-zinc-800 bg-zinc-950 p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-green-400">
                    {selectedCourse.code} · {selectedCourse.mode} · {selectedCourse.duration}
                  </span>
                  <h3 className="mt-3 font-heading text-2xl font-bold sm:text-3xl">
                    {selectedCourse.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  className="rounded-full bg-white/10 p-2 text-zinc-300 hover:bg-white/20 hover:text-white"
                  aria-label="Close course syllabus"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                {selectedCourse.description}
              </p>

              {/* Time Period Box */}
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    3 MONTHS (2+1)
                  </p>
                  <p className="mt-1 font-heading text-lg font-bold text-green-400">
                    2 Months Training + 1 Month Internship
                  </p>
                </div>
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    6 MONTHS (4+2)
                  </p>
                  <p className="mt-1 font-heading text-lg font-bold text-[#6B8FFF]">
                    4 Months Training + 2 Months Internship
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                  Curriculum Structure
                </p>
                <div className="mt-3 space-y-3">
                  {selectedCourse.syllabus.map((blk) => (
                    <div
                      key={blk.module}
                      className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4"
                    >
                      <p className="flex items-center gap-2 font-heading text-sm font-bold text-white">
                        <BookOpen className="h-4 w-4 text-green-400" />
                        {blk.module}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">{blk.topics}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                  Tools Covered
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedCourse.tools.map((tool) => (
                    <span
                      key={tool}
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-black px-3 py-1 text-xs font-semibold text-zinc-200"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-green-400" />
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-5 text-[11px] leading-relaxed text-zinc-500">
                {ACADEMY_REGISTRATION_INFO.disclaimer}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 pt-5">
                <div className="flex items-center gap-2 text-xs text-zinc-400">
                  <Award className="h-4 w-4 text-amber-400" />
                  <span>{ACADEMY_REGISTRATION_INFO.phoneDisplay} · {ACADEMY_REGISTRATION_INFO.email}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={ACADEMY_REGISTRATION_INFO.formUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-5 py-3 text-xs font-bold text-white hover:border-green-400 hover:text-green-400"
                  >
                    Register Form <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      const cTitle = selectedCourse.title;
                      setSelectedCourse(null);
                      onEnquireCourse(school.name, cTitle);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#4C75FF] to-[#1A4FFF] px-6 py-3 text-sm font-semibold text-white shadow-lg hover:brightness-110"
                  >
                    Enquire Now <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
