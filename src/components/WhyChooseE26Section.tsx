import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  Layers,
  Zap,
  Search,
  Smartphone,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react';

interface WhyCard {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const WHY_CARDS: WhyCard[] = [
  {
    id: 'ai-integrated',
    title: 'AI-Integrated Systems',
    description:
      'Every solution uses practical AI—from 24/7 WhatsApp sales concierges to automated business workflows.',
    icon: Cpu,
  },
  {
    id: 'project-first',
    title: 'Project-First Execution',
    description:
      '50+ live builds across India, UAE, Australia, and the Gulf—engineered for real-world scale from day one.',
    icon: Layers,
  },
  {
    id: 'edge-speed',
    title: '180ms Edge Performance',
    description:
      'Sub-second React and modern web architectures built for instant load times and seamless user experiences.',
    icon: Zap,
  },
  {
    id: 'technical-seo',
    title: 'Technical SEO Baked In',
    description:
      'Clean semantic markup, structured metadata, and Core Web Vitals optimization included in every launch.',
    icon: Search,
  },
  {
    id: 'mobile-apps',
    title: '99.9% Crash-Free Mobile',
    description:
      'Production Android and cross-platform apps with real-time API sync and Play Store reliability.',
    icon: Smartphone,
  },
  {
    id: 'roi-focused',
    title: '320% ROI-Focused Builds',
    description:
      'Conversion-driven interfaces and booking flows designed to turn visitors into verified leads.',
    icon: TrendingUp,
  },
  {
    id: 'dedicated-support',
    title: 'Dedicated Partner Support',
    description:
      'Direct collaboration with our engineering team, rapid iterations, and long-term scaling support.',
    icon: ShieldCheck,
  },
];

export const WhyChooseE26Section: React.FC = () => {
  const [startIndex, setStartIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % WHY_CARDS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const spacing = 28;
    const repulsionRadius = 110;
    const repulsionStrength = 18;
    const mouse = { x: -9999, y: -9999 };

    interface Dot {
      baseX: number;
      baseY: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
    }

    let dots: Dot[] = [];

    const initDots = () => {
      const rect = section.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      dots = [];
      for (let x = spacing / 2; x < canvas.width; x += spacing) {
        for (let y = spacing / 2; y < canvas.height; y += spacing) {
          dots.push({ baseX: x, baseY: y, x, y, vx: 0, vy: 0 });
        }
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
      } else {
        mouse.x = -9999;
        mouse.y = -9999;
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        const dx = dot.x - mouse.x;
        const dy = dot.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < repulsionRadius && dist > 0) {
          const force = (1 - dist / repulsionRadius) * repulsionStrength;
          const angle = Math.atan2(dy, dx);
          dot.vx += Math.cos(angle) * force * 0.18;
          dot.vy += Math.sin(angle) * force * 0.18;
        }

        // Spring back to base position
        dot.vx += (dot.baseX - dot.x) * 0.08;
        dot.vy += (dot.baseY - dot.y) * 0.08;
        dot.vx *= 0.82;
        dot.vy *= 0.82;

        dot.x += dot.vx;
        dot.y += dot.vy;

        const highlight = dist < repulsionRadius ? 1 - dist / repulsionRadius : 0;
        const radius = 1.1 + highlight * 1.1;
        const alpha = 0.12 + highlight * 0.45;

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    initDots();
    animate();

    const resizeObserver = new ResizeObserver(() => initDots());
    resizeObserver.observe(section);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const visibleCards = [
    WHY_CARDS[startIndex % WHY_CARDS.length],
    WHY_CARDS[(startIndex + 1) % WHY_CARDS.length],
    WHY_CARDS[(startIndex + 2) % WHY_CARDS.length],
  ];

  const cardTransforms = [
    'lg:-rotate-6 lg:translate-y-6',
    'lg:rotate-0 lg:-translate-y-2 z-10',
    'lg:rotate-6 lg:translate-y-6',
  ];

  return (
    <section
      ref={sectionRef}
      id="why-e26"
      className="relative overflow-hidden bg-[#0a0a0c] py-20 text-white sm:py-28"
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Why Choose E26 Media?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            E26 Media is a full-stack software, web, and AI engineering partner built to help
            ambitious businesses launch faster, rank higher, and scale with confidence.
          </p>
        </div>

        {/* 3-Card Fan / Arc Display */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-center lg:gap-8">
          {visibleCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div key={`${card.id}-${startIndex}`} className={cardTransforms[idx]}>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="relative rounded-3xl border border-white/10 bg-[#141418]/90 p-7 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:border-emerald-400/40 sm:p-8"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-emerald-400">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="font-heading text-2xl font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-zinc-400">
                    {card.description}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Subtle Indicator Dots */}
        <div className="mt-12 flex items-center justify-center gap-2">
          {WHY_CARDS.map((card, idx) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setStartIndex(idx)}
              aria-label={`Show ${card.title}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === startIndex
                  ? 'w-6 bg-emerald-400'
                  : 'w-1.5 bg-zinc-700 hover:bg-zinc-500'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
