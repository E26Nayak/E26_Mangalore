import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, MotionValue, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Grid, X } from 'lucide-react';

export interface ProjectData {
  id: string;
  brand: string;
  brandTag: string;
  topHook: string;
  headlineBefore: string;
  highlightText: string;
  highlightColor: string;
  headlineAfter: string;
  image: string;
  fallbackImage: string;
  liveUrl: string;
}

export const PROJECTS: ProjectData[] = [
  {
    id: 'adv-thajuddin',
    brand: 'Adv. Thajuddin',
    brandTag: 'Personal Portfolio · Legal',
    topHook: 'Bespoke Legal Portfolio Crafted for Authority, Trust & Client Consultation.',
    headlineBefore: 'Designing a Distinguished',
    highlightText: 'Legal Presence',
    highlightColor: 'bg-zinc-200 text-zinc-950',
    headlineAfter: 'Built on Justice, Integrity & Commitment.',
    image: '/images/work_thajuddin.jpg',
    fallbackImage: '/images/work_thajuddin.jpg',
    liveUrl: '#',
  },
  {
    id: 'mabcs',
    brand: 'MABCS',
    brandTag: 'Building Maintenance & Rope Access',
    topHook: 'Professional Building Cleaning, Rope Access & Technical Maintenance Solutions.',
    headlineBefore: 'Elevating Cleanliness &',
    highlightText: 'Preserving Excellence',
    highlightColor: 'bg-orange-500 text-white',
    headlineAfter: 'With Instant Quote & Service Booking.',
    image: '/images/work_mabcs.jpg',
    fallbackImage: '/images/work_mabcs.jpg',
    liveUrl: '#',
  },
  {
    id: 'e26-batch-manager',
    brand: 'E26 Batch Manager',
    brandTag: 'SaaS · Internship Operations',
    topHook: 'Every Batch, Student & Certificate Managed in One Calm, Unified Platform.',
    headlineBefore: 'Streamlining Operations With',
    highlightText: 'Zero Guesswork',
    highlightColor: 'bg-indigo-500 text-white',
    headlineAfter: 'For Batches, Fees & Attendance.',
    image: '/images/work_batch_manager.jpg',
    fallbackImage: '/images/work_batch_manager.jpg',
    liveUrl: '#',
  },
  {
    id: 'restaurantos',
    brand: 'RestaurantOS',
    brandTag: 'Hospitality · POS & Operations',
    topHook: 'Orders, Kitchen, Staff, Inventory, Billing & Reports in One Place.',
    headlineBefore: 'Run Your Restaurant &',
    highlightText: 'Grow Every Outlet',
    highlightColor: 'bg-rose-700 text-white',
    headlineAfter: 'From One Unified System.',
    image: '/images/work_restaurantos.jpg',
    fallbackImage: '/images/work_restaurantos.jpg',
    liveUrl: '#',
  },
  {
    id: 'lamiya-alkhaleej',
    brand: 'Lamiya Alkhaleej',
    brandTag: 'Corporate & Trading',
    topHook: 'Enterprise Digital Presence Built for Regional Scale & High-Trust B2B Inquiries.',
    headlineBefore: 'Elevating Gulf Commerce With',
    highlightText: '180ms Speed',
    highlightColor: 'bg-emerald-500 text-zinc-950',
    headlineAfter: '& Seamless B2B Discovery.',
    image: '/images/work_lamiya.png',
    fallbackImage: '/images/work_lamiya.png',
    liveUrl: 'https://www.lamiyaalkhaleej.com/',
  },
  {
    id: 'abrar-caterers',
    brand: 'Abrar Caterers',
    brandTag: 'Hospitality & Events',
    topHook: 'High-Converting Event & Catering Showcase With Instant Inquiry Workflows.',
    headlineBefore: 'Turning Event Searches Into',
    highlightText: '+140% Leads',
    highlightColor: 'bg-amber-400 text-zinc-950',
    headlineAfter: 'With Instant Booking Flows.',
    image: '/images/work_abrar.png',
    fallbackImage: '/images/work_abrar.png',
    liveUrl: 'https://www.abrarcaterers.com/',
  },
  {
    id: 'floriva',
    brand: 'Floriva Gifts',
    brandTag: 'Ecommerce + AI',
    topHook: 'One Australia Storefront. One WhatsApp AI Concierge. Zero Missed Orders.',
    headlineBefore: 'How Floriva Automated',
    highlightText: '24/7 AI Sales',
    highlightColor: 'bg-rose-500 text-white',
    headlineAfter: 'Across Australia & WhatsApp.',
    image: '/images/work_floriva.jpg',
    fallbackImage: '/images/work_floriva.jpg',
    liveUrl: 'https://florivagifts.com/country/australia',
  },
  {
    id: 'tawakkal',
    brand: 'Tawakkal Muslim',
    brandTag: 'Android · Google Play',
    topHook: 'Built for Daily Reliability. API-Synced. Live on Google Play Store.',
    headlineBefore: 'Engineering Mobile Apps With',
    highlightText: '99.9%',
    highlightColor: 'bg-sky-400 text-zinc-950',
    headlineAfter: 'Crash-Free Daily Performance.',
    image: '/images/work_tawakkal.jpg',
    fallbackImage: '/images/work_tawakkal.jpg',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.tawakkalmuslim',
  },
  {
    id: 'brightleaf',
    brand: 'Brightleaf',
    brandTag: 'Brand & Web Platform',
    topHook: 'Modern Digital Architecture Designed for Clarity, Speed & Conversion.',
    headlineBefore: 'Crafting High-Impact',
    highlightText: 'Digital Experiences',
    highlightColor: 'bg-lime-400 text-zinc-950',
    headlineAfter: 'That Scale Effortlessly.',
    image: '/images/work_brightleaf.png',
    fallbackImage: '/images/work_brightleaf.png',
    liveUrl: 'https://brightleaf.com/',
  },
  {
    id: 'almirath',
    brand: 'Al Mirath UAE',
    brandTag: 'UAE Enterprise',
    topHook: 'Tailored Digital Flagship Built for the UAE Market With Precision & Performance.',
    headlineBefore: 'Delivering UAE-Ready',
    highlightText: '320% ROI',
    highlightColor: 'bg-green-500 text-zinc-950',
    headlineAfter: 'Focused Web Systems.',
    image: 'https://image.thum.io/get/width/1200/crop/800/https://www.almirath.ae/',
    fallbackImage: '/images/projects.jpg',
    liveUrl: 'https://www.almirath.ae/',
  },
  {
    id: 'cleanpro',
    brand: 'CleanPro',
    brandTag: 'Web + SEO',
    topHook: 'Clean React Architecture. Technical SEO Baked In. Verified Leads From Day One.',
    headlineBefore: 'How CleanPro Achieved',
    highlightText: 'Rank #1',
    highlightColor: 'bg-violet-400 text-zinc-950',
    headlineAfter: 'With Instant Service Booking.',
    image: '/images/work_cleanpro.png',
    fallbackImage: '/images/work_cleanpro.png',
    liveUrl: 'https://cleanpro-seven.vercel.app/',
  },
];

interface StackedCardProps {
  card: ProjectData;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onExploreClick: () => void;
  imageFit?: 'cover' | 'contain';
}

const StackedCard: React.FC<StackedCardProps> = ({
  card,
  index,
  total,
  progress,
  onExploreClick,
  imageFit = 'cover',
}) => {
  const start = index / total;
  const end = Math.min(1, (index + 1.2) / total);
  const scale = useTransform(progress, [start, end], [1, 0.93]);
  const dimOpacity = useTransform(progress, [start, end], [0, 0.25]);

  return (
    <div
      className="sticky top-[5.5vh] flex w-full items-center justify-center py-2"
      style={{ zIndex: 10 + index }}
    >
      <motion.div
        style={{ scale }}
        className="relative flex h-[82vh] min-h-[540px] max-h-[820px] w-full max-w-[96vw] flex-col overflow-hidden rounded-[26px] bg-zinc-950 text-white sm:max-w-[94vw]"
      >
        <img
          src={card.image}
          alt={`${card.brand} case study`}
          onError={(e) => {
            const target = e.currentTarget;
            if (target.src !== window.location.origin + card.fallbackImage) {
              target.src = card.fallbackImage;
            }
          }}
          className={`absolute inset-0 h-full w-full ${
            imageFit === 'contain' ? 'object-fill' : 'object-cover object-top'
          }`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

        {/* Top Frosted Header Strip inside Card */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-black/30 px-6 py-4 backdrop-blur-md sm:px-10">
          <div className="flex items-center gap-3">
            <span className="font-heading text-lg font-bold tracking-tight text-white sm:text-xl">
              {card.brand}
            </span>
            <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-200">
              {card.brandTag}
            </span>
          </div>

          <p className="max-w-xl text-xs font-medium text-zinc-200 sm:text-sm">
            {card.topHook}
          </p>
        </div>

        {/* Main Card Body */}
        <div className="relative z-20 flex min-h-0 flex-1 flex-col justify-end p-6 sm:p-12">
          {/* Bottom Bar inside Card */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span className="font-mono text-xs text-zinc-400">
              0{index + 1} / 0{total} · E26 MEDIA CASE STUDY
            </span>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                <Grid className="h-3.5 w-3.5" />
                Explore Projects ({total})
              </button>
            </div>
          </div>
        </div>

        {/* Subtle Darkening Overlay When Subsequent Card Stacks Over This Card */}
        <motion.div
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 z-30 bg-black"
        />
      </motion.div>
    </div>
  );
};

interface FeaturedWorkStackSectionProps {
  darkBg?: boolean;
  extraProjects?: ProjectData[];
  heading?: string;
  subheading?: React.ReactNode;
  imageFit?: 'cover' | 'contain';
}

export const FeaturedWorkStackSection: React.FC<FeaturedWorkStackSectionProps> = ({
  darkBg = false,
  extraProjects = [],
  heading = "Software You'll Notice",
  subheading = (
    <>
      Interfaces that convert. Code that stays fast.
      <br />
      Systems that move your business forward.
    </>
  ),
  imageFit = 'cover',
}) => {
  const allProjects = [...extraProjects, ...PROJECTS];
  const containerRef = useRef<HTMLDivElement>(null);
  const [showAllModal, setShowAllModal] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="featured-work"
      ref={containerRef}
      className={`relative pb-12 pt-6 transition-colors duration-200 sm:pt-8 ${
        darkBg ? 'bg-black' : 'bg-white'
      }`}
    >
      {/* Clean Centered Section Header */}
      <div className="mx-auto mb-8 max-w-4xl px-6 text-center sm:mb-10">
        <h2
          className={`font-heading text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl ${
            darkBg ? 'text-white' : 'text-zinc-950'
          }`}
        >
          {heading}
        </h2>
        <p
          className={`mx-auto mt-3 max-w-2xl text-base leading-relaxed sm:text-lg lg:text-xl ${
            darkBg ? 'text-zinc-400' : 'text-zinc-600'
          }`}
        >
          {subheading}
        </p>
      </div>

      {/* Stacking Cards Scroll Track */}
      <div className="mx-auto flex flex-col gap-12 px-2 sm:gap-16 sm:px-4">
        {allProjects.map((card, idx) => (
          <StackedCard
            key={card.id}
            card={card}
            index={idx}
            total={allProjects.length}
            progress={scrollYProgress}
            onExploreClick={() => setShowAllModal(true)}
            imageFit={imageFit}
          />
        ))}
      </div>

      {/* Explore All Projects Modal */}
      <AnimatePresence>
        {showAllModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setShowAllModal(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-3xl border border-zinc-800 bg-zinc-950 p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between border-b border-zinc-800 pb-4">
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                    All Featured Projects
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    Explore all {allProjects.length} live client builds by E26 Media.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllModal(false)}
                  aria-label="Close modal"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-300 transition hover:bg-white hover:text-zinc-950"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {allProjects.map((project) => (
                  <div
                    key={project.id}
                    className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 transition hover:border-zinc-600"
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-zinc-900">
                      <img
                        src={project.image}
                        alt={`${project.brand} preview`}
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (target.src !== window.location.origin + project.fallbackImage) {
                            target.src = project.fallbackImage;
                          }
                        }}
                        className={`h-full w-full ${
                          imageFit === 'contain' ? 'object-contain object-center' : 'object-cover object-top'
                        } transition duration-300 group-hover:scale-105`}
                      />
                      <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-200 backdrop-blur">
                        {project.brandTag}
                      </span>
                    </div>

                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-heading text-lg font-semibold text-white">
                          {project.brand}
                        </h4>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-zinc-700 px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition hover:border-green-400 hover:bg-green-500 hover:text-zinc-950"
                        >
                          Live <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs text-zinc-400">
                        {project.topHook}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
