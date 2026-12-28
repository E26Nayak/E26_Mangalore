import React, { useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ReadyToScaleSectionProps {
  onActiveChange?: (isActive: boolean) => void;
}

const CAPABILITIES_ROW_1 = [
  'Website Development',
  'Custom Software & ERP',
  'Mobile App Development',
  'AI & Automation',
];

const CAPABILITIES_ROW_2 = [
  'Cloud Solutions',
  'UI/UX Engineering',
  'SEO & Digital Marketing',
  'IT Consulting',
];

export const ReadyToScaleSection: React.FC<ReadyToScaleSectionProps> = ({
  onActiveChange,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isLight, setIsLight] = useState(false);

  useLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // Hide Navbar and make surrounding viewport full black only once this section fills the screen
      ScrollTrigger.create({
        trigger: el,
        start: 'top 8%',
        end: 'bottom 95%',
        onEnter: () => {
          setIsLight(false);
          onActiveChange?.(true);
        },
        onLeaveBack: () => {
          setIsLight(false);
          onActiveChange?.(false);
        },
        onEnterBack: () => {
          setIsLight(false);
          onActiveChange?.(true);
        },
        onLeave: () => {
          setIsLight(true);
          onActiveChange?.(false);
        },
      });

      // Card-stacking rise transition over the previous sticky card
      gsap.fromTo(
        el,
        { scale: 0.96 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [onActiveChange]);

  return (
    <section
      ref={sectionRef}
      id="ready-to-scale"
      className={`relative z-30 -mt-[100vh] flex min-h-screen w-full items-center justify-center overflow-hidden rounded-t-[2rem] px-6 py-24 transition-colors duration-300 sm:py-32 ${
        isLight
          ? 'bg-white text-zinc-950 shadow-[0_-30px_70px_rgba(0,0,0,0.08)]'
          : 'bg-black text-white shadow-[0_-30px_70px_rgba(0,0,0,0.55)]'
      }`}
    >
      {/* Subtle E26 Emerald Ambient Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-600/10 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        <h2
          className={`font-heading text-4xl font-semibold tracking-tight transition-colors duration-300 sm:text-5xl lg:text-6xl ${
            isLight ? 'text-zinc-950' : 'text-white'
          }`}
        >
          Ready to Build &amp; Scale?
        </h2>

        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed transition-colors duration-300 sm:text-lg lg:text-xl ${
            isLight ? 'text-zinc-600' : 'text-zinc-400'
          }`}
        >
          Let&apos;s engineer fast websites, custom software, mobile apps, and AI systems that drive measurable business growth. Your next digital leap starts here.
        </p>

        {/* Pipe-separated E26 Media Capabilities */}
        <div
          className={`mt-10 space-y-3 font-sans text-sm tracking-wide transition-colors duration-300 sm:text-base lg:text-lg ${
            isLight ? 'text-zinc-700' : 'text-zinc-200'
          }`}
        >
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {CAPABILITIES_ROW_1.map((item, idx) => (
              <React.Fragment key={item}>
                <span className={`transition-colors ${isLight ? 'hover:text-green-600' : 'hover:text-green-400'}`}>
                  {item}
                </span>
                {idx < CAPABILITIES_ROW_1.length - 1 && (
                  <span className={isLight ? 'text-zinc-300' : 'text-zinc-600'} aria-hidden="true">
                    |
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {CAPABILITIES_ROW_2.map((item, idx) => (
              <React.Fragment key={item}>
                <span className={`transition-colors ${isLight ? 'hover:text-green-600' : 'hover:text-green-400'}`}>
                  {item}
                </span>
                {idx < CAPABILITIES_ROW_2.length - 1 && (
                  <span className={isLight ? 'text-zinc-300' : 'text-zinc-600'} aria-hidden="true">
                    |
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Crisp Minimal Outlined Action Button */}
        <div className="mt-11">
          <a
            href="#featured-work"
            className={`group inline-flex items-center gap-3 border bg-transparent px-7 py-3.5 text-base font-medium tracking-wide transition-all duration-300 ${
              isLight
                ? 'border-zinc-900/60 text-zinc-950 hover:border-green-600 hover:bg-green-600 hover:text-white'
                : 'border-white/60 text-white hover:border-green-400 hover:bg-green-500 hover:text-zinc-950'
            }`}
          >
            <span>Explore Our Builds</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </motion.div>
    </section>
  );
};
