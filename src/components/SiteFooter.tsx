import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Rocket,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/servicesData';

interface SiteFooterProps {
  onDarkActiveChange?: (isDark: boolean) => void;
}

const EXPLORE_LINKS = [
  { label: 'Hero & Showreel', href: '#hero' },
  { label: 'Milestones', href: '#milestones' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Brands & Systems', href: '#brands-work' },
  { label: 'Featured Builds', href: '#featured-work' },
  { label: 'Services Directory', href: '#/services' },
  { label: 'Careers & Training', href: '#/careers' },
  { label: 'Global Hubs', href: '#locations' },
];

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/e26media' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/e26-media-production-private-limited/',
  },
  { label: 'GitHub', href: 'https://github.com/e26media' },
  { label: 'X', href: 'https://x.com/e26media' },
  { label: 'Facebook', href: 'https://www.facebook.com/share/1GhoNgokFj/' },
];

const CLOCK_ZONES = [
  { label: 'India', timeZone: 'Asia/Kolkata' },
  { label: 'UAE', timeZone: 'Asia/Dubai' },
];

const getTimePartsInZone = (date: Date, timeZone: string) => {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(date);

  const read = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  const hours = read('hour') % 24;
  const minutes = read('minute');
  const seconds = read('second');
  return { hours, minutes, seconds };
};

const AnalogTimezoneClock: React.FC<{
  label: string;
  timeZone: string;
  now: Date;
}> = ({ label, timeZone, now }) => {
  const { hours, minutes, seconds } = getTimePartsInZone(now, timeZone);
  const secondDeg = seconds * 6;
  const minuteDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = ((hours % 12) + minutes / 60) * 30;
  const formatted = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
  }).format(now);

  return (
    <div
      className="flex flex-col items-center text-center"
      aria-label={`${label} local time ${formatted}`}
      title={`${label}: ${formatted}`}
    >
      <svg
        viewBox="0 0 100 100"
        className="h-[92px] w-[92px] rounded-full shadow-[0_8px_28px_rgba(255,255,255,0.1)] sm:h-[104px] sm:w-[104px]"
        role="img"
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="48" fill="#ffffff" />

        {/* Cardinal numerals matching minimal analog dial */}
        <text
          x="50"
          y="15.5"
          textAnchor="middle"
          fill="#52525b"
          fontSize="10.5"
          fontWeight="500"
          fontFamily="system-ui, sans-serif"
        >
          12
        </text>
        <text
          x="87"
          y="53.5"
          textAnchor="middle"
          fill="#52525b"
          fontSize="10.5"
          fontWeight="500"
          fontFamily="system-ui, sans-serif"
        >
          3
        </text>
        <text
          x="50"
          y="91"
          textAnchor="middle"
          fill="#52525b"
          fontSize="10.5"
          fontWeight="500"
          fontFamily="system-ui, sans-serif"
        >
          6
        </text>
        <text
          x="13"
          y="53.5"
          textAnchor="middle"
          fill="#52525b"
          fontSize="10.5"
          fontWeight="500"
          fontFamily="system-ui, sans-serif"
        >
          9
        </text>

        {/* Hour hand */}
        <line
          x1="50"
          y1="54"
          x2="50"
          y2="29"
          stroke="#18181b"
          strokeWidth="3"
          strokeLinecap="round"
          transform={`rotate(${hourDeg} 50 50)`}
        />

        {/* Minute hand */}
        <line
          x1="50"
          y1="54"
          x2="50"
          y2="20"
          stroke="#18181b"
          strokeWidth="2.2"
          strokeLinecap="round"
          transform={`rotate(${minuteDeg} 50 50)`}
        />

        {/* Second hand */}
        <line
          x1="50"
          y1="59"
          x2="50"
          y2="15"
          stroke="#ef4444"
          strokeWidth="1.25"
          strokeLinecap="round"
          transform={`rotate(${secondDeg} 50 50)`}
        />

        <circle cx="50" cy="50" r="2.7" fill="#18181b" />
        <circle cx="50" cy="50" r="1.1" fill="#ef4444" />
      </svg>

      <span className="mt-3.5 text-base font-medium tracking-wide text-zinc-200">{label}</span>
    </div>
  );
};

export const SiteFooter: React.FC<SiteFooterProps> = ({ onDarkActiveChange }) => {
  const footerRef = useRef<HTMLElement>(null);
  const [quickEmail, setQuickEmail] = useState('');
  const [quickNote, setQuickNote] = useState('');
  const [sent, setSent] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const el = footerRef.current;
    if (!el || !onDarkActiveChange) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        onDarkActiveChange(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [onDarkActiveChange]);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickEmail.trim()) return;
    setSent(true);
  };

  const whatsappHref = `https://wa.me/918495901407?text=${encodeURIComponent(
    `Hi E26 Media! (${quickEmail || 'Website Visitor'}) — ${
      quickNote || 'I would like to start a build with your team.'
    }`
  )}`;

  return (
    <footer
      ref={footerRef}
      id="footer"
      className="relative overflow-hidden border-t border-zinc-900 bg-black text-white"
    >
      {/* Top Callout Strip */}
      <div className="mx-auto max-w-[1440px] px-6 pt-20 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-8 border-b border-zinc-900 pb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3.5 py-1 font-mono text-[11px] uppercase tracking-widest text-green-400">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              MANGALURU · BANGALORE · DUBAI
            </div>
            <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              Have a software, web, or AI idea? Let&apos;s ship it.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-green-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-green-500"
            >
              <Rocket className="h-4 w-4" />
              Start a Build
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-950 px-4 py-3.5 text-xs font-semibold text-zinc-300 transition hover:border-zinc-600 hover:text-white"
            >
              Top <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Main 5-Column Footer Directory */}
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.25fr_0.85fr_1fr_1.3fr_auto] lg:gap-10">
          {/* Column 1: Brand + Quick Ping Form */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white font-heading text-base font-bold text-zinc-950">
                E26
              </div>
              <div>
                <p className="font-heading text-2xl font-bold tracking-tight text-white">
                  E26<span className="text-green-500">.</span>
                </p>
                <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                  Private Limited
                </p>
              </div>
            </div>

            <p className="max-w-sm text-[15px] leading-relaxed text-zinc-300">
              E26 Media builds custom websites, business ERP/POS software, mobile apps, AI automation, and digital growth engines across India, UAE &amp; worldwide.
            </p>

            {/* Quick Project Ping */}
            <div className="rounded-2xl border border-zinc-700/80 bg-zinc-900/80 p-5">
              {sent ? (
                <div className="flex items-center justify-between gap-3 py-2 text-sm text-green-400">
                  <span className="inline-flex items-center gap-2 font-medium">
                    <CheckCircle2 className="h-4 w-4" />
                    Ready! Continue on WhatsApp or email hr@e26media.com.
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setQuickEmail('');
                      setQuickNote('');
                    }}
                    className="text-zinc-400 underline hover:text-white"
                  >
                    Reset
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} className="space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-200">
                    Quick Callback / Quote Ping
                  </p>
                  <input
                    type="email"
                    required
                    value={quickEmail}
                    onChange={(e) => setQuickEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-400 focus:border-green-500 focus:outline-none"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={quickNote}
                      onChange={(e) => setQuickNote(e.target.value)}
                      placeholder="Website, ERP, App, or AI..."
                      className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-400 focus:border-green-500 focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Send quick ping"
                      className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-green-400"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Column 2: Explore */}
          <div>
            <p className="font-mono text-[13px] font-semibold uppercase tracking-widest text-zinc-400">
              Explore
            </p>
            <ul className="mt-5 space-y-3.5 text-base">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-zinc-300 transition-colors hover:text-green-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Capabilities */}
          <div>
            <p className="font-mono text-[13px] font-semibold uppercase tracking-widest text-zinc-400">
              Capabilities
            </p>
            <ul className="mt-5 space-y-3.5 text-base">
              {SERVICE_CATEGORIES.map((cap) => (
                <li key={cap.id}>
                  <a
                    href={`#/services/${cap.slug}`}
                    className="text-zinc-300 transition-colors hover:text-green-400"
                  >
                    {cap.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact & Offices */}
          <div className="space-y-5">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-widest text-zinc-400">
              Direct Desk
            </p>

            <div className="space-y-4 text-base text-zinc-300">
              <a
                href="mailto:hr@e26media.com"
                className="flex items-center gap-3 transition-colors hover:text-green-400"
              >
                <Mail className="h-5 w-5 shrink-0 text-green-500" />
                <span>hr@e26media.com</span>
              </a>

              <a
                href="tel:+918495901407"
                className="flex items-center gap-3 transition-colors hover:text-green-400"
              >
                <Phone className="h-5 w-5 shrink-0 text-green-500" />
                <span>+91 84959 01407 · +91 73377 53124</span>
              </a>

              <div className="flex items-start gap-3 text-sm leading-relaxed text-zinc-400">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
                <span>
                  5th Floor, Shalimar Complex, Kanakanady, Mangaluru, Karnataka 575002
                  <br />
                  Mon – Sat: 9:30 AM – 6:30 PM
                </span>
              </div>
            </div>

            <div className="pt-2">
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-zinc-400">
                Connect
              </p>
              <div className="flex flex-wrap gap-2.5">
                {SOCIAL_LINKS.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-zinc-300 transition hover:border-green-500/60 hover:text-white"
                  >
                    {soc.label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Oversized Subtle Brand Wordmark */}
        <div className="select-none overflow-hidden border-t border-zinc-900/90 pt-8 text-center">
          <p className="font-heading text-[clamp(3.2rem,13vw,11rem)] font-bold leading-[0.88] tracking-tighter text-zinc-900">
            E26<span className="text-green-950">.</span>
          </p>
        </div>

        {/* Copyright Row */}
        <div className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} E26 Media Private Limited. All rights reserved.</p>
          <p className="font-mono text-[11px] text-zinc-600">
            Engineered in Mangaluru &amp; Bangalore · Shipping Worldwide
          </p>
        </div>
      </div>

      {/* Bottom 4-Color Spectrum Strip matching Hero */}
      <div className="grid h-1.5 w-full grid-cols-4">
        <div className="bg-amber-400" />
        <div className="bg-green-500" />
        <div className="bg-sky-500" />
        <div className="bg-violet-500" />
      </div>
    </footer>
  );
};
