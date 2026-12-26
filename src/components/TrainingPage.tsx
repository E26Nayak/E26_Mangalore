import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  CornerUpLeft,
  Cpu,
  ExternalLink,
  Globe,
  GraduationCap,
  Layers,
  Laptop,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
  Play,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ACADEMY_BLOGS,
  ACADEMY_FAQS,
  ACADEMY_REGISTRATION_INFO,
  ACADEMY_STATS,
  AcademyBlog,
  CAMPUS_GALLERY_ITEMS,
  OFFICIAL_PROGRAMME_PATHS,
  OFFICIAL_TRAINING_CATALOG,
  SchoolId,
  SUCCESS_STORIES,
  TRAINING_SCHOOLS,
  WHY_ACADEMY_PILLARS,
} from '../data/careersData';
import { TrainingNavbar, TrainingSectionKey } from './TrainingNavbar';
import { DesignNavbar } from './DesignNavbar';
import { DesignCoursesSection } from './DesignCoursesSection';
import { BlogsPage } from './BlogsPage';
import { TrainingSchoolsShowcase } from './TrainingSchoolsShowcase';
import { TechSchoolPage } from './TechSchoolPage';
import { MarketingSchoolPage } from './MarketingSchoolPage';

gsap.registerPlugin(ScrollTrigger);

interface TrainingPageProps {
  initialSchool?: SchoolId | null;
  onSelectSchoolRoute?: (school: SchoolId | null) => void;
  onBackToCareers: () => void;
  onNavigateHiring: () => void;
}

export const TrainingPage: React.FC<TrainingPageProps> = ({
  initialSchool = null,
  onSelectSchoolRoute,
  onBackToCareers,
  onNavigateHiring,
}) => {
  const [activeSchool, setActiveSchool] = useState<SchoolId | null>(initialSchool);
  const [showDesignCourses, setShowDesignCourses] = useState(false);
  const [activeSection, setActiveSection] = useState<TrainingSectionKey>('home');
  const [feeDurationView, setFeeDurationView] = useState<'all' | '3m' | '6m'>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedBlog, setSelectedBlog] = useState<AcademyBlog | null>(null);
  const [studioModalOpen, setStudioModalOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    phone: '',
    email: '',
    school: 'E26 Tech & AI School',
    course: 'Full Stack Development',
    duration: '6 Months (4M Training + 2M Internship)',
    mode: 'Offline (Mangalore)',
  });
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);

  const hubRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleXProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    setActiveSchool(initialSchool ?? null);
  }, [initialSchool]);

  const handleSelectSchool = (schoolId: SchoolId | null) => {
    setActiveSchool(schoolId);
    onSelectSchoolRoute?.(schoolId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (schoolId) {
      setActiveSection('schools');
    }
  };

  const handleNavSection = (section: TrainingSectionKey) => {
    setActiveSection(section);
    if (activeSchool) {
      setActiveSchool(null);
      onSelectSchoolRoute?.(null);
    }
    window.setTimeout(() => {
      if (section === 'home' || section === 'blogs') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      document
        .getElementById(`training-${section}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const openEnquiryWithContext = (schoolName?: string, courseTitle?: string) => {
    setEnquirySubmitted(false);
    setEnquiryForm((prev) => ({
      ...prev,
      school: schoolName ?? prev.school,
      course: courseTitle ?? prev.course,
    }));
    setEnquiryOpen(true);
  };

  // Interactive pointer spotlight tracker (--mx, --my)
  const handleCardSpotlight = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  // Interactive GPU 3D tilt + spotlight
  const handleTiltMove = (e: React.MouseEvent<HTMLElement>, maxDeg = 6) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    gsap.to(el, {
      rotationY: (px - 0.5) * (maxDeg * 2),
      rotationX: (0.5 - py) * (maxDeg * 2),
      y: -6,
      transformPerspective: 900,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handleTiltLeave = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    gsap.to(el, {
      rotationX: 0,
      rotationY: 0,
      y: 0,
      duration: 0.65,
      ease: 'elastic.out(1, 0.55)',
      overwrite: 'auto',
    });
  };

  useLayoutEffect(() => {
    if (activeSchool) return;
    const el = hubRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // Hero staggered entrance
      gsap.from('.e26-tr-hero', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Ambient aurora drift
      gsap.to('.e26-tr-orb-a', {
        x: 34,
        y: -26,
        scale: 1.08,
        duration: 6.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('.e26-tr-orb-b', {
        x: -28,
        y: 24,
        scale: 0.94,
        duration: 7.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Kinetic Scroll Effect on Stats Counter Bar (10 · 2 · 3 · 100%)
      gsap.from('.e26-tr-stat-bar', {
        y: 30,
        scale: 0.96,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.e26-tr-stat-bar', start: 'top 90%', once: true },
      });

      gsap.from('.e26-tr-stat-card', {
        y: 26,
        scale: 0.92,
        rotationX: 12,
        opacity: 0,
        duration: 0.68,
        stagger: 0.1,
        transformPerspective: 900,
        ease: 'back.out(1.6)',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.e26-tr-stat-bar', start: 'top 88%', once: true },
      });

      gsap.fromTo(
        '.e26-tr-stat-beam',
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.e26-tr-stat-bar',
            start: 'top 88%',
            toggleActions: 'play none none reset',
          },
        }
      );

      gsap.utils.toArray<HTMLElement>('.e26-tr-count').forEach((numEl, idx) => {
        const target = Number(numEl.dataset.target ?? 0);
        const suffix = numEl.dataset.suffix ?? '';
        const runCountEffect = () => {
          const counter = { val: 0 };
          gsap.fromTo(
            numEl,
            { scale: 0.78, y: 12, filter: 'blur(5px)', opacity: 0.4 },
            {
              scale: 1,
              y: 0,
              filter: 'blur(0px)',
              opacity: 1,
              duration: 0.65,
              delay: idx * 0.08,
              ease: 'back.out(1.7)',
              clearProps: 'transform,filter',
            }
          );
          gsap.to(counter, {
            val: target,
            duration: 1.35,
            delay: idx * 0.08,
            ease: 'power3.out',
            onUpdate: () => {
              numEl.textContent = `${Math.round(counter.val)}${suffix}`;
            },
          });
        };

        ScrollTrigger.create({
          trigger: '.e26-tr-stat-bar',
          start: 'top 88%',
          end: 'bottom 15%',
          onEnter: runCountEffect,
          onEnterBack: runCountEffect,
        });
      });

      // Kinetic section headers
      gsap.utils.toArray<HTMLElement>('.e26-tr-head').forEach((head) => {
        gsap.from(head, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: head, start: 'top 86%', once: true },
        });
      });

      // 1) About Studio 360 Preview Entrance
      gsap.from('.e26-tr-studio-card', {
        x: 36,
        opacity: 0,
        scale: 0.95,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#training-about', start: 'top 76%', once: true },
      });

      // 2) WHY E26 (8 Cards): Alternating diagonal wave + floating icon pulse
      const whyCards = gsap.utils.toArray<HTMLElement>('.e26-tr-why-card');
      whyCards.forEach((card, i) => {
        gsap.set(card, {
          opacity: 0,
          y: 34,
          x: i % 2 === 0 ? -18 : 18,
          rotation: i % 2 === 0 ? -2.2 : 2.2,
        });
      });
      ScrollTrigger.batch(whyCards, {
        start: 'top 86%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            x: 0,
            rotation: 0,
            duration: 0.65,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }),
      });
      gsap.to('.e26-tr-why-icon', {
        y: -3,
        duration: 2.2,
        stagger: { each: 0.18, repeat: -1, yoyo: true },
        ease: 'sine.inOut',
      });

      // 3) SCHOOLS (3 Cards): 3D Perspective Unfold + Top Accent Beam Draw
      const schoolCards = gsap.utils.toArray<HTMLElement>('.e26-tr-school-card');
      gsap.set(schoolCards, {
        opacity: 0,
        y: 44,
        rotationX: 14,
        scale: 0.93,
        transformPerspective: 950,
      });
      ScrollTrigger.batch(schoolCards, {
        start: 'top 84%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            rotationX: 0,
            scale: 1,
            duration: 0.78,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
          gsap.fromTo(
            '.e26-tr-school-beam',
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out' }
          );
        },
      });

      // 4) SUCCESS STORIES (4 Cards): Fanned Editorial Deck Snap-in
      const storyCards = gsap.utils.toArray<HTMLElement>('.e26-tr-story-card');
      const fanAngles = [-4.5, -1.6, 1.6, 4.5];
      storyCards.forEach((card, i) => {
        gsap.set(card, {
          opacity: 0,
          y: 48,
          scale: 0.92,
          rotation: fanAngles[i % fanAngles.length],
        });
      });
      ScrollTrigger.batch(storyCards, {
        start: 'top 84%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 0.78,
            stagger: 0.1,
            ease: 'back.out(1.25)',
            clearProps: 'transform,opacity',
          }),
      });

      // 5) BLOGS (3 Cards): Editorial Right-Glide Reveal
      const blogCards = gsap.utils.toArray<HTMLElement>('.e26-tr-blog-card');
      gsap.set(blogCards, { opacity: 0, x: 34, y: 20, scale: 0.96 });
      ScrollTrigger.batch(blogCards, {
        start: 'top 85%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.72,
            stagger: 0.11,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }),
      });
    }, el);

    return () => ctx.revert();
  }, [activeSchool]);

  const currentSchoolObj = TRAINING_SCHOOLS.find((s) => s.id === activeSchool) ?? null;
  const isLightNavbar =
    currentSchoolObj?.theme === 'editorial-color' || currentSchoolObj?.theme === 'crisp-growth';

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
            School: enquiryForm.school,
            Course: enquiryForm.course,
            'Full Name': enquiryForm.name,
            Email: enquiryForm.email,
            'Phone / WhatsApp': enquiryForm.phone,
            Duration: enquiryForm.duration,
            Mode: enquiryForm.mode,
            _subject: `New E26 Academy Enquiry: ${enquiryForm.course} (${enquiryForm.school})`,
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

  const buildWhatsAppUrl = () => {
    const msg = `Hi E26 Academy Team, I'd like to enquire about ${enquiryForm.course} (${enquiryForm.school}) · Path: ${enquiryForm.duration} · Mode: ${enquiryForm.mode}. Name: ${enquiryForm.name || 'Prospect'}, Phone: ${enquiryForm.phone || 'N/A'}.`;
    return `https://wa.me/${ACADEMY_REGISTRATION_INFO.phoneRaw}?text=${encodeURIComponent(msg)}`;
  };

  if (activeSchool === 'tech') {
    return (
      <TechSchoolPage
        onBackToSchools={() => handleSelectSchool(null)}
        onBackToCareers={onBackToCareers}
      />
    );
  }

  if (activeSchool === 'marketing') {
    return (
      <MarketingSchoolPage
        onBackToSchools={() => handleSelectSchool(null)}
        onBackToCareers={onBackToCareers}
      />
    );
  }

  return (
    <div
      className={`min-h-screen ${
        isLightNavbar ? 'bg-white text-zinc-950' : 'bg-[#000210] text-white'
      }`}
    >
      {/* Top Cosmic Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX: scaleXProgress }}
        className="fixed left-0 right-0 top-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-[#4C75FF] via-violet-500 to-emerald-400"
      />

      {/* Dedicated Training Page Navigation Menu */}
      {activeSchool === 'design' ? (
        <DesignNavbar
          onBackToSchools={() => {
            setShowDesignCourses(false);
            handleSelectSchool(null);
          }}
          onContactClick={() => openEnquiryWithContext()}
          onHomeClick={() => {
            setShowDesignCourses(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onCoursesClick={() => {
            setShowDesignCourses(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : (
        <TrainingNavbar
          activeSection={activeSection}
          activeSchool={activeSchool}
          lightTheme={isLightNavbar}
          onSelectSection={handleNavSection}
          onSelectSchool={handleSelectSchool}
          onEnquireNow={() => openEnquiryWithContext()}
          onBackToCareers={onBackToCareers}
        />
      )}

      {activeSection === 'blogs' && !currentSchoolObj ? (
        <BlogsPage />
      ) : currentSchoolObj ? (
        activeSchool === 'design' && showDesignCourses ? (
          <DesignCoursesSection onEnquire={(title) => openEnquiryWithContext(title)} />
        ) : (
          <TrainingSchoolsShowcase
            school={currentSchoolObj}
            onSelectSchool={handleSelectSchool}
            onEnquireCourse={openEnquiryWithContext}
          />
        )
      ) : (
        <div ref={hubRef} className="relative overflow-x-clip">
          {/* Cosmic Gradient Top Glow + Ambient Animated Aurora Orbs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[620px]"
            style={{
              background:
                'radial-gradient(ellipse 68% 60% at 50% 8%, rgba(76, 117, 255, 0.28), rgba(109, 40, 217, 0.14) 45%, transparent 75%)',
            }}
          />
          <div
            aria-hidden="true"
            className="e26-tr-orb-a pointer-events-none absolute -left-24 top-[28%] h-80 w-80 rounded-full bg-indigo-600/15 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="e26-tr-orb-b pointer-events-none absolute -right-24 top-[62%] h-96 w-96 rounded-full bg-violet-600/15 blur-[120px]"
          />

          {/* 1. HERO SECTION */}
          <section className="relative z-10 pt-10 pb-14 sm:pt-14">
            <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
              <div className="e26-tr-hero inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 backdrop-blur-md">
                <span className="text-xs font-medium text-[#C3C9DC] sm:text-sm">
                  {ACADEMY_REGISTRATION_INFO.tagline}
                </span>
                <span className="flex h-6 w-8 items-center justify-center rounded-full bg-gradient-to-r from-[#4C75FF] to-violet-500 text-white">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
              </div>

              <h1 className="e26-tr-hero mt-7 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl">
                Build Your Future in Technology.
              </h1>

              <p className="e26-tr-hero mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#A7ADBE] sm:text-lg">
                10 practical specialisations across{' '}
                <strong className="font-semibold text-white">
                  3 Months (2+1) &amp; 6 Months (4+2)
                </strong>{' '}
                Training + Internship tracks — guided sessions, hands-on assignments &amp; live studio projects in{' '}
                <strong className="font-semibold text-white">Offline / Online / Hybrid</strong> modes.
              </p>

              {/* Hero CTAs */}
              <div className="e26-tr-hero mt-8 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => openEnquiryWithContext()}
                  className="group relative flex h-[52px] w-[176px] items-center justify-center overflow-hidden rounded-full bg-gradient-to-b from-[#4C75FF] to-[#1A4FFF] py-3.5 text-sm font-semibold text-white shadow-[0_12px_36px_rgba(26,79,255,0.4)] transition hover:scale-105"
                >
                  <span className="transition-transform duration-300 group-hover:-translate-y-8">
                    Get a Call Back
                  </span>
                  <span className="absolute translate-y-8 transition-transform duration-300 group-hover:translate-y-0">
                    Get a Call Back →
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('training-fees');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="flex h-[52px] items-center justify-center rounded-full border border-[#232D6B] bg-[#000319] px-7 py-3.5 text-sm font-semibold text-white transition hover:border-[#4C75FF] hover:bg-[#0D1333]"
                >
                  View Time Periods &amp; 10 Tracks
                </button>
              </div>

              {/* Studio Vision Stamp + Blinking Live Cohort Indicator */}
              <div className="e26-tr-hero mt-7 flex flex-col items-center gap-3">
                <p className="font-mono text-xs uppercase tracking-widest text-[#8B95B5]">
                  {ACADEMY_REGISTRATION_INFO.address} · +91 7337753124
                </p>
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#A7ADBE]">
                  <span className="relative flex h-3 w-3 items-center justify-center">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0DDE33] opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0DDE33]" />
                  </span>
                  <span>10 Specialisations · Guided Projects · Offline / Online / Hybrid</span>
                </div>
              </div>
            </div>

            {/* Horizontal Continuous Studio Marquee Strip (Screenshot 5 reference) */}
            <div className="mt-12 w-full overflow-hidden py-2">
              <div className="animate-marquee flex gap-4 px-4">
                {[...CAMPUS_GALLERY_ITEMS, ...CAMPUS_GALLERY_ITEMS].map((item, idx) => (
                  <div key={`${item.title}-${idx}`} className="flex shrink-0 flex-col gap-2">
                    <div className="relative h-[230px] w-[320px] overflow-hidden rounded-xl border border-white/10 bg-[#131839] sm:h-[270px] sm:w-[380px]">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#000210]/80 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-200 backdrop-blur-sm">
                        {item.caption}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-[#6D7792]">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 2. METRICS COUNTER BAR */}
          <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
            {/* Stats Box (Horizontal with vertical purple dividers) */}
            <div className="e26-tr-stat-bar relative grid grid-cols-2 items-center gap-y-8 py-6 md:grid-cols-4 md:gap-y-0">
              {ACADEMY_STATS.map((st, idx) => (
                <div
                  key={st.label}
                  className="e26-tr-stat-card group relative flex flex-col items-center justify-center px-4 text-center transition-transform duration-300 hover:-translate-y-1"
                >
                  {/* Vertical purple divider on desktop */}
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 top-1/2 hidden h-12 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-[#5E4AE3]/70 to-transparent md:block"
                    />
                  )}

                  <p
                    className="e26-tr-count font-heading text-4xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-[#9DB6FF] sm:text-5xl"
                    data-target={st.value}
                    data-suffix={st.suffix}
                  >
                    {st.value}
                    {st.suffix}
                  </p>
                  <p className="mt-2 text-xs font-medium text-[#99A4C4] transition-colors duration-300 group-hover:text-white sm:text-sm">
                    {st.label}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. ABOUT SECTION (#training-about) */}
          <section id="training-about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="e26-tr-head lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#232D6B] bg-[#0A1033] px-3.5 py-1 text-xs font-semibold text-[#8EA8FF]">
                  About E26 Academy
                </span>
                <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl">
                  We Started Writing Clean Code in 2023.
                  <br />
                  <span className="text-[#4C75FF]">Now We&apos;re Building Future Builders.</span>
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-[#A7ADBE] sm:text-base">
                  What began as E26 Media training engineers inside our Mangaluru studio to avoid
                  bloated templates has evolved into a structured academy spanning{' '}
                  <strong className="text-white">
                    Tech &amp; AI, Creative Design, and Digital Growth
                  </strong>
                  .
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#A7ADBE] sm:text-base">
                  Because E26 Media engineers real custom software, mobile apps, ERP/POS platforms,
                  and WhatsApp AI bots across 6+ countries, every Academy learner trains on genuine
                  production standards—code quality, 180ms speed budgets, and measurable client ROI.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openEnquiryWithContext()}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:scale-105 hover:bg-green-400"
                  >
                    Talk to Academic Advisor <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Studio Walkthrough Card ("E26 360" style with rotating orbital ring) */}
              <div className="e26-tr-studio-card lg:col-span-6">
                <div
                  onMouseMove={(e) => handleTiltMove(e, 4)}
                  onMouseLeave={handleTiltLeave}
                  className="group relative overflow-hidden rounded-3xl border border-[#232D6B] bg-[#060B26] p-4 shadow-2xl"
                >
                  <div className="relative h-72 overflow-hidden rounded-2xl sm:h-80">
                    <img
                      src="/images/academy/studio-tour.jpg"
                      alt="Inside E26 Studio"
                      className="h-full w-full object-cover brightness-75 transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#000210] via-[#000210]/30 to-transparent" />

                    {/* Orbital Dashed Ring around Play Button */}
                    <button
                      type="button"
                      onClick={() => setStudioModalOpen(true)}
                      aria-label="Open E26 Academy studio preview"
                      className="group/play absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                    >
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-0 rounded-full border border-dashed border-white/45"
                      />
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-zinc-950 shadow-2xl transition duration-300 group-hover/play:scale-110 group-hover/play:bg-green-400">
                        <Play className="ml-0.5 h-6 w-6 fill-current" />
                      </span>
                    </button>

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-widest text-green-400">
                          E26 360 Studio Tour
                        </p>
                        <p className="font-heading text-lg font-bold text-white">
                          Let&apos;s Talk About Learning Inside E26
                        </p>
                      </div>
                      <span className="rounded-full border border-white/20 bg-black/50 px-3 py-1 text-xs font-medium text-zinc-200 backdrop-blur-sm">
                        Mangaluru · Bangalore
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. WHY E26 ACADEMY (8-Pillar 4x2 Grid with Diagonal Wave + Pointer Spotlight) */}
          <section id="training-why" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <div className="e26-tr-head text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#232D6B] bg-[#0A1033] px-3.5 py-1 text-xs font-semibold text-[#8EA8FF]">
                Why E26 Academy
              </span>
              <h2 className="mt-4 font-heading text-3xl font-bold text-white sm:text-5xl">
                The &apos;Why&apos; Behind E26 Training
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-[#A7ADBE] sm:text-base">
                You learn real craft, build verifiable experience, and unlock clear internship &amp;
                job opportunities—all inside one working software house.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_ACADEMY_PILLARS.map((item, idx) => {
                const Icons = [
                  Code2,
                  Laptop,
                  GraduationCap,
                  Briefcase,
                  Globe,
                  Wallet,
                  Sparkles,
                  Layers,
                ];
                const Icon = Icons[idx % Icons.length];
                return (
                  <div
                    key={item.title}
                    onMouseMove={handleCardSpotlight}
                    className="e26-tr-why-card group relative overflow-hidden rounded-2xl border border-[#1E275D] bg-[#050A24] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#4C75FF]/70 hover:bg-[#081038]"
                  >
                    {/* Cursor-tracking radial spotlight */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background:
                          'radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(76, 117, 255, 0.2), transparent 72%)',
                      }}
                    />

                    {/* Subtle corner reticle brackets on hover */}
                    <span className="pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 border-r border-t border-[#4C75FF]/0 transition-all duration-300 group-hover:border-[#4C75FF]/80" />
                    <span className="pointer-events-none absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-[#4C75FF]/0 transition-all duration-300 group-hover:border-[#4C75FF]/80" />

                    <div className="relative z-10 flex items-center justify-between">
                      <div className="e26-tr-why-icon flex h-11 w-11 items-center justify-center rounded-xl bg-[#131C4E] text-[#6B8FFF] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#4C75FF] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-[#5E688A] transition group-hover:text-[#8EA8FF]">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="relative z-10 mt-4 font-heading text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="relative z-10 mt-2 text-xs leading-relaxed text-[#9AA3C2] sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 5. SCHOOLS SECTION (#training-schools — 3D Unfold + GPU Tilt + Diagonal Sheen) */}
          <section id="training-schools" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8">
            <div className="e26-tr-head flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#232D6B] bg-[#0A1033] px-3.5 py-1 text-xs font-semibold text-[#8EA8FF]">
                  Schools
                </span>
                <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-5xl">
                  Pick What Feels Right
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#A7ADBE]">
                Three specialized E26 studio schools across Engineering, Design &amp; Digital Growth—select
                a school to explore live toolkits, projects, and syllabi.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {TRAINING_SCHOOLS.map((school, idx) => {
                const SchoolIcon =
                  school.id === 'tech'
                    ? Cpu
                    : school.id === 'design'
                    ? Palette
                    : TrendingUp;

                return (
                  <button
                    key={school.id}
                    type="button"
                    onClick={() => handleSelectSchool(school.id)}
                    onMouseMove={(e) => handleTiltMove(e, 5)}
                    onMouseLeave={handleTiltLeave}
                    className="e26-tr-school-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#232D6B] bg-[#060B26] p-7 text-left shadow-xl transition-colors duration-300 hover:border-white/35"
                  >
                    {/* Animated Top Accent Beam */}
                    <div
                      className="e26-tr-school-beam absolute inset-x-0 top-0 h-1.5"
                      style={{ backgroundColor: school.accentHex }}
                    />

                    {/* Cursor-tracking School Glow */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background: `radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), ${school.accentHex}30, transparent 70%)`,
                      }}
                    />

                    {/* Diagonal Glass Sheen Sweep */}
                    <div className="pointer-events-none absolute -inset-x-full inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-700 group-hover:left-full group-hover:opacity-100" />

                    {/* Top-right ambient orb */}
                    <div
                      className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-20 blur-2xl transition duration-500 group-hover:scale-125 group-hover:opacity-45"
                      style={{ backgroundColor: school.accentHex }}
                    />

                    <div className="relative z-10">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110"
                            style={{ backgroundColor: school.accentHex }}
                          >
                            <SchoolIcon className="h-6 w-6" />
                          </div>
                          <span className="font-mono text-xs font-semibold text-[#8B95B5]">
                            0{idx + 1} · {school.courses.length} Programs
                          </span>
                        </div>

                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition-all duration-300 group-hover:rotate-12 group-hover:bg-white group-hover:text-zinc-950">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>

                      <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-[#8B95B5]">
                        {school.tagline}
                      </p>
                      <h3 className="mt-2 font-heading text-2xl font-bold text-white sm:text-[1.65rem]">
                        {school.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#A7ADBE]">{school.heroSub}</p>
                    </div>

                    <div className="relative z-10 mt-7 border-t border-white/10 pt-5">
                      <p className="mb-2.5 font-mono text-[10px] uppercase tracking-widest text-[#7F88A8]">
                        Featured Tracks
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {school.courses.slice(0, 3).map((c) => (
                          <span
                            key={c.id}
                            className="rounded-lg border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] text-zinc-200 transition group-hover:border-white/25"
                          >
                            {c.title}
                          </span>
                        ))}
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-white transition group-hover:text-[#6B8FFF]">
                        Explore {school.shortName}{' '}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 5B. PROGRAMME PATHS & TIME PERIOD MATRIX (#training-fees — Official E26 Training + Internship PDF) */}
          <section
            id="training-fees"
            className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8"
          >
            <div className="e26-tr-head flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#232D6B] bg-[#0A1033] px-3.5 py-1 text-xs font-semibold text-[#8EA8FF]">
                  Programme Paths &amp; Time Period
                </span>
                <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-5xl">
                  10 Specialisations. Structured Time Periods.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A7ADBE]">
                  Guided sessions, hands-on assignments, practical projects, mentorship &amp; portfolio development — delivered in{' '}
                  <span className="font-semibold text-white">{ACADEMY_REGISTRATION_INFO.modes}</span>.
                </p>
              </div>

              {/* Interactive Path Duration Toggle */}
              <div className="inline-flex rounded-2xl border border-[#232D6B] bg-[#050A24] p-1.5">
                {[
                  { id: 'all' as const, label: 'All Tracks' },
                  { id: '3m' as const, label: '3 Months (2+1)' },
                  { id: '6m' as const, label: '6 Months (4+2)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFeeDurationView(opt.id)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      feeDurationView === opt.id
                        ? 'bg-[#4C75FF] text-white shadow-md shadow-[#4C75FF]/30'
                        : 'text-[#8B95B5] hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2 Official Programme Path Cards */}
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {OFFICIAL_PROGRAMME_PATHS.map((path) => (
                <div
                  key={path.id}
                  className="group relative overflow-hidden rounded-3xl border border-[#232D6B] bg-gradient-to-br from-[#080E32] to-[#040820] p-6 sm:p-7"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-1"
                    style={{ backgroundColor: path.accent }}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-white">
                      <Clock className="h-3.5 w-3.5" style={{ color: path.accent }} />
                      {path.title}
                    </span>
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-bold text-white"
                      style={{ backgroundColor: `${path.accent}24`, border: `1px solid ${path.accent}55` }}
                    >
                      {path.breakdown}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#A7ADBE]">
                    {path.description}
                  </p>
                  <p className="mt-3 rounded-xl border border-white/10 bg-black/30 px-3.5 py-2 text-xs text-[#C3C9DC]">
                    {path.note}
                  </p>
                </div>
              ))}
            </div>

            {/* Complete 10 Specialisations Comparison Table */}
            <div className="mt-8 overflow-hidden rounded-3xl border border-[#1E275D] bg-[#050A24]/95 shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#1A2358] bg-[#091038] text-[11px] font-semibold uppercase tracking-wider text-[#8EA8FF]">
                      <th className="px-5 py-4"># &amp; Specialisation</th>
                      <th className="px-5 py-4">Tools Covered</th>
                      <th className="px-5 py-4 text-center">Time Period</th>
                      <th className="px-5 py-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#141D4C] text-sm">
                    {OFFICIAL_TRAINING_CATALOG.map((item) => (
                      <tr
                        key={item.id}
                        className="transition-colors hover:bg-[#0B123C]/80"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <span
                              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold text-white"
                              style={{ backgroundColor: `${item.accentColor}2A`, border: `1px solid ${item.accentColor}66` }}
                            >
                              {item.code}
                            </span>
                            <div>
                              <p className="font-semibold text-white">{item.title}</p>
                              <p className="text-[11px] text-[#8B95B5]">{item.schoolLabel}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <p className="max-w-xs text-xs leading-relaxed text-[#A7ADBE]">
                            {item.tools.join(' · ')}
                          </p>
                        </td>
                        <td className="px-5 py-4">
                          <div className="mx-auto flex max-w-[230px] items-center justify-center gap-6">
                            {(feeDurationView === 'all' || feeDurationView === '3m') && (
                              <div className="text-center">
                                <p className="font-mono text-xs font-bold tracking-wide text-emerald-400">
                                  3 MONTHS
                                </p>
                                <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#C3C9DC]">
                                  (2+1)
                                </p>
                              </div>
                            )}
                            {(feeDurationView === 'all' || feeDurationView === '6m') && (
                              <div className="text-center">
                                <p className="font-mono text-xs font-bold tracking-wide text-[#8EA8FF]">
                                  6 MONTHS
                                </p>
                                <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#C3C9DC]">
                                  (4+2)
                                </p>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              setEnquirySubmitted(false);
                              setEnquiryForm((prev) => ({
                                ...prev,
                                school:
                                  TRAINING_SCHOOLS.find((s) => s.id === item.schoolId)?.name ??
                                  prev.school,
                                course: item.title,
                                duration:
                                  feeDurationView === '3m'
                                    ? '3 Months (2M Training + 1M Internship)'
                                    : '6 Months (4M Training + 2M Internship)',
                              }));
                              setEnquiryOpen(true);
                            }}
                            className="inline-flex items-center gap-1 rounded-full border border-[#2C3A8C] bg-[#10194E] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:border-[#4C75FF] hover:bg-[#4C75FF]"
                          >
                            Enquire
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Official Registration & Admissions Bar + Disclaimer */}
              <div className="border-t border-[#1A2358] bg-[#040822] p-5 sm:p-6">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#C3C9DC]">
                    <a
                      href={`tel:${ACADEMY_REGISTRATION_INFO.phoneRaw}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#6B8FFF]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#4C75FF]" />
                      {ACADEMY_REGISTRATION_INFO.phoneDisplay}
                    </a>
                    <a
                      href={`mailto:${ACADEMY_REGISTRATION_INFO.email}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#6B8FFF]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#4C75FF]" />
                      {ACADEMY_REGISTRATION_INFO.email}
                    </a>
                    <span className="inline-flex items-center gap-1.5 text-[#9AA3C2]">
                      <MapPin className="h-3.5 w-3.5 text-[#4C75FF]" />
                      {ACADEMY_REGISTRATION_INFO.address}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={ACADEMY_REGISTRATION_INFO.formUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#4C75FF] to-[#1A4FFF] px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-[#4C75FF]/25 transition hover:brightness-110"
                    >
                      Official Registration Form
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={`https://wa.me/${ACADEMY_REGISTRATION_INFO.phoneRaw}?text=${encodeURIComponent(
                        'Hi E26 Academy Team, please share fee confirmation & batch timings for Training + Internship.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-bold text-zinc-950 transition hover:brightness-110"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp Admissions
                    </a>
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-2 rounded-2xl border border-amber-500/20 bg-amber-950/20 px-4 py-3 text-[11px] leading-relaxed text-amber-200/85">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <span>{ACADEMY_REGISTRATION_INFO.disclaimer}</span>
                </div>
              </div>
            </div>
          </section>

          {/* 6. SUCCESS STORY SECTION (#training-success-story — Fanned Deck Snap-in + Tilt) */}
          <section
            id="training-success-story"
            className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8"
          >
            <div className="e26-tr-head flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#232D6B] bg-[#0A1033] px-3.5 py-1 text-xs font-semibold text-green-400">
                  Success Story
                </span>
                <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-5xl">
                  They Started Right Where You Are
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#A7ADBE]">
                Learners who stepped into E26 sprints, built measurable projects, and launched
                careers in engineering, AI, UI/UX &amp; performance growth.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {SUCCESS_STORIES.map((story) => (
                <div
                  key={story.id}
                  onMouseMove={(e) => handleTiltMove(e, 5)}
                  onMouseLeave={handleTiltLeave}
                  className="e26-tr-story-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#1E275D] bg-[#050A24] shadow-lg transition-colors duration-300 hover:border-green-500/50"
                >
                  {/* Spotlight Glow */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        'radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(34, 197, 94, 0.16), transparent 72%)',
                    }}
                  />

                  <div className="relative z-10">
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={story.image}
                        alt={story.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050A24] via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-green-500/95 px-2.5 py-0.5 text-[11px] font-bold text-zinc-950 shadow">
                        <span className="h-1.5 w-1.5 rounded-full bg-zinc-950 animate-pulse" />
                        {story.outcomeBadge}
                      </span>
                    </div>
                    <div className="p-5">
                      <p className="font-mono text-[11px] text-[#6B8FFF]">{story.track}</p>
                      <h3 className="mt-1 font-heading text-lg font-bold text-white transition group-hover:text-green-400">
                        {story.name}
                      </h3>
                      <p className="text-xs text-[#8B95B5]">{story.role}</p>
                      <p className="mt-3 text-xs leading-relaxed text-[#B6BED6]">
                        &ldquo;{story.quote}&rdquo;
                      </p>
                    </div>
                  </div>
                  <div className="relative z-10 border-t border-[#1A214E] px-5 py-3 text-[11px] text-zinc-400">
                    Built: <span className="font-semibold text-zinc-200">{story.projectBuilt}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 7. BLOGS SECTION (#training-blogs — Glide Reveal + Tilt + Sheen) */}
          <section id="training-blogs" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8">
            <div className="e26-tr-head flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#232D6B] bg-[#0A1033] px-3.5 py-1 text-xs font-semibold text-[#8EA8FF]">
                  Blogs · The Learning Space
                </span>
                <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-5xl">
                  Studio Notes &amp; Career Insights
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#A7ADBE]">
                Engineering playbooks, design handoff guides, and growth strategies written directly by
                the E26 Media team.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {ACADEMY_BLOGS.map((blog) => (
                <button
                  key={blog.id}
                  type="button"
                  onClick={() => setSelectedBlog(blog)}
                  onMouseMove={(e) => handleTiltMove(e, 4.5)}
                  onMouseLeave={handleTiltLeave}
                  className="e26-tr-blog-card group relative flex flex-col overflow-hidden rounded-3xl border border-[#1E275D] bg-[#050A24] text-left shadow-lg transition-colors duration-300 hover:border-[#4C75FF]/70"
                >
                  {/* Cursor Spotlight */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        'radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(76, 117, 255, 0.2), transparent 72%)',
                    }}
                  />

                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050A24]/70 via-transparent to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/70 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                      {blog.category}
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="font-mono text-[11px] text-[#8B95B5]">
                        {blog.date} · {blog.readTime}
                      </p>
                      <h3 className="mt-2 font-heading text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#6B8FFF]">
                        {blog.title}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#A7ADBE] sm:text-sm">
                        {blog.excerpt}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-green-400">
                      Read Article{' '}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* 8. FAQ SECTION + CTA CALLOUT */}
          <section className="mx-auto max-w-4xl px-5 pb-24 pt-10 sm:px-8">
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#232D6B] bg-[#0A1033] px-3.5 py-1 text-xs font-semibold text-[#8EA8FF]">
                FAQ
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
                The More You Know, the Easier the Choice Becomes
              </h2>
            </div>

            <div className="mt-10 space-y-3">
              {ACADEMY_FAQS.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-2xl border border-[#1E275D] bg-[#050A24]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                    >
                      <span className="font-heading text-base font-semibold text-white">{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#6B8FFF] transition-transform ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="border-t border-[#141A42] px-6 py-4 text-sm leading-relaxed text-[#A7ADBE]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom Callout Banner */}
            <div className="mt-16 rounded-3xl border border-[#2A398D] bg-gradient-to-br from-[#0B123D] via-[#070B24] to-[#1A0D3F] p-8 text-center shadow-2xl sm:p-12">
              <p className="font-heading text-2xl font-bold text-white sm:text-4xl">
                Everyone starts somewhere.
                <br />
                <span className="text-[#6B8FFF]">The smart ones start building here.</span>
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => openEnquiryWithContext()}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#4C75FF] to-[#1A4FFF] px-7 py-3.5 text-sm font-semibold text-white shadow-lg hover:scale-105"
                >
                  Enquire Now <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onBackToCareers}
                  className="rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  ← Explore Internships &amp; Hiring
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Floating Bottom-Right Hiring + WhatsApp Bar (Screenshot 5 reference) */}
      <div
        className={`fixed right-5 z-[100] flex flex-col items-end gap-2.5 ${
          activeSchool ? 'bottom-20' : 'bottom-5'
        }`}
      >
        <a
          href={`https://wa.me/${ACADEMY_REGISTRATION_INFO.phoneRaw}?text=${encodeURIComponent(
            'Hi E26 Academy, I would like details about upcoming Training + Internship cohorts.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp E26 Academy"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#25D366]/65 text-white shadow-lg shadow-green-600/20 backdrop-blur-md transition hover:scale-110 hover:bg-[#25D366]/85"
        >
          <MessageCircle className="h-5 w-5" />
        </a>

        {activeSchool !== 'design' && (
          <button
            type="button"
            onClick={onNavigateHiring}
            className="hidden sm:flex items-center gap-3 rounded-2xl border border-[#2B3782] bg-[#080D2B]/95 px-4 py-2.5 text-left text-xs text-white shadow-2xl backdrop-blur-md transition hover:border-[#4C75FF]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1A4FFF]/25 text-[#6B8FFF]">
              <Users className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[11px] text-[#A7ADBE]">Are You Hiring?</p>
              <p className="font-semibold text-white">Hire E26 Talent →</p>
            </div>
          </button>
        )}
      </div>

      {/* Blog Reader Modal */}
      <AnimatePresence>
        {selectedBlog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setSelectedBlog(null)}
          >
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#232D6B] bg-[#040822] text-white shadow-2xl"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={selectedBlog.image}
                  alt={selectedBlog.title}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedBlog(null)}
                  className="absolute right-4 top-4 rounded-full bg-black/70 p-2 text-white hover:bg-black"
                  aria-label="Close article"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3 text-xs font-mono text-[#6B8FFF]">
                  <span>{selectedBlog.category}</span>
                  <span>·</span>
                  <span>{selectedBlog.date}</span>
                  <span>·</span>
                  <span>{selectedBlog.readTime}</span>
                </div>
                <h3 className="mt-3 font-heading text-2xl font-bold sm:text-3xl">
                  {selectedBlog.title}
                </h3>
                <p className="mt-2 text-xs text-[#8B95B5]">By {selectedBlog.author}</p>
                <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#C8CEE2] sm:text-base">
                  {selectedBlog.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Studio 360 Preview Modal */}
      <AnimatePresence>
        {studioModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setStudioModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl border border-[#232D6B] bg-[#040822] p-7 text-white shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-green-400">
                  Inside E26 Media Academy
                </span>
                <button
                  type="button"
                  onClick={() => setStudioModalOpen(false)}
                  className="rounded-full bg-white/10 p-1.5 text-zinc-300 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <h3 className="mt-3 font-heading text-2xl font-bold">
                Mangaluru &amp; Bangalore Studio Learning Hubs
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A7ADBE]">
                Learners work alongside E26 engineers, designers, and growth strategists building live
                React/Next.js software, mobile apps, cybersecurity audits, and AI automations.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-2xl border border-[#1E275D] bg-[#091036] p-4">
                  <p className="font-bold text-white">Mangaluru Head Office</p>
                  <p className="mt-1 text-[#8B95B5]">
                    5th Floor, Shalimar Complex, Kanakanady
                  </p>
                </div>
                <div className="rounded-2xl border border-[#1E275D] bg-[#091036] p-4">
                  <p className="font-bold text-white">Bangalore Hub</p>
                  <p className="mt-1 text-[#8B95B5]">27th Main Rd, HSR Layout Sector 1</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setStudioModalOpen(false);
                  openEnquiryWithContext();
                }}
                className="mt-6 w-full rounded-full bg-gradient-to-b from-[#4C75FF] to-[#1A4FFF] py-3.5 text-sm font-semibold text-white"
              >
                Book a Studio Visit / Demo Session
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ENQUIRE NOW MODAL */}
      <AnimatePresence>
        {enquiryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setEnquiryOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-[#232D6B] bg-[#040822] p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#6B8FFF]">
                    E26 Academy Admissions
                  </p>
                  <h3 className="mt-1 font-heading text-2xl font-bold">
                    Enquire Now · Next Cohort
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setEnquiryOpen(false)}
                  className="rounded-full bg-white/10 p-2 text-zinc-300 hover:bg-white/20 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {enquirySubmitted ? (
                <div className="mt-6 space-y-4 rounded-2xl border border-green-500/30 bg-green-950/30 p-5 text-sm">
                  <div className="flex items-center gap-2 font-semibold text-green-400">
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Enquiry Prepared! Our Admissions Desk Will Connect Shortly.</span>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-300">
                    For instant syllabus confirmation, class timings &amp; payment terms in Mangalore (Shalimar Complex, Kankanady), Online, or Hybrid, message us on WhatsApp ({ACADEMY_REGISTRATION_INFO.phoneDisplay}) or email{' '}
                    <span className="font-semibold text-white">{ACADEMY_REGISTRATION_INFO.email}</span>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="mt-5 space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs text-[#8B95B5]">Full Name</label>
                      <input
                        required
                        type="text"
                        value={enquiryForm.name}
                        onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-[#1E275D] bg-[#080E30] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#4C75FF] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-[#8B95B5]">Phone / WhatsApp</label>
                      <input
                        required
                        type="tel"
                        value={enquiryForm.phone}
                        onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                        placeholder="+91 73..."
                        className="w-full rounded-xl border border-[#1E275D] bg-[#080E30] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#4C75FF] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs text-[#8B95B5]">Email</label>
                    <input
                      required
                      type="email"
                      value={enquiryForm.email}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                      placeholder="you@email.com"
                      className="w-full rounded-xl border border-[#1E275D] bg-[#080E30] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#4C75FF] focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs text-[#8B95B5]">Specialisation (01–10)</label>
                      <select
                        value={enquiryForm.course}
                        onChange={(e) => {
                          const prog = OFFICIAL_TRAINING_CATALOG.find(
                            (p) => p.title === e.target.value
                          );
                          const schoolObj = TRAINING_SCHOOLS.find(
                            (s) => s.id === prog?.schoolId
                          );
                          setEnquiryForm({
                            ...enquiryForm,
                            course: e.target.value,
                            school: schoolObj?.name ?? enquiryForm.school,
                            duration:
                              prog && prog.fee3Months === null
                                ? '6 Months (3M Training + 3M Internship)'
                                : enquiryForm.duration === '6 Months (3M Training + 3M Internship)'
                                ? '6 Months (4M Training + 2M Internship)'
                                : enquiryForm.duration,
                          });
                        }}
                        className="w-full rounded-xl border border-[#1E275D] bg-[#080E30] px-3.5 py-2.5 text-sm text-white focus:border-[#4C75FF] focus:outline-none"
                      >
                        {OFFICIAL_TRAINING_CATALOG.map((prog) => (
                          <option key={prog.id} value={prog.title}>
                            {prog.code}. {prog.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-[#8B95B5]">Learning Mode</label>
                      <select
                        value={enquiryForm.mode}
                        onChange={(e) => setEnquiryForm({ ...enquiryForm, mode: e.target.value })}
                        className="w-full rounded-xl border border-[#1E275D] bg-[#080E30] px-3.5 py-2.5 text-sm text-white focus:border-[#4C75FF] focus:outline-none"
                      >
                        <option value="Offline (Mangalore)">Offline (Mangalore)</option>
                        <option value="Online (Live Mentor-Led)">Online (Live Mentor-Led)</option>
                        <option value="Hybrid (Offline + Online)">Hybrid (Offline + Online)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs text-[#8B95B5]">Duration Path</label>
                    <select
                      value={enquiryForm.duration}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, duration: e.target.value })}
                      className="w-full rounded-xl border border-[#1E275D] bg-[#080E30] px-3.5 py-2.5 text-sm text-white focus:border-[#4C75FF] focus:outline-none"
                    >
                      <option value="3 Months (2M Training + 1M Internship)">
                        3 Months (2M Training + 1M Internship)
                      </option>
                      <option value="6 Months (4M Training + 2M Internship)">
                        6 Months (4M Training + 2M Internship)
                      </option>
                      <option value="6 Months (3M Training + 3M Internship)">
                        6 Months (3M Training + 3M Internship — Cybersecurity)
                      </option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#4C75FF] to-[#1A4FFF] py-3.5 text-sm font-semibold text-white shadow-lg hover:brightness-110"
                  >
                    <BookOpen className="h-4 w-4" />
                    Request Call Back &amp; Brochure
                  </button>

                  <div className="flex items-center justify-between border-t border-[#1A2358] pt-3 text-[11px] text-[#8B95B5]">
                    <span>{ACADEMY_REGISTRATION_INFO.email} · {ACADEMY_REGISTRATION_INFO.phoneDisplay}</span>
                    <a
                      href={ACADEMY_REGISTRATION_INFO.formUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#6B8FFF] hover:text-white"
                    >
                      Direct Form <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {activeSchool && (
        <button
          type="button"
          onClick={() => handleSelectSchool(null)}
          title="Back to E26 Academy"
          className="fixed bottom-5 right-5 z-[100] inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#12121a]/55 px-4 py-2.5 text-xs font-bold tracking-wide text-white shadow-2xl backdrop-blur-md transition hover:border-violet-400 hover:bg-[#1a1a26]/85"
        >
          <span>E26</span>
          <CornerUpLeft className="h-3.5 w-3.5 text-violet-400" />
        </button>
      )}
    </div>
  );
};
