import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SchoolId, TRAINING_SCHOOLS } from '../data/careersData';

export type TrainingSectionKey = 'home' | 'about' | 'schools' | 'success-story' | 'blogs';

interface TrainingNavbarProps {
  activeSection: TrainingSectionKey;
  activeSchool: SchoolId | null;
  lightTheme?: boolean;
  onSelectSection: (section: TrainingSectionKey) => void;
  onSelectSchool: (schoolId: SchoolId | null) => void;
  onEnquireNow: () => void;
  onBackToCareers: () => void;
}

export const TrainingNavbar: React.FC<TrainingNavbarProps> = ({
  activeSection,
  activeSchool,
  lightTheme = false,
  onSelectSection,
  onSelectSchool,
  onEnquireNow,
  onBackToCareers,
}) => {
  const [schoolsOpen, setSchoolsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSchoolsOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSchoolsOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const currentSchoolObj = TRAINING_SCHOOLS.find((s) => s.id === activeSchool);

  const navLinkClass = (isActive: boolean) =>
    lightTheme
      ? `flex h-10 items-center justify-center gap-1.5 rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-all duration-200 ${
          isActive
            ? 'border-indigo-200 bg-indigo-50 text-[#4F1DFF] font-semibold'
            : 'border-transparent text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
        }`
      : `flex h-10 items-center justify-center gap-1.5 rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-all duration-200 ${
          isActive
            ? 'border-[#27337A] bg-[#131839] text-white'
            : 'border-transparent text-[#A7ADBE] hover:border-[#1F275F] hover:bg-[#131839] hover:text-white'
        }`;

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          lightTheme
            ? scrolled
              ? 'border-b border-zinc-200/80 bg-white/90 backdrop-blur-xl shadow-sm'
              : 'bg-white/95'
            : scrolled
            ? 'border-b border-[#19204A]/80 bg-[#000210]/90 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          {/* LEFT SIDE: Our Logo + Subtle Back to Careers */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onSelectSchool(null);
                onSelectSection('home');
              }}
              className="group flex items-center gap-2.5 text-left"
              aria-label="E26 Academy Home"
            >
              <div
                className={`relative flex h-9 w-9 items-center justify-center rounded-xl font-heading text-sm font-bold tracking-tight transition-transform duration-300 group-hover:scale-105 ${
                  lightTheme ? 'bg-zinc-950 text-white' : 'bg-white text-zinc-950'
                }`}
              >
                E26
                <span
                  className={`absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ${
                    lightTheme ? 'ring-white' : 'ring-[#000210]'
                  }`}
                />
              </div>

              <div className="flex items-center gap-2">
                <div className="flex flex-col leading-none">
                  <span
                    className={`font-heading text-base font-bold tracking-tight sm:text-lg ${
                      lightTheme ? 'text-zinc-950' : 'text-white'
                    }`}
                  >
                    E26 Media<span className="text-green-500">.</span>
                  </span>
                  <span
                    className={`font-mono text-[9px] uppercase tracking-widest ${
                      lightTheme ? 'text-zinc-500' : 'text-[#8B95B5]'
                    }`}
                  >
                    {currentSchoolObj ? currentSchoolObj.shortName : 'Training Academy'}
                  </span>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={onBackToCareers}
              className={`hidden xl:inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                lightTheme
                  ? 'border-zinc-200 text-zinc-500 hover:border-zinc-400 hover:text-zinc-900'
                  : 'border-[#232D6B] bg-[#070B24] text-[#8B95B5] hover:border-[#4C75FF] hover:text-white'
              }`}
              title="Back to E26 Careers"
            >
              <ArrowLeft className="h-3 w-3" />
              Careers
            </button>
          </div>

          {/* CENTER NAVIGATION MENU: About, Schools, Success Story, Blogs */}
          <nav
            aria-label="Training Academy Navigation"
            className={`hidden items-center gap-1 rounded-full border p-1.5 lg:flex ${
              lightTheme
                ? 'border-indigo-100 bg-indigo-50/60 shadow-sm'
                : 'border-[#232D6B] bg-[#000319] shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            }`}
          >
            <button
              type="button"
              onClick={() => onSelectSection('about')}
              className={navLinkClass(activeSection === 'about' && !activeSchool)}
            >
              Home
            </button>

            {/* Schools Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setSchoolsOpen(true)}
              onMouseLeave={() => setSchoolsOpen(false)}
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={schoolsOpen}
                onClick={() => setSchoolsOpen((prev) => !prev)}
                className={navLinkClass(Boolean(activeSchool) || activeSection === 'schools' || schoolsOpen)}
              >
                <span>Courses</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    schoolsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {schoolsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    role="menu"
                    className={`absolute left-1/2 top-full mt-3 w-72 -translate-x-1/2 overflow-hidden rounded-2xl border p-2 shadow-2xl ${
                      lightTheme
                        ? 'border-zinc-200 bg-white'
                        : 'border-[#232D6B] bg-[#03071E] shadow-black/70'
                    }`}
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setSchoolsOpen(false);
                        onSelectSchool(null);
                        onSelectSection('schools');
                      }}
                      className={`mb-1 flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-mono uppercase tracking-wider transition ${
                        lightTheme
                          ? 'bg-zinc-50 text-zinc-600 hover:bg-indigo-50 hover:text-[#4F1DFF]'
                          : 'bg-[#0A1033] text-[#8B95B5] hover:bg-[#131B4D] hover:text-white'
                      }`}
                    >
                      <span>All E26 Schools</span>
                      <span>→</span>
                    </button>

                    {TRAINING_SCHOOLS.map((school) => {
                      const selected = activeSchool === school.id;
                      return (
                        <button
                          key={school.id}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setSchoolsOpen(false);
                            onSelectSchool(school.id);
                          }}
                          className={`flex w-full items-start gap-3 rounded-xl px-3.5 py-2.5 text-left transition ${
                            selected
                              ? lightTheme
                                ? 'bg-indigo-50 text-[#4F1DFF]'
                                : 'bg-[#131839] text-white'
                              : lightTheme
                              ? 'text-zinc-800 hover:bg-zinc-50'
                              : 'text-[#D2D6E6] hover:bg-[#0D1333] hover:text-white'
                          }`}
                        >
                          <span
                            className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{ backgroundColor: school.accentHex }}
                          />
                          <div>
                            <p className="text-sm font-semibold">{school.shortName}</p>
                            <p
                              className={`text-xs ${
                                lightTheme ? 'text-zinc-500' : 'text-[#7F88A8]'
                              }`}
                            >
                              {school.tagline}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => {
                window.location.hash = '#/careers/training/tech';
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={navLinkClass(false)}
            >
              Projects
            </button>

            <button
              type="button"
              onClick={() => {
                window.location.hash = '#/success-story';
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={navLinkClass(activeSection === 'success-story' && !activeSchool)}
            >
              Success Story
            </button>

            <button
              type="button"
              onClick={() => {
                window.location.hash = '#/blogs';
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={navLinkClass(activeSection === 'blogs' && !activeSchool)}
            >
              Blog
            </button>
          </nav>

          {/* RIGHT SIDE: Enquire Now CTA Button */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onEnquireNow}
              className="group relative hidden h-12 w-[150px] overflow-hidden rounded-full bg-gradient-to-b from-[#4C75FF] to-[#1A4FFF] px-6 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(26,79,255,0.35)] transition-transform duration-200 hover:scale-105 lg:inline-flex items-center justify-center"
            >
              <span className="flex h-full w-full items-center justify-center whitespace-nowrap transition-transform duration-300 ease-out group-hover:-translate-y-full">
                Enquire Now
              </span>
              <span className="pointer-events-none absolute inset-0 flex translate-y-full items-center justify-center whitespace-nowrap transition-transform duration-300 ease-out group-hover:translate-y-0">
                Enquire Now
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Training Menu"
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold lg:hidden ${
                lightTheme
                  ? 'border-zinc-200 bg-white text-zinc-900'
                  : 'border-[#232D6B] bg-[#070B24] text-white'
              }`}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Training Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#000210] px-6 pb-8 pt-24 text-white lg:hidden"
          >
            <div className="space-y-4 overflow-y-auto">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBackToCareers();
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#232D6B] bg-[#070B24] px-3.5 py-1.5 text-xs text-[#A7ADBE]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to E26 Careers
              </button>

              {(['about', 'success-story', 'blogs'] as const).map((sec, idx) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onSelectSection(sec);
                  }}
                  className="flex w-full items-center justify-between border-b border-[#19204A] pb-3.5 text-left font-heading text-2xl font-semibold capitalize"
                >
                  <span>{sec.replace('-', ' ')}</span>
                  <span className="font-mono text-xs text-[#6D7792]">0{idx + 1}</span>
                </button>
              ))}

              <div className="border-b border-[#19204A] pb-4">
                <p className="mb-3 font-heading text-2xl font-semibold">Schools</p>
                <div className="grid grid-cols-1 gap-2">
                  {TRAINING_SCHOOLS.map((school) => (
                    <button
                      key={school.id}
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onSelectSchool(school.id);
                      }}
                      className="flex items-center justify-between rounded-xl border border-[#1E275D] bg-[#070B24] px-4 py-3 text-left text-sm font-medium"
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: school.accentHex }}
                        />
                        {school.shortName}
                      </span>
                      <span className="text-[#4C75FF]">→</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onEnquireNow();
              }}
              className="w-full rounded-full bg-gradient-to-b from-[#4C75FF] to-[#1A4FFF] py-4 text-center font-semibold text-white shadow-lg"
            >
              Enquire Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
