import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Globe,
  Layers,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import { motion, useInView, useScroll, useSpring } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

interface AboutPageProps {
  onBackHome: () => void;
  onNavigateContact: () => void;
  onNavigateCareers: () => void;
  onNavigateWork: () => void;
}

const VALUES = [
  {
    title: 'Craft Over Shortcuts',
    description:
      'We build for longevity — maintainable code, thoughtful UX, and documentation your team can rely on years after launch.',
    icon: Layers,
  },
  {
    title: 'Transparency Always',
    description:
      'Fixed scopes, weekly demos, and honest timelines. No surprise invoices or black-box delivery.',
    icon: ShieldCheck,
  },
  {
    title: 'Outcomes First',
    description:
      'Every feature ties back to a business goal — leads, efficiency, retention, or revenue.',
    icon: Target,
  },
  {
    title: 'Partnership Mindset',
    description:
      'We succeed when you succeed. Post-launch support and growth retainers keep momentum going.',
    icon: Rocket,
  },
];

const STATS = [
  { target: 100, suffix: '%', label: 'Client-Centric Approach' },
  { target: 24, suffix: '/7', label: 'Technical Support' },
  { target: 3, suffix: '+', label: 'Years of Innovation' },
];

const CountUpNumber: React.FC<{ target: number; suffix: string; duration?: number }> = ({
  target,
  suffix,
  duration = 1400,
}) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let startTime: number | null = null;
    let frameId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, duration]);

  return (
    <p ref={ref} className="font-heading text-4xl font-bold text-emerald-400 sm:text-5xl">
      {count}
      {suffix}
    </p>
  );
};

const CULTURE_POINTS = [
  'Collaborative studio environment — designers and developers work side by side',
  'Real client projects from day one, not bench time',
  'Continuous learning: courses, conferences, and internal knowledge shares',
  'Hybrid flexibility with a strong Mangalore headquarters culture',
];

const WHY_CHOOSE_US = [
  {
    title: 'Business-First Engineering',
    description:
      'Technology decisions tied to revenue, efficiency, and measurable outcomes — not buzzwords.',
    icon: Target,
  },
  {
    title: 'Premium Delivery Standards',
    description:
      'Clean code, performance budgets, and documentation your team can rely on long term.',
    icon: ShieldCheck,
  },
  {
    title: 'Full-Stack Capability',
    description:
      'Web, software, mobile, AI, cloud, and marketing under one accountable partner.',
    icon: Layers,
  },
  {
    title: 'Karnataka Roots, Global Reach',
    description:
      'Based in Mangalore with active delivery for Bangalore and clients across India and beyond.',
    icon: Globe,
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({
  onBackHome,
  onNavigateContact,
  onNavigateCareers,
  onNavigateWork,
}) => {
  const pageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.e26-ab-hero', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.to('.e26-ab-orb-a', {
        y: -18,
        x: 12,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.e26-ab-orb-b', {
        y: 16,
        x: -14,
        duration: 5.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.utils.toArray<HTMLElement>('.e26-ab-section').forEach((section) => {
        gsap.from(section, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-white bg-arch-grid pt-16 text-zinc-950">
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-16 z-40 h-0.5 origin-left bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600"
      />
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-zinc-200 px-5 pb-20 pt-14 sm:px-8 lg:px-12">
        <div className="e26-ab-orb-a pointer-events-none absolute -right-24 -top-20 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl" />
        <div className="e26-ab-orb-b pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="e26-ab-hero inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-4 py-1.5 text-xs font-semibold text-emerald-700 shadow-sm backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              About Us
            </span>

            <button
              type="button"
              onClick={onBackHome}
              className="e26-ab-hero inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Studio Home
            </button>
          </div>

          <div className="mx-auto mt-12 max-w-4xl text-center">
            <h1 className="e26-ab-hero font-heading text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
              Technology partners for{' '}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                ambitious businesses
              </span>{' '}
              in Karnataka
            </h1>
            <p className="e26-ab-hero mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              E26 Media Private Limited — Mangalore&apos;s premium technology studio for websites,
              software, mobile apps, AI, cloud, and digital growth.
            </p>
          </div>
        </div>
      </section>

      {/* 2. OUR STORY */}
      <section className="e26-ab-section px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-zinc-200 bg-white/90 p-8 shadow-sm backdrop-blur-sm sm:p-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
            Our Story
          </p>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Built in Mangalore. Trusted globally.
          </h2>
          <p className="text-base leading-relaxed text-zinc-600">
            What started as a focused web development studio has grown into a full-spectrum
            technology partner. Today we design and engineer websites, custom software, mobile
            applications, AI-powered automation, cloud infrastructure, and growth marketing for
            clients across India, the Middle East, Australia, and beyond.
          </p>
          <p className="text-base leading-relaxed text-zinc-600">
            Our team sits at the intersection of design, engineering, and business strategy. We
            don&apos;t just ship code — we align every sprint with outcomes that matter: more leads,
            faster operations, stronger brand trust, and technology that your team can actually use.
          </p>
          <p className="text-base leading-relaxed text-zinc-600">
            From Lamiya Alkhaleej and Abrar Caterers to Tawakkal Overseas and the Tawakkal Muslim
            app on Google Play, our portfolio reflects real businesses with real results — not
            template demos.
          </p>
        </div>
      </section>

      {/* 3. MISSION & VISION */}
      <section className="e26-ab-section border-y border-zinc-200/80 px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm sm:p-10"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
              <Compass className="h-3.5 w-3.5" />
              Mission
            </div>
            <p className="mt-5 text-lg leading-relaxed text-zinc-700">
              To engineer digital solutions that measurably accelerate our clients&apos; growth —
              pairing reliable delivery with premium design, clean architecture, and honest
              communication at every stage.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm sm:p-10"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-700">
              <Sparkles className="h-3.5 w-3.5" />
              Vision
            </div>
            <p className="mt-5 text-lg leading-relaxed text-zinc-700">
              To be Karnataka&apos;s most trusted technology partner for businesses transforming how
              they operate, sell, and scale in a digital-first economy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 4. VALUES */}
      <section className="e26-ab-section px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
              Values
            </p>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              What drives every project we ship
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                  className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm transition hover:border-emerald-300 hover:shadow-md"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-zinc-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. DARK STATS BAND */}
      <section className="e26-ab-section border-y border-zinc-800 bg-zinc-950 px-5 py-20 text-white sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-3">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="text-center"
            >
              <CountUpNumber target={stat.target} suffix={stat.suffix} />
              <p className="mt-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. CULTURE */}
      <section className="e26-ab-section px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="mx-auto max-w-3xl space-y-3 text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
              Culture
            </p>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Why people love working here
            </h2>
          </div>

          <ul className="mx-auto grid max-w-3xl gap-4">
            {CULTURE_POINTS.map((point) => (
              <motion.li
                key={point}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <span className="text-sm font-medium text-zinc-700">{point}</span>
              </motion.li>
            ))}
          </ul>

          <div className="text-center">
            <button
              type="button"
              onClick={onNavigateCareers}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              View open positions <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. WHY BUSINESSES CHOOSE E26 MEDIA */}
      <section className="e26-ab-section border-t border-zinc-200/80 px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Why businesses choose E26 Media
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition hover:border-emerald-300"
                >
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-zinc-800">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-zinc-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CTA SECTION */}
      <section className="e26-ab-section relative overflow-hidden border-t border-zinc-200 px-5 py-24 sm:px-8 lg:px-12">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-300/20 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-3xl space-y-6 text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl">
            Ready to work with E26 Media?
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
            Let&apos;s build innovative digital solutions that help your business grow faster and
            stay ahead of the competition.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={onNavigateContact}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              Get Free Consultation <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNavigateWork}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-8 py-3.5 text-sm font-semibold text-zinc-900 shadow-sm transition hover:bg-zinc-50"
            >
              View Our Work
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
