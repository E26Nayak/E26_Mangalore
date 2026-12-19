import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageCircle } from 'lucide-react';

interface ContactFooterProps {
  preselectedService: string;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ preselectedService }) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Website Development');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/918495901407?text=${encodeURIComponent(
    `Hi E26 Media! I'm ${name || 'interested'} (${company || 'Business'}) looking for ${service}. ${message}`
  )}`;

  return (
    <footer id="contact" className="border-t border-zinc-200 bg-zinc-950 text-white">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Studio Info */}
          <div className="flex flex-col justify-between space-y-8 lg:col-span-5">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-green-400">
                START YOUR BUILD
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-5xl">
                Ready to build something bold?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Get a free consultation, clear roadmap, and fixed quote for your next website, custom ERP software, mobile app, or AI chatbot.
              </p>
            </div>

            <div className="space-y-4 rounded-3xl border border-zinc-800 bg-zinc-900/50 p-6 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                <div>
                  <p className="font-semibold text-white">Mangalore Head Office</p>
                  <p className="text-xs leading-relaxed text-zinc-400">
                    5th Floor Shalimar Complex, Near Old Ganesh Medical, Kanakanady, Mangalore - 575002
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-green-400" />
                <a href="tel:+918495901407" className="text-zinc-300 hover:text-white">
                  +91 8495901407 · +91 7337753124
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-green-400" />
                <a href="mailto:hr@e26media.com" className="text-zinc-300 hover:text-white">
                  hr@e26media.com
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-green-400" />
                <span className="text-xs text-zinc-400">Mon – Sat: 9:30 AM – 6:30 PM</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Quote Form */}
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500/20 text-green-400">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-4 font-heading text-2xl font-bold text-white">
                  Enquiry Prepared!
                </h3>
                <p className="mt-2 max-w-md text-sm text-zinc-400">
                  Thanks {name || 'there'} — our Mangalore &amp; Bangalore team responds within 24 business hours. You can also send this straight to our WhatsApp desk right now:
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-xs font-bold text-zinc-950 transition hover:opacity-90"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send on WhatsApp Now
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-xl border border-zinc-700 px-5 py-3 text-xs font-semibold text-zinc-300 hover:text-white"
                  >
                    Edit Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-xl font-bold">Request a Fixed Quote</h3>
                  <span className="font-mono text-[11px] text-green-400">FREE CONSULTATION</span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-mono text-[11px] text-zinc-400">
                      YOUR NAME *
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Shetty"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-green-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-[11px] text-zinc-400">
                      COMPANY
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your Company"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-green-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-mono text-[11px] text-zinc-400">
                      EMAIL *
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-green-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-[11px] text-zinc-400">
                      PHONE / WHATSAPP *
                    </label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-green-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[11px] text-zinc-400">
                    WHAT ARE WE BUILDING?
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-sm text-white focus:border-green-500 focus:outline-none"
                  >
                    <option>Website Development</option>
                    <option>Custom Software &amp; ERP</option>
                    <option>Mobile App Development</option>
                    <option>AI Automation &amp; Growth</option>
                    <option>Digital Marketing &amp; SEO</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[11px] text-zinc-400">
                    PROJECT BRIEF *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your goals, timeline, or current bottleneck..."
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-green-500 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-500"
                  >
                    <Send className="h-4 w-4" />
                    Submit Enquiry
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-zinc-400 underline-offset-4 hover:text-green-400 hover:underline"
                  >
                    Or ping WhatsApp directly →
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-zinc-800 pt-8 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} E26 Pvt Ltd. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="https://www.instagram.com/e26media" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Instagram
            </a>
            <a href="https://www.linkedin.com/company/e26-media-production-private-limited/" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              LinkedIn
            </a>
            <a href="https://github.com/e26media" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              GitHub
            </a>
            <a href="https://x.com/e26media" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              X
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
