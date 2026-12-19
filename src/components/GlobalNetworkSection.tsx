import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, MapPin, Sparkles } from 'lucide-react';

interface HubNode {
  id: string;
  city: string;
  country: string;
  learners: string;
  focus: string;
  x: number;
  y: number;
}

const HUBS: HubNode[] = [
  {
    id: 'india',
    city: 'Mangaluru & Bengaluru',
    country: 'India',
    learners: '320+ Builders',
    focus: 'Full-Stack, AI & Product Engineering',
    x: 68,
    y: 52,
  },
  {
    id: 'uae',
    city: 'Dubai & Sharjah',
    country: 'UAE',
    learners: '95+ Builders',
    focus: 'Enterprise Web & E-Commerce Systems',
    x: 57,
    y: 46,
  },
  {
    id: 'ksa',
    city: 'Riyadh',
    country: 'Saudi Arabia',
    learners: '45+ Builders',
    focus: 'B2B Platforms & Cloud Automation',
    x: 53,
    y: 49,
  },
  {
    id: 'uk',
    city: 'London',
    country: 'United Kingdom',
    learners: '30+ Builders',
    focus: 'FinTech & Data Analytics',
    x: 45,
    y: 28,
  },
  {
    id: 'canada',
    city: 'Toronto',
    country: 'Canada',
    learners: '40+ Builders',
    focus: 'AI Workflows & SaaS',
    x: 24,
    y: 31,
  },
  {
    id: 'australia',
    city: 'Melbourne',
    country: 'Australia',
    learners: '35+ Builders',
    focus: 'E-Commerce & Mobile Apps',
    x: 82,
    y: 76,
  },
];

export const GlobalNetworkSection: React.FC = () => {
  const [activeHub, setActiveHub] = useState<HubNode>(HUBS[0]);

  return (
    <section id="tech-global" className="relative z-10 overflow-hidden py-24 text-white sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
              <Globe className="h-3.5 w-3.5" />
              Global Builder Network
            </span>
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Code Without Borders.
              <br />
              Cohorts Across Continents.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-zinc-400 lg:col-span-5 lg:text-base">
            From Mangaluru and Bengaluru to Dubai, Riyadh, London, Toronto, and Melbourne—E26 Tech
            School connects ambitious builders across time zones.
          </p>
        </div>

        {/* Interactive Connected Hub Canvas */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="relative h-[360px] overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d14]/90 p-6 sm:h-[420px] lg:col-span-8">
            {/* World Map / Earth Background */}
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg"
              alt="World map"
              className="pointer-events-none absolute inset-0 h-full w-full object-contain p-4 opacity-20 invert"
            />
            {/* Subtle Radar Rings */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20">
              <div className="h-64 w-64 rounded-full border border-violet-500/40" />
              <div className="absolute h-96 w-96 rounded-full border border-violet-500/25" />
              <div className="absolute h-[520px] w-[520px] rounded-full border border-violet-500/15" />
            </div>

            {/* Connecting SVG Lines from India Hub to Global Hubs */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {HUBS.slice(1).map((hub) => (
                <motion.path
                  key={hub.id}
                  d={`M ${HUBS[0].x} ${HUBS[0].y} L ${hub.x} ${hub.y}`}
                  stroke="#8b5cf6"
                  strokeWidth="0.35"
                  strokeDasharray="1.5 1.5"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 0.55 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                />
              ))}
            </svg>

            {/* Interactive Hub Pins */}
            {HUBS.map((hub) => {
              const isActive = activeHub.id === hub.id;
              return (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setActiveHub(hub)}
                  style={{ left: `${hub.x}%`, top: `${hub.y}%` }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                >
                  <span className="relative flex items-center justify-center">
                    {isActive && (
                      <span className="absolute h-8 w-8 animate-ping rounded-full bg-violet-500/40" />
                    )}
                    <span
                      className={`flex h-3.5 w-3.5 items-center justify-center rounded-full border transition ${
                        isActive
                          ? 'scale-125 border-white bg-violet-500 shadow-[0_0_16px_rgba(139,92,246,0.9)]'
                          : 'border-violet-400/60 bg-zinc-900 group-hover:scale-110 group-hover:bg-violet-500'
                      }`}
                    />
                  </span>
                  <span
                    className={`${
                      hub.id === 'uae' ? 'absolute bottom-full mb-1.5' : 'mt-1.5'
                    } block whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-md transition ${
                      isActive
                        ? 'border-violet-400/60 bg-violet-600/80 text-white'
                        : 'border-white/10 bg-black/60 text-zinc-300 group-hover:border-white/30'
                    }`}
                  >
                    {hub.country}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Hub Detail Panel */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#12121a] p-6 sm:p-8 lg:col-span-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-violet-400">
                <MapPin className="h-3.5 w-3.5" />
                Active Hub
              </div>
              <h3 className="mt-3 font-heading text-2xl font-bold text-white">
                {activeHub.city}
              </h3>
              <p className="text-sm text-zinc-400">{activeHub.country}</p>

              <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
                <div>
                  <p className="text-xs text-zinc-500">Community Size</p>
                  <p className="mt-0.5 font-heading text-lg font-semibold text-emerald-400">
                    {activeHub.learners}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Primary Focus</p>
                  <p className="mt-0.5 text-sm text-zinc-200">{activeHub.focus}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {HUBS.map((hub) => (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setActiveHub(hub)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    activeHub.id === hub.id
                      ? 'bg-violet-600 text-white'
                      : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {hub.country}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bold Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-20 text-center"
        >
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">
            <Sparkles className="h-3.5 w-3.5" />
            Ship Real Software
          </p>
          <h3 className="mt-3 font-heading text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Build Without{' '}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Borders.
            </span>
          </h3>
        </motion.div>
      </div>
    </section>
  );
};
