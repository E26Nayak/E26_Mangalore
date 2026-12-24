import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Palette, Figma, Video } from 'lucide-react';

interface DesignCourseItem {
  id: string;
  badge: string;
  title: string;
  leftBg: string;
  rightBg: string;
  dotColor: string;
  buttonBg: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
  overview: string[];
  learn: string[];
  roles: string[];
}

const DESIGN_COURSES: DesignCourseItem[] = [
  {
    id: 'graphic-design',
    badge: 'Online / Offline | 3M / 6M',
    title: 'Graphic Design',
    leftBg: 'bg-[#FF3B00]',
    rightBg: 'bg-[#FFF5F2]',
    dotColor: 'bg-[#FF3B00]',
    buttonBg: 'bg-[#7C3AED] hover:bg-[#6D28D9]',
    image: '/images/academy/course-graphic-design.jpg',
    icon: Palette,
    overview: [
      'Master visual communication, brand identity, typography, and layout systems through real-world studio briefs.',
      'By the end of the program, you will ship a complete brand identity and marketing design portfolio.',
    ],
    learn: [
      'Core design principles, grid & layout systems',
      'Typography, color theory & visual hierarchy',
      'Logo design & brand identity guidelines',
      'Social media, print & digital campaign assets',
      'AI-assisted ideation & rapid concepting',
      'Portfolio presentation & client handoff',
    ],
    roles: [
      'Graphic Designer',
      'Brand Identity Designer',
      'Visual Designer',
      'Social Media Designer',
      'Creative Studio Associate',
    ],
  },
  {
    id: 'ui-ux-design',
    badge: 'Online / Offline | 3M / 6M',
    title: 'UI/UX Design',
    leftBg: 'bg-[#A800FF]',
    rightBg: 'bg-[#FAF5FF]',
    dotColor: 'bg-[#A800FF]',
    buttonBg: 'bg-[#FF1744] hover:bg-[#E11D48]',
    image: '/images/academy/course-uiux-design.jpg',
    icon: Figma,
    overview: [
      'Learn research-driven product design—from user flows and wireframes to interactive Figma design systems.',
      'By the end of the course, you will deliver end-to-end web and mobile app case studies ready for hiring teams.',
    ],
    learn: [
      'User research, personas & journey mapping',
      'Information architecture & wireframing',
      'Figma auto-layout, components & design tokens',
      'Interactive prototyping & usability testing',
      'Responsive web & mobile UI patterns',
      'Developer handoff & portfolio case studies',
    ],
    roles: [
      'UI/UX Designer',
      'Product Designer',
      'Interaction Designer',
      'Design Systems Specialist',
      'UX Researcher',
    ],
  },
  {
    id: 'video-editing',
    badge: 'Online / Offline | 3M / 6M',
    title: 'Video Editing',
    leftBg: 'bg-[#FF1744]',
    rightBg: 'bg-[#FFF5F7]',
    dotColor: 'bg-[#FF1744]',
    buttonBg: 'bg-[#10B981] hover:bg-[#059669]',
    image: '/images/academy/course-video-editing.jpg',
    icon: Video,
    overview: [
      'Craft high-retention reels, brand films, and motion graphics using industry-standard editing and color grading workflows.',
      'By the end of the program, you will produce a commercial-grade showreel built for agencies and creator brands.',
    ],
    learn: [
      'Storytelling, pacing & narrative rhythm',
      'Premiere Pro / DaVinci Resolve editing workflows',
      'Color grading, LUTs & audio mastering',
      'Motion graphics, titles & kinetic typography',
      'Short-form reels & YouTube retention editing',
      'Showreel production & client delivery',
    ],
    roles: [
      'Video Editor',
      'Motion Graphics Artist',
      'Post-Production Specialist',
      'Reels & Content Editor',
      'Brand Film Editor',
    ],
  },
];

interface DesignCoursesSectionProps {
  onEnquire: (courseTitle: string) => void;
}

export const DesignCoursesSection: React.FC<DesignCoursesSectionProps> = ({ onEnquire }) => {
  return (
    <section id="design-courses" className="bg-white py-20 text-zinc-900 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="font-heading text-5xl font-semibold leading-[1.06] tracking-tight text-zinc-950 sm:text-6xl lg:text-7xl"
        >
          Let&apos;s Find the Right
          <br />
          <span className="font-serif italic font-normal text-violet-600">Course</span> for You
        </motion.h2>

        {/* 3 Split-Panel Course Cards */}
        <div className="mt-12 space-y-8">
          {DESIGN_COURSES.map((course, idx) => {
            const Icon = course.icon;
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`grid overflow-hidden rounded-3xl border border-zinc-200/80 shadow-sm lg:grid-cols-12 ${course.rightBg}`}
              >
                {/* Left Vibrant Poster Panel */}
                <div
                  className={`group relative flex min-h-[280px] flex-col justify-between overflow-hidden p-7 text-white lg:col-span-5 ${course.leftBg}`}
                >
                  <img
                    src={course.image}
                    alt={course.title}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/55" />

                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <span className="rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-zinc-900 shadow-sm">
                      {course.badge}
                    </span>
                    <h3 className="text-right font-heading text-2xl font-semibold leading-tight text-white drop-shadow sm:text-3xl">
                      {course.title}
                    </h3>
                  </div>

                  <div className="relative z-10 mt-auto flex items-end justify-between pt-8">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 shadow-lg backdrop-blur-md">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>

                {/* Right Overview & Details Panel */}
                <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                  <div>
                    <h4 className="font-heading text-xl font-semibold text-zinc-950">
                      Course Overview
                    </h4>
                    <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-zinc-700">
                      {course.overview.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>

                    <div className="mt-7 grid gap-6 sm:grid-cols-2">
                      <div>
                        <h5 className="font-heading text-sm font-semibold text-zinc-950">
                          What You&apos;ll Learn
                        </h5>
                        <ul className="mt-2.5 space-y-1.5 text-xs text-zinc-700 sm:text-sm">
                          {course.learn.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span
                                className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${course.dotColor}`}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h5 className="font-heading text-sm font-semibold text-zinc-950">
                          Career Roles
                        </h5>
                        <ul className="mt-2.5 space-y-1.5 text-xs text-zinc-700 sm:text-sm">
                          {course.roles.map((role) => (
                            <li key={role} className="flex items-start gap-2">
                              <span
                                className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${course.dotColor}`}
                              />
                              <span>{role}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => onEnquire(course.title)}
                      className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold text-white shadow-md transition active:scale-95 sm:text-sm ${course.buttonBg}`}
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
