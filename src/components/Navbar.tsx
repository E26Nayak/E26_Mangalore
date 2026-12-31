import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight, ChevronDown, Rocket } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onAction?: (key: string) => void;
  activeRouteKey?: string;
  hidden?: boolean;
  dark?: boolean;
}

const PRIMARY_LINKS = [
  { label: 'Services', key: 'services' },
  { label: 'Careers', key: 'careers' },
  { label: 'Our Work', key: 'our-work' },
  { label: 'About', key: 'about' },
];

const OTHERS_SUBMENU = [
  { label: 'Blogs', key: 'blogs', desc: 'Engineering & growth insights' },
  { label: 'Contacts', key: 'contacts', desc: 'Mangalore & Bangalore offices' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onAction,
  activeRouteKey,
  hidden = false,
  dark = false,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollingDown, setScrollingDown] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [othersOpen, setOthersOpen] = useState(false);
  const [mobileOthersOpen, setMobileOthersOpen] = useState(false);
  const [activeKey, setActiveKey] = useState<string>('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  const effectiveActiveKey = activeRouteKey ?? activeKey;

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 36);

      if (currentY <= 40) {
        setScrollingDown(false);
        lastScrollY.current = currentY;
        return;
      }

      const delta = currentY - lastScrollY.current;
      if (delta > 6) {
        setScrollingDown(true);
        setOthersOpen(false);
        lastScrollY.current = currentY;
      } else if (delta < -6) {
        setScrollingDown(false);
        lastScrollY.current = currentY;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOthersOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOthersOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleNavClick = (key: string) => {
    setActiveKey(key === 'home' ? '' : key);
    setOthersOpen(false);
    setMobileOpen(false);
    onAction?.(key);
  };

  const linkFor = (key: string) => key === "home" ? "/" : key === "contacts" || key === "start-a-build" ? "/contact" : "/" + key;
  const navigateLink = (event: React.MouseEvent<HTMLAnchorElement>, key: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !onAction) return;
    event.preventDefault();
    handleNavClick(key);
  };

  const isServicesActive =
    effectiveActiveKey === 'services' || effectiveActiveKey.startsWith('service:');
  const isHidden = hidden || (scrollingDown && !mobileOpen);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isHidden ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
        } ${
          dark
            ? 'bg-black/90 backdrop-blur-xl border-b border-zinc-900'
            : scrolled
            ? 'bg-white/85 backdrop-blur-xl border-b border-zinc-200/70 shadow-sm'
            : 'bg-white/95 border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Logo */}
          <a
            href="/"
            onClick={(e) => navigateLink(e, 'home')}
            className="group flex items-center gap-2.5"
          >
            <div
              className={`relative flex h-9 w-9 items-center justify-center rounded-xl font-heading text-sm font-bold tracking-tight shadow-sm transition-transform duration-300 group-hover:scale-105 ${
                dark ? 'bg-white text-zinc-950' : 'bg-zinc-950 text-white'
              }`}
            >
              E26
              <span
                className={`absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ${
                  dark ? 'ring-black' : 'ring-white'
                }`}
              />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className={`font-heading text-lg font-bold tracking-tight ${
                  dark ? 'text-white' : 'text-zinc-950'
                }`}
              >
                E26
              </span>
            </div>
          </a>

          {/* Center Navigation: Services, Careers, Our Work, About, Others */}
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {PRIMARY_LINKS.map((item) => {
              const active =
                item.key === 'services'
                  ? isServicesActive
                  : effectiveActiveKey === item.key;
              return (
                <a
                  key={item.key}
                  href={linkFor(item.key)}
                  onClick={(e) => navigateLink(e, item.key)}
                  className={`text-sm font-medium transition-colors ${
                    active
                      ? 'text-green-500 font-semibold'
                      : dark
                      ? 'text-zinc-300 hover:text-white'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            {/* Others Dropdown (Blogs, Contacts) */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setOthersOpen(true)}
              onMouseLeave={() => setOthersOpen(false)}
            >
              <button
                type="button"
                onClick={() => setOthersOpen((v) => !v)}
                aria-expanded={othersOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 text-sm font-medium transition-colors ${
                  effectiveActiveKey === 'blogs' ||
                  effectiveActiveKey === 'contacts' ||
                  othersOpen
                    ? dark
                      ? 'text-white'
                      : 'text-zinc-950'
                    : dark
                    ? 'text-zinc-300 hover:text-white'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                <span>Others</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    othersOpen ? 'rotate-180 text-green-500' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {othersOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    role="menu"
                    className={`absolute left-0 top-full mt-2 w-60 overflow-hidden rounded-2xl border p-1.5 shadow-xl ${
                      dark
                        ? 'border-zinc-800 bg-zinc-950 shadow-black/50'
                        : 'border-zinc-200/90 bg-white shadow-zinc-900/10'
                    }`}
                  >
                    {OTHERS_SUBMENU.map((sub) => (
                      <a
                        key={sub.key}
                        href={linkFor(sub.key)}
                        role="menuitem"
                        onClick={(e) => navigateLink(e, sub.key)}
                        className={`flex w-full flex-col rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                          dark ? 'hover:bg-zinc-900' : 'hover:bg-zinc-50'
                        }`}
                      >
                        <span
                          className={`flex items-center justify-between text-sm font-semibold ${
                            dark ? 'text-white' : 'text-zinc-900'
                          }`}
                        >
                          {sub.label}
                          <ArrowUpRight className="h-3.5 w-3.5 text-green-500" />
                        </span>
                        <span className="mt-0.5 text-xs text-zinc-500">{sub.desc}</span>
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right Unique CTA Button & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={linkFor('start-a-build')}
              onClick={(e) => navigateLink(e, 'start-a-build')}
              className={`hidden sm:inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                dark
                  ? 'bg-white text-zinc-950 hover:bg-green-400'
                  : 'bg-zinc-950 text-white hover:bg-green-600 hover:shadow-md hover:shadow-green-600/20'
              }`}
            >
              <Rocket className={`h-4 w-4 ${dark ? 'text-green-600' : 'text-green-400'}`} />
              Start a Build
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold md:hidden ${
                dark
                  ? 'border-zinc-800 bg-zinc-950 text-white'
                  : 'border-zinc-200 bg-white text-zinc-900'
              }`}
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-0 z-40 flex max-h-[85vh] flex-col justify-between rounded-b-3xl border-b border-zinc-800 bg-zinc-950 px-5 pb-6 pt-20 text-white shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-2.5 overflow-y-auto">
              {PRIMARY_LINKS.map((item, idx) => (
                <a
                  key={item.key}
                  href={linkFor(item.key)}
                  onClick={(e) => navigateLink(e, item.key)}
                  className="flex items-baseline justify-between border-b border-zinc-800/80 pb-2.5 text-left font-heading text-lg font-semibold tracking-tight hover:text-green-400"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-zinc-500">0{idx + 1}</span>
                </a>
              ))}

              {/* Others Accordion on Mobile */}
              <div className="border-b border-zinc-800/80 pb-2.5">
                <button
                  type="button"
                  onClick={() => setMobileOthersOpen((v) => !v)}
                  className="flex w-full items-center justify-between text-left font-heading text-lg font-semibold tracking-tight hover:text-green-400"
                >
                  <span>Others</span>
                  <ChevronDown
                    className={`h-4 w-4 text-zinc-400 transition-transform ${
                      mobileOthersOpen ? 'rotate-180 text-green-400' : ''
                    }`}
                  />
                </button>

                {mobileOthersOpen && (
                  <div className="mt-2 flex flex-col gap-1.5 pl-2">
                    {OTHERS_SUBMENU.map((sub) => (
                      <a
                        key={sub.key}
                        href={linkFor(sub.key)}
                        onClick={(e) => navigateLink(e, sub.key)}
                        className="flex items-center justify-between rounded-lg bg-zinc-900 px-3 py-2 text-left text-sm font-medium text-zinc-200 hover:text-green-400"
                      >
                        <span>{sub.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-green-400" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2.5 pt-4">
              <a
                href={linkFor('start-a-build')}
                onClick={(e) => navigateLink(e, 'start-a-build')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-2.5 text-center text-sm font-semibold text-white"
              >
                <Rocket className="h-4 w-4" />
                Start a Build
              </a>
              <p className="text-center font-mono text-[11px] text-zinc-500">
                Mangalore &amp; Bangalore · +91 8495901407
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
