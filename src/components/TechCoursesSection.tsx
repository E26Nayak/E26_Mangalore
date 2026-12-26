import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Clock, Monitor, Zap, X, CheckCircle2 } from 'lucide-react';

interface DetailedCourse {
  id: string;
  badge: string;
  title: string;
  duration: string;
  mode: string;
  description: string;
  learn: string[];
  roles: string[];
}

const DETAILED_COURSES: DetailedCourse[] = [
  {
    id: 'full-stack-development',
    badge: 'Flagship Program · 01',
    title: 'Full Stack Development',
    duration: '3M / 6M Tracks',
    mode: 'Online / Offline',
    description:
      'Build complete production web applications from the ground up with a responsive React interface, scalable Node.js & Express APIs, and SQL/MongoDB databases.',
    learn: [
      'HTML5, CSS3 & Responsive UI Architecture',
      'Modern JavaScript (ES6+) & TypeScript Foundations',
      'React.js, Hooks, Routing & State Management',
      'Node.js, Express.js & RESTful API Engineering',
      'SQL & MongoDB Database Modeling',
      'Git Workflows, Authentication & Cloud Deployment',
    ],
    roles: [
      'Full Stack Web Developer',
      'Frontend Engineer (React)',
      'Backend API Developer',
      'Software Engineer',
    ],
  },
  {
    id: 'mobile-app-development',
    badge: 'Flagship Program · 02',
    title: 'Mobile App Development',
    duration: '3M / 6M Tracks',
    mode: 'Online / Offline',
    description:
      'Create functional, Play Store-ready mobile applications with multiple screens, smooth navigation, and connected real-time APIs using React Native and Expo.',
    learn: [
      'JavaScript & React Native Core Components',
      'Expo Workflow & Native Device APIs',
      'Multi-Screen Navigation & State Sync',
      'REST API Integration & Offline Storage',
      'App Performance Optimization & Store Publishing',
    ],
    roles: [
      'Mobile App Developer',
      'React Native Engineer',
      'Cross-Platform App Developer',
      'Frontend Mobile Specialist',
    ],
  },
  {
    id: 'python-programming',
    badge: 'Core Track · 03',
    title: 'Python Programming',
    duration: '3M / 6M Tracks',
    mode: 'Online / Offline',
    description:
      'Develop practical Python tools that automate repetitive workflows, process structured files, and power backend scripts using VS Code, Jupyter Notebook, and Git.',
    learn: [
      'Python Fundamentals, Data Structures & OOP',
      'File Handling, Automation & Scripting',
      'Working in VS Code & Jupyter Notebook',
      'API Consumption & Data Parsing',
      'Version Control with Git & Clean Code Practices',
    ],
    roles: [
      'Python Developer',
      'Automation Engineer',
      'Junior Backend Developer',
      'Scripting & QA Engineer',
    ],
  },
  {
    id: 'data-analytics',
    badge: 'Flagship Program · 04',
    title: 'Data Analytics',
    duration: '3M / 6M Tracks',
    mode: 'Online / Offline',
    description:
      'Clean messy datasets, answer real business questions, and build executive-ready Power BI and Tableau dashboards using Excel, SQL, Python, and Pandas.',
    learn: [
      'Advanced Excel & Business KPI Frameworks',
      'SQL Queries, Joins & Aggregations',
      'Python & Pandas for Data Cleaning',
      'Interactive Dashboards in Power BI & Tableau',
      'Data Storytelling & Decision Reporting',
    ],
    roles: [
      'Data Analyst',
      'Business Intelligence (BI) Analyst',
      'Reporting & MIS Executive',
      'Data Visualization Specialist',
    ],
  },
  {
    id: 'data-science',
    badge: 'Flagship Program · 05',
    title: 'Data Science',
    duration: '3M / 6M Tracks',
    mode: 'Online / Offline',
    description:
      'Build and evaluate predictive machine learning models, then clearly explain their findings, accuracy, and limitations using Python, NumPy, Pandas, scikit-learn, and Seaborn.',
    learn: [
      'Python, NumPy & Pandas for Scientific Computing',
      'Exploratory Data Analysis with Seaborn & Matplotlib',
      'Supervised & Unsupervised Learning with scikit-learn',
      'Model Evaluation, Feature Engineering & Validation',
      'Communicating Findings & Model Limitations',
    ],
    roles: [
      'Junior Data Scientist',
      'Machine Learning Analyst',
      'Predictive Modeling Specialist',
      'AI & Data Engineer',
    ],
  },
  {
    id: 'cybersecurity',
    badge: 'Specialized Track · 06',
    title: 'Cybersecurity',
    duration: '3M / 6M Tracks',
    mode: 'Online / Offline',
    description:
      'Complete guided security reviews in authorised labs and write professional vulnerability findings reports using Linux, Wireshark, Nmap, and Burp Suite.',
    learn: [
      'Linux Fundamentals & Networking Protocols',
      'Packet Inspection & Traffic Analysis with Wireshark',
      'Network Scanning & Enumeration with Nmap',
      'Web Application Testing with Burp Suite',
      'Authorised Lab Assessments & Findings Reporting',
    ],
    roles: [
      'Junior Security Analyst',
      'SOC Analyst',
      'Vulnerability Assessment Specialist',
      'Network Security Associate',
    ],
  },
];

interface TechCoursesSectionProps {
  onEnquire: (courseTitle: string) => void;
}

export const TechCoursesSection: React.FC<TechCoursesSectionProps> = ({ onEnquire }) => {
  const [enquiryCourse, setEnquiryCourse] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="tech-courses" className="relative z-10 py-20 text-white sm:py-28">
      {/* Header */}
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Courses We Offer
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
          Learn practical software engineering and AI skills through hands-on cohorts built for real-world shipping.
        </p>
      </div>

      {/* Marquee Strip */}
      <div className="mt-10 overflow-hidden border-y border-white/10 bg-white/[0.03] py-3">
        <div className="flex w-max animate-pulse items-center gap-8 whitespace-nowrap px-6 text-xs font-medium text-zinc-300 sm:text-sm">
          <span>✦ Enroll in our flagship cohorts and get the Applied AI Toolkit worth ₹10,000 FREE</span>
          <span>✦ Enroll in our flagship cohorts and get the Applied AI Toolkit worth ₹10,000 FREE</span>
          <span>✦ Enroll in our flagship cohorts and get the Applied AI Toolkit worth ₹10,000 FREE</span>
        </div>
      </div>

      {/* Detailed Course Cards */}
      <div className="mx-auto mt-14 max-w-5xl space-y-8 px-6">
        {DETAILED_COURSES.map((course, idx) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="rounded-3xl border border-white/10 bg-[#111118]/90 p-6 shadow-2xl backdrop-blur-md transition hover:border-violet-500/40 sm:p-10"
          >
            {/* Top Row: Badge + Duration/Mode */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/40 bg-violet-500/10 px-3.5 py-1 text-xs font-medium text-violet-300">
                <Zap className="h-3.5 w-3.5" />
                {course.badge}
              </span>

              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-300">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  <Clock className="h-3.5 w-3.5 text-zinc-400" />
                  {course.duration}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  <Monitor className="h-3.5 w-3.5 text-zinc-400" />
                  {course.mode}
                </span>
              </div>
            </div>

            {/* Title & Description */}
            <h3 className="mt-6 font-heading text-2xl font-semibold text-white sm:text-3xl">
              {course.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {course.description}
            </p>

            {/* Two-Column Breakdown */}
            <div className="mt-8 grid gap-8 border-t border-white/10 pt-6 md:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                  What You&apos;ll Learn:
                </h4>
                <ul className="mt-3 space-y-2 text-xs text-zinc-300 sm:text-sm">
                  {course.learn.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                    Career Roles:
                  </h4>
                  <ul className="mt-3 space-y-2 text-xs text-zinc-300 sm:text-sm">
                    {course.roles.map((role) => (
                      <li key={role} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{role}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setEnquiryCourse(course.title);
                      onEnquire(course.title);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200 active:scale-95 sm:text-sm"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Course Enquiry Modal */}
      <AnimatePresence>
        {enquiryCourse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setEnquiryCourse(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl border border-violet-500/30 bg-[#12121a] p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-white">
                    Enquire Now
                  </h3>
                  <p className="mt-1 text-xs text-violet-300">{enquiryCourse}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setEnquiryCourse(null)}
                  aria-label="Close enquiry form"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 transition hover:bg-white hover:text-zinc-950"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {submitted ? (
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                  <h4 className="mt-3 font-heading text-lg font-semibold text-white">
                    Enquiry Submitted!
                  </h4>
                  <p className="mt-1 text-sm text-zinc-300">
                    Thank you for your interest in {enquiryCourse}. Our advisors will reach out shortly.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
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
                            Course: enquiryCourse,
                            'Full Name': formData.get('name'),
                            Email: formData.get('email'),
                            'Phone / WhatsApp': formData.get('phone'),
                            'Preferred Mode': formData.get('mode'),
                            _subject: `New E26 Course Enquiry: ${enquiryCourse}`,
                            _template: 'table',
                          }),
                        }
                      );

                      if (!response.ok) {
                        return;
                      }

                      setSubmitted(true);
                    } catch {
                      // Keep modal open on network error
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
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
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
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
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
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-zinc-300">
                      Preferred Mode
                    </label>
                    <select
                      name="mode"
                      className="w-full rounded-xl border border-white/15 bg-[#0d0d14] px-4 py-2.5 text-sm text-white outline-none focus:border-violet-500"
                    >
                      <option>Online</option>
                      <option>Offline (Mangaluru / Bengaluru)</option>
                      <option>Hybrid</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#7C3AED] py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(124,58,237,0.4)] transition hover:bg-[#6D28D9]"
                  >
                    Submit Enquiry
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
