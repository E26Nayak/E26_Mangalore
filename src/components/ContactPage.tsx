import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Mail, MapPin, Phone, Sparkles } from 'lucide-react';

interface ContactPageProps {
  initialService?: string;
  onBackHome: () => void;
}

const E26_SERVICES = [
  'Web & Software Development',
  'AI, Data & Automation',
  'Digital Marketing & Branding',
  'Cybersecurity & Information Security',
  'IT Infrastructure & System Integration',
  'Business & Digital Solutions',
  'Additional System Integration Services',
];

export const ContactPage: React.FC<ContactPageProps> = ({
  initialService = '',
  onBackHome,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi E26!%0AName: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(
      email
    )}%0APhone: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(
      service || 'General Inquiry'
    )}%0AMessage: ${encodeURIComponent(message)}`;
    window.open(`https://wa.me/918495901407?text=${text}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-zinc-950 pt-28 pb-20 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <button
          type="button"
          onClick={onBackHome}
          className="mb-10 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-4 py-1.5 text-xs font-semibold text-zinc-300 transition hover:border-zinc-700 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </button>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left Column: Heading & E26 Direct Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-400">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Connect with E26</span>
              </div>
              <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Everything&apos;s Better Together<span className="text-emerald-500">.</span>
              </h1>
              <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-400">
                Want to learn more about how we can help you? Connect with us &amp; let us be your partner in engineering and growth.
              </p>
            </div>

            <div className="mt-12 space-y-6 border-t border-zinc-800/80 pt-8">
              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div className="text-sm">
                  <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                    Phone Number
                  </p>
                  <p className="mt-1 text-zinc-200">IND: +91 84959 01407 · +91 73377 53124</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div className="text-sm">
                  <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                    Drop us an Email at
                  </p>
                  <a
                    href="mailto:hr@e26media.com"
                    className="mt-1 inline-block text-zinc-200 underline decoration-zinc-700 underline-offset-4 transition hover:text-emerald-400"
                  >
                    hr@e26media.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div className="text-sm">
                  <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                    Headquarters
                  </p>
                  <p className="mt-1 text-zinc-400">
                    5th Floor, Shalimar Complex, Kanakanady, Mangaluru, Karnataka 575002
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Dark Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7"
          >
            {submitted ? (
              <div className="flex h-full flex-col items-start justify-center rounded-3xl border border-zinc-800 bg-zinc-900/50 p-10">
                <CheckCircle2 className="h-10 w-10 text-emerald-400" />
                <h2 className="mt-4 font-heading text-2xl font-bold text-white">
                  Inquiry Ready
                </h2>
                <p className="mt-2 text-sm text-zinc-400">
                  Your message has been prepared for our team. You can also reach us directly at hr@e26media.com.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-xl border border-zinc-700 px-5 py-2.5 text-xs font-semibold text-white transition hover:border-emerald-500 hover:text-emerald-400"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-6 rounded-3xl border border-zinc-800/90 bg-zinc-900/40 p-7 sm:p-10"
              >
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter Your Name"
                    className="mt-2 w-full border-b border-zinc-700 bg-transparent py-3 text-sm text-white placeholder-zinc-500 focus:border-emerald-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter Email"
                    className="mt-2 w-full border-b border-zinc-700 bg-transparent py-3 text-sm text-white placeholder-zinc-500 focus:border-emerald-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91"
                    className="mt-2 w-full border-b border-zinc-700 bg-transparent py-3 text-sm text-white placeholder-zinc-500 focus:border-emerald-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Choose Your Service
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-2 w-full border-b border-zinc-700 bg-zinc-950 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
                  >
                    <option value="">Select a Service</option>
                    {E26_SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message here..."
                    className="mt-2 w-full border-b border-zinc-700 bg-transparent py-3 text-sm text-white placeholder-zinc-500 focus:border-emerald-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-white px-7 py-3.5 text-sm font-semibold text-zinc-950 transition hover:border-emerald-400 hover:bg-emerald-400"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
