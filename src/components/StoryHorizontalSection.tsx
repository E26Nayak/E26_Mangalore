import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const HorizontalCountUp: React.FC<{ target: number; suffix?: string }> = ({
  target,
  suffix = '',
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1400;
          const start = performance.now();

          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

const TOTAL_PAGES = 10;

const CLIENT_BADGES = [
  'Alfiya',
  'Lamiya',
  'Almirath',
  'Haris&Co',
  'JSquare',
  'HACA',
];

export const StoryHorizontalSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const getScrollDistance = () =>
        Math.max(0, track.scrollWidth - window.innerWidth);

      const horizontalTween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 1 / (TOTAL_PAGES - 1),
            duration: { min: 0.25, max: 0.55 },
            delay: 0.04,
            ease: 'power2.inOut',
          },
          end: () => `+=${getScrollDistance()}`,
        },
      });

      gsap.to('.e26-story-diagram', {
        y: -10,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.25,
      });

      gsap.utils.toArray<HTMLElement>('.e26-story-page').forEach((page, idx) => {
        if (idx === 0) return;
        const inner = page.querySelector('.e26-page-content');
        if (!inner) return;
        gsap.fromTo(
          inner,
          { opacity: 0.35, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: page,
              containerAnimation: horizontalTween,
              start: 'left 80%',
              end: 'left 25%',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const openContact = () => {
    window.location.assign('/contact');
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
    });
  };

  return (
    <section
      ref={sectionRef}
      id="our-story"
      className="relative h-screen w-full overflow-hidden bg-white text-zinc-950"
    >
      <div ref={trackRef} className="flex h-full w-max items-stretch">
        {/* 01: 14 AUGUST 2024 — THE BEGINNING */}
        <article className="e26-story-page flex h-full w-screen shrink-0 flex-col justify-between px-6 pb-6 pt-20 sm:px-10 sm:pt-24 lg:px-16">
          <div className="e26-page-content mx-auto flex h-full w-full max-w-7xl flex-col justify-between">
            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="mb-2 font-mono text-sm font-semibold uppercase tracking-widest text-emerald-600">
                  01 · The Beginning
                </p>
                <h2 className="font-heading text-3xl font-normal uppercase leading-[1.12] tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]">
                  14 AUGUST 2024 — WHERE IT ALL STARTED.
                </h2>
              </div>
              <div className="md:col-span-4 md:pl-4">
                <div className="font-heading text-xl font-normal uppercase leading-snug tracking-tight text-zinc-950 sm:text-2xl lg:text-[1.75rem]">
                  <p>ONE SMALL OFFICE.</p>
                  <p>TWO WORKSTATIONS.</p>
                  <p>ONE SHARED VISION.</p>
                </div>
              </div>
              <div className="md:col-span-3 md:pl-4">
                <p className="text-base leading-relaxed text-zinc-600 sm:text-lg">
                  Built in Mangaluru, Karnataka. Fixed quotes, reliable code, and systems engineered to scale from day one.
                </p>
              </div>
            </div>

            <div className="my-auto flex items-center justify-center py-4">
              <div className="e26-story-diagram flex items-center justify-center">
                <img
                  src="/images/office-beginning.jpg"
                  alt="E26 Small Office with Two Workstations"
                  className="max-h-[42vh] w-auto object-contain mix-blend-multiply"
                />
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-zinc-100 pt-3 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              <span>01 / 10</span>
              <span>Scroll to continue →</span>
            </div>
          </div>
        </article>

        {/* 02: TWO FOUNDERS. ONE SHARED VISION. */}
        <article className="e26-story-page flex h-full w-screen shrink-0 flex-col justify-between px-6 pb-6 pt-20 sm:px-10 sm:pt-24 lg:px-16">
          <div className="e26-page-content mx-auto flex h-full w-full max-w-7xl flex-col justify-between">
            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="mb-2 font-mono text-sm font-semibold uppercase tracking-widest text-emerald-600">
                  02 · The Founders
                </p>
                <h2 className="font-heading text-3xl font-normal uppercase leading-[1.12] tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]">
                  TWO FOUNDERS. ONE SHARED VISION.
                </h2>
              </div>
              <div className="md:col-span-4 md:pl-4">
                <div className="font-heading text-2xl font-normal uppercase leading-snug tracking-tight text-zinc-950 sm:text-3xl lg:text-[2rem]">
                  <p>ENGINEERING.</p>
                  <p>DESIGN.</p>
                  <p>EXECUTION.</p>
                </div>
              </div>
              <div className="md:col-span-3 md:pl-4">
                <p className="text-base leading-relaxed text-zinc-600 sm:text-lg">
                  Two builders united by a single goal: crafting software and digital platforms that deliver real business ROI.
                </p>
              </div>
            </div>

            <div className="my-auto flex items-center justify-center py-4">
              <div className="e26-story-diagram flex items-center justify-center">
                <img
                  src="/images/founders.jpg"
                  alt="E26 Two Founders. One Shared Vision."
                  className="max-h-[42vh] w-auto object-contain mix-blend-multiply"
                />
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-zinc-100 pt-3 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              <span>02 / 10</span>
              <span>Scroll to continue →</span>
            </div>
          </div>
        </article>

        {/* 03: COMPANY GROWTH — 250 SQ. FT. -> 2,000 SQ. FT. */}
        <article className="e26-story-page flex h-full w-screen shrink-0 flex-col justify-between px-6 pb-6 pt-20 sm:px-10 sm:pt-24 lg:px-16">
          <div className="e26-page-content mx-auto flex h-full w-full max-w-7xl flex-col justify-between">
            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="mb-2 font-mono text-sm font-semibold uppercase tracking-widest text-emerald-600">
                  03 · The Growth (2024–2026)
                </p>
                <h2 className="font-heading text-3xl font-normal uppercase leading-[1.12] tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]">
                  250 SQ. FT. → 2,000 SQ. FT. A JOURNEY OF GROWTH.
                </h2>
              </div>
              <div className="md:col-span-4 md:pl-4">
                <div className="font-heading text-xl font-normal uppercase leading-snug tracking-tight text-zinc-950 sm:text-2xl lg:text-[1.75rem]">
                  <p>BIGGER SPACES.</p>
                  <p>BIGGER RESPONSIBILITIES.</p>
                  <p>BIGGER AMBITIONS.</p>
                </div>
              </div>
              <div className="md:col-span-3 md:pl-4">
                <p className="text-base leading-relaxed text-zinc-600 sm:text-lg">
                  What started in a small workspace in Mangaluru has grown into a technology company bringing engineering, creativity, and security under one roof.
                </p>
              </div>
            </div>

            <div className="my-auto flex items-center justify-center py-4">
              <div className="e26-story-diagram flex items-center justify-center">
                <img
                  src="/images/office-growth.jpg"
                  alt="E26 Growth from 250 sq. ft. to 2,000 sq. ft."
                  className="max-h-[42vh] w-auto object-contain mix-blend-multiply"
                />
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-zinc-100 pt-3 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              <span>03 / 10</span>
              <span>Scroll to continue →</span>
            </div>
          </div>
        </article>

        {/* 04: GLOBAL PRESENCE — 6+ COUNTRIES */}
        <article className="e26-story-page flex h-full w-screen shrink-0 flex-col justify-between px-6 pb-6 pt-20 sm:px-10 sm:pt-24 lg:px-16">
          <div className="e26-page-content mx-auto flex h-full w-full max-w-7xl flex-col justify-between">
            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="mb-2 font-mono text-sm font-semibold uppercase tracking-widest text-emerald-600">
                  04 · Global Presence
                </p>
                <h2 className="font-heading text-3xl font-normal uppercase leading-[1.12] tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]">
                  6+ COUNTRIES REACHED FROM MANGALURU.
                </h2>
              </div>
              <div className="md:col-span-4 md:pl-4">
                <div className="font-heading text-xl font-normal uppercase leading-snug tracking-tight text-zinc-950 sm:text-2xl lg:text-[1.75rem]">
                  <p>INDIA · UAE.</p>
                  <p>GLOBAL DELIVERY.</p>
                </div>
              </div>
              <div className="md:col-span-3 md:pl-4">
                <p className="text-base leading-relaxed text-zinc-600 sm:text-lg">
                  Rooted in Mangaluru, Karnataka. Building technology and lasting business relationships across international markets.
                </p>
              </div>
            </div>

            <div className="my-auto flex items-center justify-center py-4">
              <div className="e26-story-diagram flex items-center justify-center">
                <img
                  src="/images/global-presence.jpg"
                  alt="E26 Global Presence - 6+ Countries Reached from Mangaluru"
                  className="max-h-[42vh] w-auto object-contain mix-blend-multiply"
                />
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-zinc-100 pt-3 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              <span>04 / 10</span>
              <span>Scroll to continue →</span>
            </div>
          </div>
        </article>

        {/* 05: WHY E26? */}
        <article className="e26-story-page flex h-full w-screen shrink-0 flex-col justify-between px-6 pb-6 pt-20 sm:px-10 sm:pt-24 lg:px-16">
          <div className="e26-page-content mx-auto flex h-full w-full max-w-7xl flex-col justify-between">
            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="mb-2 font-mono text-sm font-semibold uppercase tracking-widest text-emerald-600">
                  05 · Why E26?
                </p>
                <h2 className="font-heading text-3xl font-normal uppercase leading-[1.12] tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]">
                  WE DIDN&apos;T START BIG. WE STARTED WITH A VISION.
                </h2>
              </div>
              <div className="md:col-span-4 md:pl-4">
                <div className="font-heading text-xl font-normal uppercase leading-snug tracking-tight text-zinc-950 sm:text-2xl lg:text-[1.75rem]">
                  <p>SIMPLIFY COMPLEXITY.</p>
                  <p>EMPOWER BUSINESSES.</p>
                </div>
              </div>
              <div className="md:col-span-3 md:pl-4">
                <p className="text-base leading-relaxed text-zinc-600 sm:text-lg">
                  From software development and cybersecurity to artificial intelligence, automation, and digital transformation.
                </p>
              </div>
            </div>

            <div className="my-auto flex items-center justify-center py-4">
              <div className="e26-story-diagram relative flex items-center justify-center">
                <div className="relative flex items-center justify-center">
                  <img
                    src="/images/why-e26.jpg"
                    alt="Why E26 - Software, Cybersecurity, AI & Cloud Innovation"
                    className="max-h-[42vh] w-auto object-contain mix-blend-multiply"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-zinc-100 pt-3 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              <span>05 / 10</span>
              <span>Scroll to continue →</span>
            </div>
          </div>
        </article>

        {/* 06: OUR IMPACT — 250+ PROJECTS */}
        <article className="e26-story-page flex h-full w-screen shrink-0 flex-col justify-between px-6 pb-6 pt-20 sm:px-10 sm:pt-24 lg:px-16">
          <div className="e26-page-content mx-auto flex h-full w-full max-w-7xl flex-col justify-between">
            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="mb-2 font-mono text-sm font-semibold uppercase tracking-widest text-emerald-600">
                  06 · Our Impact
                </p>
                <h2 className="font-heading text-3xl font-normal uppercase leading-[1.12] tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]">
                  250+ PROJECTS DELIVERED.
                </h2>
              </div>
              <div className="md:col-span-4 md:pl-4">
                <div className="font-heading text-xl font-normal uppercase leading-snug tracking-tight text-zinc-950 sm:text-2xl lg:text-[1.75rem]">
                  <p>PRACTICAL SOLUTIONS.</p>
                  <p>DIGITAL PLATFORMS.</p>
                </div>
              </div>
              <div className="md:col-span-3 md:pl-4">
                <p className="text-base leading-relaxed text-zinc-600 sm:text-lg">
                  Turning business challenges into practical technology solutions, digital products, and platforms that help businesses grow.
                </p>
              </div>
            </div>

            <div className="my-auto flex items-center justify-center py-4">
              <div className="e26-story-diagram relative w-full max-w-md overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-8 text-center text-white shadow-2xl">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-500" />
                <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-emerald-500/15 blur-2xl" />
                <p className="font-heading text-6xl font-bold tracking-tight text-emerald-400 sm:text-7xl">
                  <HorizontalCountUp target={250} suffix="+" />
                </p>
                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-zinc-300">
                  Projects Delivered Worldwide
                </p>
                <div className="mt-6 grid grid-cols-3 gap-3 border-t border-zinc-800/80 pt-5 font-mono text-[11px] text-zinc-400">
                  <div className="rounded-xl bg-zinc-900/80 py-2">
                    <span className="block font-bold text-white">120+</span>
                    <span>Web &amp; Apps</span>
                  </div>
                  <div className="rounded-xl bg-zinc-900/80 py-2">
                    <span className="block font-bold text-white">80+</span>
                    <span>ERP &amp; SaaS</span>
                  </div>
                  <div className="rounded-xl bg-zinc-900/80 py-2">
                    <span className="block font-bold text-white">50+</span>
                    <span>AI &amp; Cloud</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-zinc-100 pt-3 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              <span>06 / 10</span>
              <span>Scroll to continue →</span>
            </div>
          </div>
        </article>

        {/* 07: OUR CLIENTS — 120+ CLIENTS */}
        <article className="e26-story-page flex h-full w-screen shrink-0 flex-col justify-between px-6 pb-6 pt-20 sm:px-10 sm:pt-24 lg:px-16">
          <div className="e26-page-content mx-auto flex h-full w-full max-w-7xl flex-col justify-between">
            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="mb-2 font-mono text-sm font-semibold uppercase tracking-widest text-emerald-600">
                  07 · Our Clients
                </p>
                <h2 className="font-heading text-3xl font-normal uppercase leading-[1.12] tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]">
                  120+ CLIENTS SERVED.
                </h2>
              </div>
              <div className="md:col-span-4 md:pl-4">
                <div className="font-heading text-xl font-normal uppercase leading-snug tracking-tight text-zinc-950 sm:text-2xl lg:text-[1.75rem]">
                  <p>TRUST.</p>
                  <p>COLLABORATION.</p>
                  <p>MEASURABLE VALUE.</p>
                </div>
              </div>
              <div className="md:col-span-3 md:pl-4">
                <p className="text-base leading-relaxed text-zinc-600 sm:text-lg">
                  Building relationships through trust, collaboration, and a commitment to delivering value.
                </p>
              </div>
            </div>

            <div className="my-auto flex flex-col items-center justify-center gap-6 py-4">
              <div className="e26-story-diagram text-center">
                <p className="font-heading text-6xl font-bold text-zinc-950 sm:text-7xl">
                  <HorizontalCountUp target={120} suffix="+" />
                </p>
                <p className="mt-1 font-mono text-xs uppercase tracking-widest text-zinc-400">
                  Trusted Brand Partners
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                  {[
                    '/images/clients/client-1.png',
                    '/images/clients/client-2.png',
                    '/images/clients/client-3.png',
                    '/images/clients/client-4.png',
                    '/images/clients/client-5.png',
                  ].map((src, i) => (
                    <div
                      key={src}
                      className="flex h-16 items-center justify-center rounded-2xl border border-zinc-200 bg-white px-5 py-2.5 shadow-sm transition hover:border-emerald-400 hover:shadow-md"
                    >
                      <img
                        src={src}
                        alt={`E26 Client Logo ${i + 1}`}
                        className="h-10 w-auto max-w-[130px] object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-zinc-100 pt-3 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              <span>07 / 10</span>
              <span>Scroll to continue →</span>
            </div>
          </div>
        </article>

        {/* 08: OUR PEOPLE */}
        <article className="e26-story-page flex h-full w-screen shrink-0 flex-col justify-between px-6 pb-6 pt-20 sm:px-10 sm:pt-24 lg:px-16">
          <div className="e26-page-content mx-auto flex h-full w-full max-w-7xl flex-col justify-between">
            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="mb-2 font-mono text-sm font-semibold uppercase tracking-widest text-emerald-600">
                  08 · Our People
                </p>
                <h2 className="font-heading text-3xl font-normal uppercase leading-[1.12] tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]">
                  DIFFERENT MINDS. ONE PURPOSE.
                </h2>
              </div>
              <div className="md:col-span-4 md:pl-4">
                <div className="font-heading text-xl font-normal uppercase leading-snug tracking-tight text-zinc-950 sm:text-2xl lg:text-[1.75rem]">
                  <p>ENGINEERS. DESIGNERS.</p>
                  <p>SECURITY. MARKETERS.</p>
                </div>
              </div>
              <div className="md:col-span-3 md:pl-4">
                <p className="text-base leading-relaxed text-zinc-600 sm:text-lg">
                  A collective of engineers, designers, cybersecurity professionals, marketers, and innovators working together.
                </p>
              </div>
            </div>

            <div className="my-auto flex items-center justify-center py-4">
              <div className="e26-story-diagram flex items-center justify-center">
                <img
                  src="/images/our-people.jpg"
                  alt="E26 Our People - Development, Design, Marketing, Cybersecurity & Innovation"
                  className="max-h-[42vh] w-auto object-contain mix-blend-multiply"
                />
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-zinc-100 pt-3 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              <span>08 / 10</span>
              <span>Scroll to continue →</span>
            </div>
          </div>
        </article>

        {/* 09: OUR VISION — MANGALURU TECH HUB */}
        <article className="e26-story-page flex h-full w-screen shrink-0 flex-col justify-between px-6 pb-6 pt-20 sm:px-10 sm:pt-24 lg:px-16">
          <div className="e26-page-content mx-auto flex h-full w-full max-w-7xl flex-col justify-between">
            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="mb-2 font-mono text-sm font-semibold uppercase tracking-widest text-emerald-600">
                  09 · The Future
                </p>
                <h2 className="font-heading text-3xl font-normal uppercase leading-[1.12] tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]">
                  BUILT IN MANGALURU. THINKING BEYOND BOUNDARIES.
                </h2>
              </div>
              <div className="md:col-span-4 md:pl-4">
                <div className="font-heading text-xl font-normal uppercase leading-snug tracking-tight text-zinc-950 sm:text-2xl lg:text-[1.75rem]">
                  <p>NURTURING TALENT.</p>
                  <p>BUILDING A TECH HUB.</p>
                </div>
              </div>
              <div className="md:col-span-3 md:pl-4">
                <p className="text-base leading-relaxed text-zinc-600 sm:text-lg">
                  We started here. We&apos;re building the future from here — contributing to Mangaluru&apos;s evolution as a recognised technology hub.
                </p>
              </div>
            </div>

            <div className="my-auto flex items-center justify-center py-4">
              <div className="e26-story-diagram relative flex items-center justify-center">
                <div className="relative flex h-[46vh] w-[46vh] max-w-[420px] items-center justify-center sm:h-[50vh] sm:w-[50vh] sm:max-w-[480px]">
                  {/* Frameless Floating Globe */}
                  <motion.img
                    src="/images/mangaluru-hub.jpg"
                    alt="E26 Global Client Presence — India, Dubai, Qatar, Bahrain, Saudi Arabia, Australia"
                    animate={{ y: [0, -10, 0], scale: [1, 1.03, 1], rotate: [0, 2.5, 0, -2.5, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                    style={{
                      maskImage: 'radial-gradient(circle, black 52%, transparent 70%)',
                      WebkitMaskImage: 'radial-gradient(circle, black 52%, transparent 70%)',
                    }}
                    className="h-full w-full object-cover mix-blend-multiply"
                  />

                  {/* Highlighted Client Region Pins */}
                  {[
                    { name: 'India', pos: 'bottom-[46%] left-[55%]', delay: 0, reverse: false },
                    { name: 'Dubai', pos: 'top-[44%] left-[45%]', delay: 0.15, reverse: false },
                    { name: 'Qatar', pos: 'top-[37%] left-[42%]', delay: 0.3, reverse: false },
                    { name: 'Bahrain', pos: 'top-[40%] right-[59%]', delay: 0.45, reverse: true },
                    { name: 'Saudi Arabia', pos: 'top-[48%] right-[61%]', delay: 0.6, reverse: true },
                    { name: 'Australia', pos: 'bottom-[28%] right-[9%]', delay: 0.75, reverse: false },
                  ].map((loc) => (
                    <motion.div
                      key={loc.name}
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: loc.delay }}
                      className={`absolute ${loc.pos} flex items-center gap-1.5 ${
                        loc.reverse ? 'flex-row-reverse' : ''
                      }`}
                    >
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600 ring-2 ring-white" />
                      </span>
                      <span className="rounded-full bg-white/90 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-zinc-900 shadow-sm backdrop-blur-sm">
                        {loc.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-zinc-100 pt-3 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              <span>09 / 10</span>
              <span>Scroll to continue →</span>
            </div>
          </div>
        </article>

        {/* 10: E26 — BUILD WHAT'S NEXT. */}
        <article className="e26-story-page relative flex h-full w-screen shrink-0 flex-col justify-between overflow-hidden px-6 pb-6 pt-20 sm:px-10 sm:pt-24 lg:px-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-emerald-400/20 via-teal-300/15 to-sky-400/20 blur-3xl" />

          <div className="e26-page-content relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col items-center justify-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-700">
              <Sparkles className="h-3.5 w-3.5" />
              <span>10 · What&apos;s Next</span>
            </div>

            <div className="e26-story-diagram relative mt-8 flex items-center justify-center">
              <div className="absolute h-36 w-36 animate-ping rounded-full border border-emerald-500/20 [animation-duration:3s]" />
              <div className="absolute h-32 w-32 rounded-3xl border border-emerald-500/30 bg-emerald-500/5" />
              <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-zinc-950 font-heading text-3xl font-bold text-white shadow-2xl ring-2 ring-emerald-500/30">
                E26
              </div>
            </div>

            <h2 className="mt-10 font-heading text-4xl font-bold uppercase tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
              E26 —{' '}
              <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-600 bg-clip-text text-transparent">
                BUILD WHAT&apos;S NEXT
              </span>
              <span className="text-emerald-500">.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base">
              From Mangaluru to the world — let&apos;s engineer your next digital product, AI workflow, or enterprise platform.
            </p>

            <button
              type="button"
              onClick={openContact}
              className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-zinc-950 px-9 py-4 text-sm font-semibold text-white shadow-xl transition hover:scale-105 hover:bg-emerald-600 hover:shadow-emerald-500/25"
            >
              <span>Let&apos;s Build Together</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </article>
      </div>
    </section>
  );
};
