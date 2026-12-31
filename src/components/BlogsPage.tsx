import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, Calendar, Clock } from 'lucide-react';

type BlogCategory = 'All' | 'Tech' | 'Engineering' | 'AI & Automation' | 'SEO & Growth' | 'Design' | 'Careers';

interface BlogPost {
  id: string;
  category: Exclude<BlogCategory, 'All'>;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  content: string[];
}

const CATEGORIES: BlogCategory[] = [
  'All',
  'Tech',
  'Engineering',
  'AI & Automation',
  'SEO & Growth',
  'Design',
  'Careers',
];

const BLOG_POSTS: BlogPost[] = [
  {
    id: 'sub-200ms-web-architecture',
    category: 'Tech',
    date: 'Dec 12, 2026',
    readTime: '5 min read',
    title: 'How E26 Media Engineers Sub-200ms Web Platforms Without Bloat',
    excerpt:
      'Why we ditched heavy templates for clean React, edge caching, and lean bundle splitting across client builds.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    content: [
      'Speed is not a nice-to-have feature—it directly governs bounce rate, conversion, and search visibility. At E26 Media, every client platform starts with a strict performance budget.',
      'By eliminating bloated third-party page builders and shipping clean React + Vite architectures with route-level code splitting, we consistently hit sub-200ms edge response times.',
      'The result: higher Core Web Vitals scores, lower acquisition costs, and interfaces that feel instantaneous on both desktop and mobile.',
    ],
  },
  {
    id: 'whatsapp-ai-concierge',
    category: 'AI & Automation',
    date: 'Dec 04, 2026',
    readTime: '4 min read',
    title: '24/7 WhatsApp AI Concierges: Turning Storefront Traffic Into Orders',
    excerpt:
      'How automated AI sales assistants qualify leads, answer product questions, and close orders while your team sleeps.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
    content: [
      'Modern buyers expect instant answers. Waiting 6 hours for a manual reply means losing the sale to a faster competitor.',
      'For e-commerce brands like Floriva Gifts in Australia, integrating an AI-powered WhatsApp concierge bridged the gap between browsing and checkout.',
      'With structured product catalogs, automated order tracking, and human handoff when needed, businesses capture 24/7 revenue without scaling support headcount.',
    ],
  },
  {
    id: 'technical-seo-day-one',
    category: 'SEO & Growth',
    date: 'Nov 26, 2026',
    readTime: '6 min read',
    title: 'Technical SEO Baked In From Day One: Ranking #1 in Local & Global Search',
    excerpt:
      'Clean semantic HTML, structured schema, and fast edge delivery—how we helped service platforms achieve +140% inbound leads.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    content: [
      'Most agencies treat SEO as an afterthought—bolting on plugins after a slow website is already launched.',
      'At E26 Media, technical SEO is part of the engineering blueprint: semantic headings, clean URL structures, OpenGraph metadata, and zero layout shift.',
      'When CleanPro and Abrar Caterers launched on clean React architectures, their organic visibility and inbound lead conversion surged from day one.',
    ],
  },
  {
    id: 'pos-erp-retail-speed',
    category: 'Engineering',
    date: 'Nov 18, 2026',
    readTime: '5 min read',
    title: 'Replacing Spreadsheets With Real-Time POS & Inventory Sync',
    excerpt:
      'Inside the architecture of a 3.2x faster retail checkout engine built for multi-branch supermarkets.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80',
    content: [
      'Manual spreadsheets break down the moment a retail business scales beyond a single counter.',
      'Our custom POS and ERP systems synchronize billing, barcode scanning, and warehouse stock in real time—eliminating checkout lag and inventory discrepancies.',
    ],
  },
  {
    id: 'high-converting-ui-systems',
    category: 'Design',
    date: 'Nov 09, 2026',
    readTime: '4 min read',
    title: 'Designing Interfaces That Convert: Clarity Over Visual Noise',
    excerpt:
      'Why disciplined typography, clear visual hierarchy, and frictionless CTAs outperform cluttered landing pages.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
    content: [
      'Great design is invisible—it guides the user effortlessly toward taking action.',
      'Every pixel in an E26 Media build serves a purpose: reducing cognitive load, building immediate trust, and making the next step unmistakable.',
    ],
  },
  {
    id: 'mobile-app-reliability',
    category: 'Engineering',
    date: 'Oct 28, 2026',
    readTime: '5 min read',
    title: 'Engineering 99.9% Crash-Free Mobile Apps for Daily Users',
    excerpt:
      'Lessons from shipping production Android apps on Google Play with offline resilience and real-time API sync.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
    content: [
      'Daily-use mobile apps have zero margin for crashes or sluggish transitions.',
      'From strict state management to graceful offline fallbacks, here is how we engineer mobile experiences that users rely on every single day.',
    ],
  },
  {
    id: 'ai-native-engineering-careers',
    category: 'Careers',
    date: 'Oct 15, 2026',
    readTime: '5 min read',
    title: 'Why AI-Native Developers Are Replacing Traditional Junior Roles',
    excerpt:
      'How mastering system design, prompt workflows, and rapid prototyping sets E26 Tech School graduates apart.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
    content: [
      'The bar for entry-level engineering has shifted. Companies no longer hire developers just to write boilerplate.',
      'At E26 Tech School, learners build production-grade projects using AI-assisted workflows, Git reviews, and real deployment pipelines.',
    ],
  },
  {
    id: 'uae-digital-flagships',
    category: 'SEO & Growth',
    date: 'Oct 03, 2026',
    readTime: '4 min read',
    title: 'Building High-Trust B2B Digital Flagships for the UAE & Gulf Market',
    excerpt:
      'What enterprise buyers in Dubai, Sharjah, and Riyadh look for before initiating a B2B inquiry.',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
    content: [
      'In the Gulf market, your website is often your first handshake with enterprise decision-makers.',
      'For clients like Al Mirath UAE and Lamiya Alkhaleej, we paired refined visual authority with instant inquiry workflows.',
    ],
  },
  {
    id: 'automation-roi-320',
    category: 'AI & Automation',
    date: 'Sep 21, 2026',
    readTime: '5 min read',
    title: '320% ROI-Focused Systems: Connecting Leads, CRM & Billing',
    excerpt:
      'How end-to-end workflow automation eliminates manual follow-ups and accelerates revenue.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    content: [
      'Software should pay for itself. When lead capture, CRM updates, and invoicing talk to each other automatically, teams reclaim hours every day.',
      'We design connected systems that turn raw inbound traffic into measurable, repeatable revenue.',
    ],
  },
];

interface BlogsPageProps {
  initialCategory?: BlogCategory;
}

export const BlogsPage: React.FC<BlogsPageProps> = ({ initialCategory }) => {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>(() => {
    if (initialCategory) return initialCategory;
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('category') === 'tech') return 'Tech';
    return 'All';
  });
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#08080c] pb-24 pt-28 text-white sm:pt-32">
      {/* Top Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.28),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Blogs
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Short, clear, and practical insights on software engineering, AI workflows, SEO, design,
            and digital growth from E26 Media.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition sm:text-sm ${
                  isActive
                    ? 'border border-violet-400 bg-violet-600/20 text-white shadow-[0_0_20px_rgba(124,58,237,0.3)]'
                    : 'border border-white/10 bg-white/5 text-zinc-400 hover:border-white/25 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Blog Cards Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              onClick={() => setActivePost(post)}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#111118] transition hover:border-violet-500/50"
            >
              <div className="relative h-48 w-full overflow-hidden bg-zinc-900">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-md bg-black/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                  E26
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-zinc-200">
                    {post.category}
                  </span>
                  <span>{post.date}</span>
                </div>

                <h2 className="mt-3 line-clamp-2 font-heading text-lg font-semibold leading-snug text-white transition group-hover:text-violet-300">
                  {post.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                  {post.excerpt}
                </p>

                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 transition group-hover:text-white">
                  <span>Read Full Blog</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Full Blog Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setActivePost(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#12121a] p-6 text-white shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close article"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-zinc-300 transition hover:bg-white hover:text-zinc-950"
              >
                <X className="h-4 w-4" />
              </button>

              <img
                src={activePost.image}
                alt={activePost.title}
                className="h-56 w-full rounded-2xl object-cover"
              />

              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-zinc-400">
                <span className="rounded-full border border-violet-500/40 bg-violet-500/10 px-3 py-0.5 text-violet-300">
                  {activePost.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {activePost.date}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {activePost.readTime}
                </span>
              </div>

              <h2 className="mt-4 font-heading text-2xl font-bold leading-tight text-white sm:text-3xl">
                {activePost.title}
              </h2>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {activePost.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
