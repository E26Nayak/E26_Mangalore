import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Mentor {
  id: string;
  name: string;
  role: string;
  image: string;
}

const MENTORS: Mentor[] = [
  {
    id: 'mentor-1',
    name: 'Aisha Rahman',
    role: 'Program Head of Full-Stack',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'mentor-2',
    name: 'Zaid Al-Mansoor',
    role: 'Lead AI & Cloud Architect',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'mentor-3',
    name: 'Meera Nair',
    role: 'Program Head of Data Analytics',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'mentor-4',
    name: 'Rohan Verma',
    role: 'Senior Mobile Engineer',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'mentor-5',
    name: 'Sana Siddiqui',
    role: 'Program Head of Python & AI',
    image: 'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?auto=format&fit=crop&w=600&q=80',
  },
];

export const MentorsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % MENTORS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const visibleMentors = [
    MENTORS[activeIndex % MENTORS.length],
    MENTORS[(activeIndex + 1) % MENTORS.length],
    MENTORS[(activeIndex + 2) % MENTORS.length],
  ];

  return (
    <section id="tech-mentors" className="relative z-10 py-20 text-white sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Your Mentors
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            You&apos;ll learn from people who&apos;ve built products, written code, and solved real problems.
          </p>
        </div>

        <div className="mt-14 grid items-center gap-6 md:grid-cols-3 md:gap-8">
          {visibleMentors.map((mentor, idx) => {
            const isCenter = idx === 1;
            return (
              <motion.div
                key={mentor.id}
                layout
                initial={{ opacity: 0, x: 60, scale: 0.9 }}
                animate={{
                  opacity: isCenter ? 1 : 0.85,
                  x: 0,
                  scale: isCenter ? 1.06 : 0.92,
                }}
                transition={{
                  layout: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative h-[390px] overflow-hidden rounded-2xl border bg-zinc-900 ${
                  isCenter
                    ? 'z-10 border-violet-400/60 shadow-[0_0_45px_rgba(124,92,255,0.32)]'
                    : 'border-white/10'
                }`}
              >
                <img
                  src={mentor.image}
                  alt={mentor.name}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2e1065] via-[#2e1065]/80 to-transparent px-5 pb-5 pt-16 text-center">
                  <h3 className="font-heading text-lg font-semibold text-white">
                    {mentor.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-violet-200">{mentor.role}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
