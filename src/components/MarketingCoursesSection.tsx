import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface MarketingCoursesSectionProps {
  onEnquire: (trackTitle: string) => void;
}

const MARKETING_COURSE_PROGRAMS = [
  {
    title: 'Digital Marketing & AI Measurement (4+2 Path)',
    meta: 'Offline / Hybrid · 4 Months Training + 2 Months Studio Internship',
    summary:
      'Our flagship 6-month agency-floor program. Start from core marketing fundamentals and scale up to live Meta & Google Ads, technical SEO, GA4 attribution, and AI-assisted campaign workflows, followed by a 2-month studio internship.',
    learn: [
      'Digital marketing fundamentals & audience research',
      'SEO from basics to AEO, GEO & Search Console',
      'Social media systems & conversion copywriting',
      'Performance marketing (Google Ads & Meta Ads Manager)',
      'Landing page optimization & funnel CRO',
      'GA4 tracking, Looker Studio & KPI reporting',
      'AI-assisted creative & campaign workflows',
      'Live client-style sprints & 2-month internship',
    ],
    roles: [
      'Performance Marketer',
      'Digital Marketing Executive',
      'SEO & Growth Strategist',
      'Social Media Manager',
      'Content & Copy Strategist',
      'Marketing Analytics Associate',
      'AI-Assisted Growth Specialist',
    ],
  },
  {
    title: 'Digital Marketing & AI Measurement (2+1 Path)',
    meta: 'Offline / Online · 2 Months Training + 1 Month Studio Internship',
    summary:
      'A fast-track 3-month cohort built for rapid skill mastery. Learn core paid media, SEO, content systems, and analytics in 2 intensive months, then apply your workflow inside a 1-month studio internship.',
    learn: [
      'Customer journey mapping & campaign planning',
      'Copywriting frameworks & content calendars',
      'Practical SEO foundations & keyword strategy',
      'Meta Ads & Google Search campaign setup',
      'GA4 & Search Console measurement basics',
      'AI-assisted drafts with human editorial review',
      '1-month hands-on studio internship',
    ],
    roles: [
      'Junior Performance Marketer',
      'Social Media Executive',
      'SEO Executive',
      'Content Marketing Associate',
      'Digital Marketing Intern',
    ],
  },
];

export const MarketingCoursesSection: React.FC<MarketingCoursesSectionProps> = ({
  onEnquire,
}) => {
  return (
    <section className="min-h-screen bg-[#F7F6F2] py-16 text-[#121316] sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center"
        >
          <h1 className="text-4xl font-black tracking-tight text-[#121316] sm:text-5xl">
            Courses We Offer
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-[#121316]/70 sm:text-base">
            Learn practical digital marketing and AI-powered growth skills
            through hands-on, career-focused programs built for real-world
            marketing roles.
          </p>
        </motion.div>

        <div className="mt-12 space-y-8">
          {MARKETING_COURSE_PROGRAMS.map((program, idx) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm sm:p-10"
            >
              <h2 className="text-2xl font-black tracking-tight text-[#121316] sm:text-3xl">
                {program.title}
              </h2>
              <p className="mt-2 text-sm font-bold text-[#FF4D2D]">
                {program.meta}
              </p>

              <p className="mt-5 max-w-4xl text-sm leading-relaxed text-[#121316]/75 sm:text-base">
                {program.summary}
              </p>

              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="text-base font-bold text-[#121316]">
                    What You&apos;ll Learn:
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {program.learn.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#121316]/75"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D2D]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#121316]">
                    Career Roles:
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {program.roles.map((role) => (
                      <li
                        key={role}
                        className="flex items-start gap-2.5 text-sm text-[#121316]/75"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#121316]/50" />
                        <span>{role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex justify-end border-t border-black/10 pt-6">
                <button
                  onClick={() => onEnquire(program.title)}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#121316] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#FF4D2D]"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
