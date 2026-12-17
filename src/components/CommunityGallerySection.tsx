import React from 'react';
import { motion } from 'framer-motion';

interface GalleryItem {
  id: string;
  image: string;
  caption: string;
  spanClass: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'sprint-night',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
    caption: 'Weekend Product Sprints',
    spanClass: 'h-56 sm:h-64',
  },
  {
    id: 'code-review',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80',
    caption: 'Live Mentor Code Reviews',
    spanClass: 'h-56 sm:h-64',
  },
  {
    id: 'demo-day',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=80',
    caption: 'Cohort Demo Day',
    spanClass: 'h-56 sm:h-64',
  },
  {
    id: 'pair-programming',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
    caption: 'Pair Programming Labs',
    spanClass: 'h-56 sm:h-64',
  },
];

const TALL_FEATURE_ITEM = {
  id: 'studio-culture',
  image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
  caption: 'E26 Builder Studio Culture',
};

export const CommunityGallerySection: React.FC = () => {
  return (
    <section id="tech-community" className="relative z-10 py-20 text-white sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Inside the E26 Builder Community
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Late-night sprints, live architecture reviews, and moments that turn learners into lifelong collaborators.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {/* Left 2x2 Bento Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {GALLERY_ITEMS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 ${item.spanClass}`}
              >
                <img
                  src={item.image}
                  alt={item.caption}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                <span className="absolute bottom-3 left-4 translate-y-2 text-xs font-medium text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {item.caption}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Right Tall Feature Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="group relative h-72 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 lg:h-full"
          >
            <img
              src={TALL_FEATURE_ITEM.image}
              alt={TALL_FEATURE_ITEM.caption}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
            <span className="absolute bottom-4 left-5 translate-y-2 text-sm font-medium text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              {TALL_FEATURE_ITEM.caption}
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
