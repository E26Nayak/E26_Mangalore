import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Clock,
  GraduationCap,
  Layers,
  Mail,
  Sparkles,
  Users,
} from 'lucide-react';

interface HiringPageProps {
  onBackToCareers: () => void;
  onOpenTraining: () => void;
  onOpenContact: () => void;
}

const LEAN_PRINCIPLES = [
  {
    icon: Layers,
    title: 'High-Ownership Pods',
    description:
      'Small, senior-led teams shipping fast without layers of management. Every builder owns architecture to launch.',
  },
  {
    icon: Sparkles,
    title: 'Quality Over Headcount',
    description:
      'We only open full-time roles when a new product or client pod genuinely demands it—keeping our studio focused and agile.',
  },
  {
    icon: Users,
    title: 'Internal Growth First',
    description:
      'Our Train → Intern → Ship pathway is our primary way of growing the core team, converting top interns into full-time builders.',
  },
];

export const HiringPage: React.FC<HiringPageProps> = ({
  onBackToCareers,
  onOpenTraining,
  onOpenContact,
}) => {
  return (
    <div className="min-h-screen bg-white text-zinc-950">
      {/* Hero / Status Section */}
      <section className="relative overflow-hidden border-b border-zinc-200 bg-zinc-950 pt-28 pb-20 text-white sm:pt-36 sm:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.14),transparent_60%)]"
        />

        <div className="relative mx-auto max-w-5xl px-6">
          <button
            type="button"
            onClick={onBackToCareers}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Careers</span>
          </button>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mt-8"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-amber-300">
              <Clock className="h-3.5 w-3.5" />
              <span>HIRING PAUSED · TALENT POOL OPEN</span>
            </div>

            <h1 className="mt-6 font-heading text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              We&apos;re Not Actively Hiring Right Now
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Our core studio team is currently at full capacity delivering active
              client builds across Mangaluru, Bengaluru, and Dubai. However,
              we&apos;re always excited to meet exceptional builders for future
              openings.
            </p>
          </motion.div>
        </div>
      </section>

      {/* What You Can Do Instead */}
      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
            Next Steps
          </p>
          <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
            What You Can Do Instead
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            Even while full-time roles are paused, there are three ways to stay
            on our radar or join the E26 ecosystem.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {/* Option 1: Talent Pool */}
          <div className="flex flex-col justify-between rounded-3xl border border-zinc-200 bg-zinc-50 p-7 transition hover:border-zinc-300 hover:shadow-md">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-950 text-white">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-heading text-xl font-semibold text-zinc-950">
                Join the Talent Pool
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                Share your portfolio, GitHub, or resume with our studio leads.
                When new roles open, we reach out to our talent pool first.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenContact}
              className="mt-7 inline-flex items-center justify-between rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800"
            >
              <span>Submit Your Profile</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Option 2: Training & Internship */}
          <div className="flex flex-col justify-between rounded-3xl border border-purple-200 bg-purple-50/60 p-7 transition hover:border-purple-300 hover:shadow-md">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-600 text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-heading text-xl font-semibold text-zinc-950">
                Start with Training &amp; Internship
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                Many of our full-time engineers and designers joined through our
                guided Train → Intern → Ship pathway in Mangaluru &amp; online.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenTraining}
              className="mt-7 inline-flex items-center justify-between rounded-full bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700"
            >
              <span>Explore Training Academy</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Option 3: Collaborations */}
          <div className="flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-7 transition hover:border-zinc-300 hover:shadow-md">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-white">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-heading text-xl font-semibold text-zinc-950">
                Collaborate &amp; Freelance
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                Open to project-based collaborations or specialist freelance
                partnerships? Drop us a note and tell us what you build best.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenContact}
              className="mt-7 inline-flex items-center justify-between rounded-full border border-zinc-950 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-950 hover:text-white"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Why We Keep Our Team Lean */}
      <section className="border-t border-zinc-200 bg-zinc-950 py-16 text-white sm:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Studio Philosophy
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-white sm:text-4xl">
              Why We Keep Our Team Lean
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {LEAN_PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
