import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Sparkles, X } from 'lucide-react';

interface StoryItem {
  id: string;
  school: 'Tech School' | 'Design School' | 'Marketing School';
  title: string;
  student: string;
  thumbnail: string;
  videoUrl?: string;
  summary: string;
}

const SUCCESS_STORIES: StoryItem[] = [
  {
    id: 'story-1',
    school: 'Tech School',
    title: 'From Zero Code to Shipping Full-Stack Production Apps in 6 Months',
    student: 'Aarav & Team',
    thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    videoUrl: '/videos/story1.MP4',
    summary:
      'Built a complete React + Node.js inventory and billing platform during the E26 Tech School studio cohort.',
  },
  {
    id: 'story-2',
    school: 'Tech School',
    title: 'How Data Analytics Projects Helped Land a BI Analyst Role',
    student: 'Fathima N.',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    videoUrl: '/videos/story2.MP4',
    summary:
      'Turned raw e-commerce datasets into executive Power BI & Tableau dashboards with real-time KPI tracking.',
  },
  {
    id: 'story-3',
    school: 'Design School',
    title: 'Discovering Strategic UI/UX & Brand Systems at E26 Design School',
    student: 'Isham K.',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80',
    videoUrl: '/videos/story3.MP4',
    summary:
      'Designed end-to-end mobile and web design systems for live client startups.',
  },
  {
    id: 'story-4',
    school: 'Marketing School',
    title: 'Restarting a Career With Performance Marketing & AI Workflows',
    student: 'Majida Nasrin',
    thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
    videoUrl: '/videos/story4.MP4',
    summary:
      'Mastered GA4, Meta Ads, and SEO automation to drive measurable inbound growth for regional brands.',
  },
  {
    id: 'story-5',
    school: 'Tech School',
    title: 'Building 99.9% Crash-Free Mobile Apps With React Native & Expo',
    student: 'Rohan Kulkarni',
    thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
    videoUrl: '/videos/story5.MP4',
    summary:
      'Shipped a multi-screen mobile application with live API sync during the E26 studio internship.',
  },
];

export const SuccessStoryPage: React.FC = () => {
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#08080c] pb-24 pt-28 text-white sm:pt-32">
      {/* Top Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.28),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center"
        >
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Success Story
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            They studied across E26 Media&apos;s schools. Now they&apos;re building engineering,
            design, and growth careers across agencies, brands, and studios.
          </p>
        </motion.div>

        {/* Highlight Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15, ease: 'easeOut' }}
          className="mt-10 flex justify-start"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-zinc-200 backdrop-blur-md">
            <span>Read How E26 Became Part of Their Story</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-600 text-white">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
          </div>
        </motion.div>

        {/* Story / Video Cards Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {SUCCESS_STORIES.map((story, idx) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              onClick={() => setActiveStory(story)}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#111118] transition hover:border-violet-500/50"
            >
              <div className="relative h-44 w-full overflow-hidden bg-zinc-900">
                <video
                  src={`${story.videoUrl}#t=0.5`}
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-80 transition group-hover:bg-black/45 group-hover:opacity-100">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-zinc-950 shadow-lg transition group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>
                </div>
              </div>

              <div className="p-4">
                <span className="inline-block rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-zinc-300">
                  {story.school}
                </span>
                <h2 className="mt-2.5 line-clamp-2 font-heading text-sm font-semibold leading-snug text-white group-hover:text-violet-300">
                  {story.title}
                </h2>
                <p className="mt-3 text-xs text-zinc-500">{story.student}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Video / Story Modal */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setActiveStory(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#12121a] p-6 text-white shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                aria-label="Close story"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-zinc-300 transition hover:bg-white hover:text-zinc-950"
              >
                <X className="h-4 w-4" />
              </button>

              {activeStory.videoUrl ? (
                <video
                  src={activeStory.videoUrl}
                  controls
                  autoPlay
                  className="aspect-video w-full rounded-2xl bg-black"
                />
              ) : (
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-zinc-900">
                  <img
                    src={activeStory.thumbnail}
                    alt={activeStory.title}
                    className="h-full w-full object-cover opacity-70"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 p-4 text-center">
                    <Play className="h-12 w-12 text-violet-400" />
                    <p className="mt-2 text-xs text-zinc-300">
                      Video slot ready — share your video file/URL to attach here.
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-5">
                <span className="rounded-full border border-violet-500/40 bg-violet-500/10 px-3 py-0.5 text-xs text-violet-300">
                  {activeStory.school}
                </span>
                <h3 className="mt-3 font-heading text-xl font-bold text-white sm:text-2xl">
                  {activeStory.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-300">{activeStory.summary}</p>
                <p className="mt-3 text-xs font-medium text-zinc-500">— {activeStory.student}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gallery Section */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-8 flex flex-col gap-2"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-violet-400">
            Campus &amp; Community
          </span>
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
            Moments From E26 Media
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { src: '/images/academy/ai-lab.jpg', label: 'Workshop & Cohort Group' },
            { src: '/images/academy/mock-interview.jpg', label: 'Team Outing', pos: 'object-bottom' },
            { src: '/images/academy/mobile-build.jpg', label: 'Student Awards & Certificates', pos: 'object-bottom' },
            { src: '/images/academy/design-critique.jpg', label: 'Studio Team' },
            { src: '/images/academy/gallery-7.jpg', label: 'Keynote & Launch Event' },
            { src: '/images/academy/gallery-8.jpg', label: 'Office Celebration' },
            { src: '/images/academy/growth-sprint.jpg', label: 'AI & Prompt Engineering Workshop' },
            { src: '/images/academy/campus-demo.jpg', label: 'Company Profile Presentation' },
            { src: '/images/academy/gallery-9.jpg', label: 'Hands-On Seminar' },
            { src: '/images/academy/gallery-10.jpg', label: 'School Outreach Program' },
            { src: '/images/academy/gallery-11.jpg', label: 'E26 Media Creative Studio', pos: 'object-bottom' },
            { src: '/images/academy/gallery-12.jpg', label: 'Team Celebration' },
            { src: '/images/academy/gallery-13.jpg', label: 'Leadership & Strategy Meeting', pos: 'object-bottom' },
            { src: '/images/academy/gallery-14.jpg', label: 'Workshop Award & Kit' },
            { src: '/images/academy/gallery-15.jpg', label: 'E26 Media Workshop 2026' },
            { src: '/images/academy/gallery-16.jpg', label: 'AJIET AI & Prompt Workshop' },
            { src: '/images/academy/gallery-17.jpg', label: 'Certificate of Excellence', pos: 'object-center' },
            { src: '/images/academy/gallery-18.jpg', label: 'E26 Media Team', pos: 'object-bottom' },
            { src: '/images/academy/gallery-19.jpg', label: 'Placement Drive' },
            { src: '/images/academy/gallery-20.jpg', label: 'Hands-On Lab Mentoring' },
            { src: '/images/academy/gallery-21.jpg', label: 'Workshop Recognition' },
            { src: '/images/academy/gallery-22.jpg', label: 'AI & Prompt Engineering Panel' },
            { src: '/images/academy/gallery-23.jpg', label: 'AJIET Workshop Felicitation', pos: 'object-bottom' },
            { src: '/images/academy/gallery-24.jpg', label: 'AJIET Workshop Cohort', pos: 'object-bottom' },
            { src: '/images/academy/gallery-25.jpg', label: 'Campus Workshop & Certificates' },
            { src: '/images/academy/gallery-26.jpg', label: 'Bearys Institute Workshop Cohort' },
            { src: '/images/academy/gallery-27.jpg', label: 'E26 Academy Expo Booth', pos: 'object-bottom' },
          ].map((item, idx) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.08, ease: 'easeOut' }}
              whileHover={{ y: -4 }}
              className="group break-inside-avoid overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 transition-colors hover:border-violet-500/40"
            >
              <div className="w-full overflow-hidden">
                <img
                  src={item.src}
                  alt={item.label}
                  className={`block aspect-[4/3] w-full object-cover ${item.pos ?? 'object-top'} transition duration-500 group-hover:scale-105`}
                />
              </div>
              <div className="px-4 py-3 text-xs font-medium text-zinc-300">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
