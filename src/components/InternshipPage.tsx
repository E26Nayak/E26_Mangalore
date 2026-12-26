import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';

interface InternshipTrack {
  num: string;
  title: string;
  tools: string[];
  project: string;
  fee3m: string;
  fee6m: string;
  structure: string;
}

const INTERNSHIP_TRACKS: InternshipTrack[] = [
  {
    num: '01',
    title: 'Full Stack Development',
    tools: ['React', 'Node.js', 'Express', 'SQL / MongoDB', 'Git'],
    project: 'Build a complete web application with a responsive interface, API and database.',
    fee3m: 'INR 25,000',
    fee6m: 'INR 48,000',
    structure: '3M: 2+1 | 6M: 4+2',
  },
  {
    num: '02',
    title: 'Mobile App Development',
    tools: ['React Native', 'Expo', 'JavaScript', 'Git'],
    project: 'Create a functional mobile app with multiple screens and connected data.',
    fee3m: 'INR 30,000',
    fee6m: 'INR 55,000',
    structure: '3M: 2+1 | 6M: 4+2',
  },
  {
    num: '03',
    title: 'Python Programming',
    tools: ['Python', 'VS Code', 'Jupyter Notebook', 'Git'],
    project: 'Develop a practical Python tool that automates a task or processes files.',
    fee3m: 'INR 23,000',
    fee6m: 'INR 40,000',
    structure: '3M: 2+1 | 6M: 4+2',
  },
  {
    num: '04',
    title: 'Digital Marketing',
    tools: ['Google Ads', 'Meta Ads Manager', 'GA4', 'Search Console', 'AI Tools'],
    project: 'Plan a digital campaign with content, sample ads and a measurement framework.',
    fee3m: 'INR 23,000',
    fee6m: 'INR 50,000',
    structure: '3M: 2+1 | 6M: 4+2',
  },
  {
    num: '05',
    title: 'Data Analytics',
    tools: ['Excel', 'SQL', 'Power BI', 'Tableau', 'Python', 'Pandas'],
    project: 'Clean a dataset, answer business questions and build a Power BI or Tableau dashboard.',
    fee3m: 'INR 22,000',
    fee6m: 'INR 40,000',
    structure: '3M: 2+1 | 6M: 4+2',
  },
  {
    num: '06',
    title: 'Data Science',
    tools: ['Python', 'Jupyter', 'Pandas', 'NumPy', 'scikit-learn', 'Seaborn'],
    project: 'Build and evaluate a predictive model, then explain its findings and limitations.',
    fee3m: 'INR 22,000',
    fee6m: 'INR 40,000',
    structure: '3M: 2+1 | 6M: 4+2',
  },
  {
    num: '07',
    title: 'Video Editing',
    tools: ['Adobe Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    project: 'Produce a promotional video and a short-form version for a portfolio.',
    fee3m: 'INR 28,000',
    fee6m: 'INR 52,000',
    structure: '3M: 2+1 | 6M: 4+2',
  },
  {
    num: '08',
    title: 'Graphic Design',
    tools: ['Adobe Photoshop', 'Illustrator', 'InDesign', 'Canva'],
    project: 'Create a brand identity and coordinated marketing designs for a portfolio.',
    fee3m: 'INR 28,000',
    fee6m: 'INR 52,000',
    structure: '3M: 2+1 | 6M: 4+2',
  },
  {
    num: '09',
    title: 'Cybersecurity',
    tools: ['Linux', 'Wireshark', 'Nmap', 'Burp Suite', 'Authorised Labs'],
    project: 'Complete a guided security review in an authorised lab and write a findings report.',
    fee3m: 'Not offered',
    fee6m: 'INR 32,000',
    structure: '6M: 3 training + 3 internship',
  },
  {
    num: '10',
    title: 'UI/UX Design',
    tools: ['Figma', 'FigJam', 'Prototyping', 'Usability Testing'],
    project: 'Prototype a digital experience and present the research and design decisions.',
    fee3m: 'INR 26,000',
    fee6m: 'INR 48,000',
    structure: '3M: 2+1 | 6M: 4+2',
  },
];

interface InternshipPageProps {
  onBackToCareers: () => void;
}

export const InternshipPage: React.FC<InternshipPageProps> = ({ onBackToCareers }) => {
  const [selectedTrack, setSelectedTrack] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#071510] pb-24 pt-28 text-white">
      <div className="mx-auto max-w-7xl px-6">
        {/* Back Button */}
        <button
          type="button"
          onClick={onBackToCareers}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Careers
        </button>

        {/* Hero */}
        <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              <Briefcase className="h-3.5 w-3.5" />
              E26 Studio Internships · Offline / Online / Hybrid
            </span>
            <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Applied Studio{' '}
              <span className="font-serif italic font-normal text-emerald-400">
                Internship
              </span>{' '}
              Tracks
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              10 specialisations designed to bridge classroom learning and real production work.
              Build core skills, then apply them during a dedicated 1, 2, or 3-month internship phase.
            </p>
          </div>

          <div className="rounded-3xl border border-emerald-500/25 bg-emerald-950/40 p-6 lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Two Paths. One Next Step.
            </p>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="font-semibold text-white">3-Month Path</span>
                <span className="text-zinc-300">2M Training + 1M Internship</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="font-semibold text-white">6-Month Path</span>
                <span className="text-zinc-300">4M Training + 2M Internship</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-white">Cybersecurity</span>
                <span className="text-emerald-300">3M Training + 3M Internship</span>
              </div>
            </div>
          </div>
        </div>

        {/* 10 Internship Specialisations Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {INTERNSHIP_TRACKS.map((track, idx) => (
            <motion.div
              key={track.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="flex flex-col justify-between rounded-3xl border border-emerald-500/20 bg-[#0b1f18] p-6 transition hover:border-emerald-400/50 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-bold text-emerald-400">
                    TRACK {track.num}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-zinc-300">
                    <Clock className="h-3 w-3 text-emerald-400" />
                    {track.structure}
                  </span>
                </div>

                <h2 className="mt-3 font-heading text-2xl font-bold text-white">
                  {track.title}
                </h2>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {track.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  <strong className="text-white">Internship Project:</strong> {track.project}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                <div className="text-xs text-zinc-300">
                  <span className="font-semibold text-white">Path:</span> {track.structure}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setSelectedTrack(track.title);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-5 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400"
                >
                  <span>Apply Internship</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Registration & Enquiries Footer Card */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-emerald-500/25 bg-[#0b1f18] p-8 sm:flex-row sm:items-center">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" />
              Registration &amp; Enquiries
            </p>
            <h3 className="mt-2 font-heading text-2xl font-bold text-white">
              +91 7337753124 · academy@e26media.com
            </h3>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-zinc-400">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              Shalimar Complex, Kankanady, Mangalore, Karnataka
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setSelectedTrack('General Internship Enquiry');
            }}
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
          >
            Register Your Interest
          </button>
        </div>
      </div>

      {/* Internship Application Modal */}
      <AnimatePresence>
        {selectedTrack && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setSelectedTrack(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl border border-emerald-500/30 bg-[#0b1f18] p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-white">
                    Internship Application
                  </h3>
                  <p className="mt-1 text-xs text-emerald-300">{selectedTrack}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTrack(null)}
                  aria-label="Close modal"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 transition hover:bg-white hover:text-zinc-950"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {submitted ? (
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                  <h4 className="mt-3 font-heading text-lg font-semibold text-white">
                    Application Received!
                  </h4>
                  <p className="mt-1 text-sm text-zinc-300">
                    Our E26 Internship team will contact you shortly regarding {selectedTrack}.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setIsSubmitting(true);
                    setSubmitError(null);
                    const formData = new FormData(e.currentTarget);

                    try {
                      const response = await fetch(
                        'https://formsubmit.co/ajax/hr@e26media.com',
                        {
                          method: 'POST',
                          headers: {
                            'Content-Type': 'application/json',
                            Accept: 'application/json',
                          },
                          body: JSON.stringify({
                            Track: selectedTrack,
                            'Full Name': formData.get('name'),
                            Email: formData.get('email'),
                            'Phone / WhatsApp': formData.get('phone'),
                            'Preferred Duration': formData.get('duration'),
                            _subject: `New E26 Internship Application: ${selectedTrack}`,
                            _template: 'table',
                          }),
                        }
                      );

                      if (!response.ok) {
                        throw new Error('Failed to submit application. Please try again.');
                      }

                      setSubmitted(true);
                    } catch (err) {
                      setSubmitError(
                        err instanceof Error
                          ? err.message
                          : 'Something went wrong. Please try again.'
                      );
                    } finally {
                      setIsSubmitting(false);
                    }
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="mb-1 block text-xs font-medium text-zinc-300">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-zinc-300">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-zinc-300">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-zinc-300">
                      Preferred Duration
                    </label>
                    <select
                      name="duration"
                      className="w-full rounded-xl border border-white/15 bg-[#071510] px-4 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                    >
                      <option>3 Months (2M Training + 1M Internship)</option>
                      <option>6 Months (4M Training + 2M Internship)</option>
                      <option>6 Months Cybersecurity (3M Training + 3M Internship)</option>
                    </select>
                  </div>
                  {submitError && (
                    <p className="text-xs font-medium text-red-400">{submitError}</p>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-full bg-emerald-500 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Internship Application'}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
