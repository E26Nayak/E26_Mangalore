import { RECOVERY_ROUTES } from '../data/recoveryRoutes';
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Cpu,
  GitBranch,
  Layers,
  Lock,
  Megaphone,
  Network,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { CaseStudy } from '../data/e26Data';

interface ServicesPageProps {
  selectedSlug: string | null;
  onSelectService: (slug: string | null) => void;
  onBackHome: () => void;
  onSelectCaseStudy: (study: CaseStudy) => void;
  onOpenContact?: (service?: string) => void;
}

interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  accent: string;
  accentBg: string;
  accentBorder: string;
  icon: React.ComponentType<{ className?: string }>;
  subServices: string[];
  stats: { value: string; label: string }[];
  highlights: string[];
}

const CountUpNumber: React.FC<{
  target: number;
  suffix?: string;
  padZero?: boolean;
}> = ({ target, suffix = '', padZero = false }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const triggerCountUp = () => {
      if (hasAnimated.current) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.9 && rect.bottom > 0;
      if (!inView || window.scrollY < 10) return;

      hasAnimated.current = true;
      const duration = 1200;
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(eased * target));
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      };
      requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', triggerCountUp, { passive: true });
    return () => window.removeEventListener('scroll', triggerCountUp);
  }, [target]);

  const formatted = padZero && count < 10 ? `0${count}` : `${count}`;
  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
};

const CountUpStat: React.FC<{ value: string }> = ({ value }) => {
  const match = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  const [display, setDisplay] = useState(match ? `${match[1]}0${match[3]}` : value);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!match) {
      setDisplay(value);
      return;
    }
    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1200;
          const start = performance.now();

          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = (eased * target).toFixed(decimals);
            setDisplay(`${prefix}${current}${suffix}`);
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{display}</span>;
};

const SERVICES: ServiceItem[] = [
  {
    id: 'web-software-development',
    number: '01',
    title: 'Web & Software Development',
    tagline: 'Custom platforms engineered for speed & scale',
    description:
      'We architect and build high-performance websites, custom web applications, mobile apps, and tailored ERP/POS software designed around your exact business workflows.',
    accent: 'text-emerald-400',
    accentBg: 'bg-emerald-500/10',
    accentBorder: 'border-emerald-500/30',
    icon: Code2,
    subServices: [
      'Website Development',
      'Custom Software Development',
      'Mobile App Development',
      'E-commerce Development',
      'Web Application Development',
      'Enterprise Software Solutions',
      'ERP & CRM Development',
      'SaaS Product Development',
      'Vulnerability Patching',
    ],
    stats: [
      { value: '< 0.8s', label: 'Avg. Load Time' },
      { value: '99.9%', label: 'Uptime SLA' },
      { value: '100+', label: 'Builds Shipped' },
    ],
    highlights: ['React & Next.js', 'Node.js & Python', 'Flutter & React Native'],
  },
  {
    id: 'ai-data-automation',
    number: '02',
    title: 'AI, Data & Automation',
    tagline: 'Intelligent workflows that work 24/7',
    description:
      'Transform manual operations with custom LLM assistants, WhatsApp Business automation, smart IVR calling, and real-time data pipelines that qualify leads and automate support.',
    accent: 'text-violet-400',
    accentBg: 'bg-violet-500/10',
    accentBorder: 'border-violet-500/30',
    icon: BrainCircuit,
    subServices: [
      'AI Automation',
      'AI & Machine Learning Solutions',
      'AI Chatbots & Virtual Assistants',
      'Business Process Automation',
      'Data Analytics & Business Intelligence',
      'Data Science & Predictive Analytics',
      'AI-Powered Business Solutions',
    ],
    stats: [
      { value: '24/7', label: 'Autonomous Ops' },
      { value: '70%', label: 'Faster Response' },
      { value: '3.5x', label: 'Lead Qualification' },
    ],
    highlights: ['OpenAI & Gemini', 'n8n & Make', 'Custom RAG Pipelines'],
  },
  {
    id: 'digital-marketing-branding',
    number: '03',
    title: 'Digital Marketing & Branding',
    tagline: 'Visibility, brand identity & measurable ROI',
    description:
      'From distinctive brand systems and UI/UX to precision SEO, Google & Meta Ads, and social media growth — we build digital engines that convert attention into revenue.',
    accent: 'text-emerald-400',
    accentBg: 'bg-emerald-500/10',
    accentBorder: 'border-emerald-500/30',
    icon: Megaphone,
    subServices: [
      'Digital Marketing',
      'Search Engine Optimization (SEO)',
      'Social Media Marketing',
      'Branding & Visual Identity',
      'Graphic Design & Creative Services',
      'Video Editing & Motion Graphics',
      'Performance Marketing & Paid Advertising',
    ],
    stats: [
      { value: '4.5x', label: 'Avg. ROAS' },
      { value: '50K+', label: 'Leads Driven' },
      { value: 'Top 3', label: 'Local Rankings' },
    ],
    highlights: ['Technical SEO', 'Google & Meta Ads', 'Brand Design Systems'],
  },
  {
    id: 'cybersecurity-information-security',
    number: '04',
    title: 'Cybersecurity & Information Security',
    tagline: 'Proactive defense for apps, cloud & data',
    description:
      'Protect your digital assets with end-to-end security audits, vulnerability assessments, penetration testing, and hardened cloud architectures built for compliance.',
    accent: 'text-purple-400',
    accentBg: 'bg-purple-500/10',
    accentBorder: 'border-purple-500/30',
    icon: ShieldCheck,
    subServices: [
      'Cybersecurity Consulting & Security Assessment',
      'Vulnerability Assessment & Penetration Testing (VAPT)',
      'Web Application & API Security Testing',
      'Network Security & Firewall Implementation',
      'Endpoint Security & Antivirus Solutions',
      'Security Operations Center (SOC) Solutions',
      'Security Information & Event Management (SIEM)',
      'Identity & Access Management (IAM)',
      'Email Security & Anti-Phishing Solutions',
      'Data Loss Prevention (DLP)',
      'Incident Response & Digital Forensics',
      'Cybersecurity Compliance & Risk Management',
    ],
    stats: [
      { value: '0', label: 'Breach Tolerance' },
      { value: '360°', label: 'Threat Coverage' },
      { value: 'ISO', label: 'Aligned Controls' },
    ],
    highlights: ['OWASP Top 10', 'Zero-Trust Access', 'Continuous Monitoring'],
  },
  {
    id: 'it-infrastructure-system-integration',
    number: '05',
    title: 'IT Infrastructure & System Integration',
    tagline: 'Resilient cloud, networks & unified systems',
    description:
      'Zero-downtime cloud architectures on AWS, Vercel, and Docker, paired with enterprise networking, server management, and seamless cross-platform system integration.',
    accent: 'text-emerald-400',
    accentBg: 'bg-emerald-500/10',
    accentBorder: 'border-emerald-500/30',
    icon: Network,
    subServices: [
      'IT Infrastructure Design & Implementation',
      'Network Setup & Configuration',
      'Server Installation & Management',
      'Cloud Infrastructure & Migration',
      'Structured Cabling & Fiber Optic Solutions',
      'Firewall & Network Security Integration',
      'CCTV Surveillance Systems',
      'Biometric & Access Control Integration',
      'Hardware & Software Integration',
      'IT Asset Management & Deployment',
      'Data Center Setup & Management',
      'Backup & Disaster Recovery Solutions',
      'Video Conferencing & Audio-Visual Solutions',
      'IT Support & Maintenance',
    ],
    stats: [
      { value: '99.99%', label: 'Cloud Reliability' },
      { value: 'Zero', label: 'Downtime Deploys' },
      { value: 'Auto', label: 'Scaling Ready' },
    ],
    highlights: ['AWS & Docker', 'CI/CD Automation', 'High Availability'],
  },
  {
    id: 'business-digital-solutions',
    number: '06',
    title: 'Business & Digital Solutions',
    tagline: 'Operational software tailored to your industry',
    description:
      'Replace fragile spreadsheets with unified CRM, inventory, billing, HR, and multi-branch management portals crafted for retail, hospitality, healthcare, and enterprises.',
    accent: 'text-purple-400',
    accentBg: 'bg-purple-500/10',
    accentBorder: 'border-purple-500/30',
    icon: BriefcaseBusiness,
    subServices: [
      'API Development & Third-Party Integrations',
      'Domain Registration & Business Email Solutions',
      'UI/UX Design',
      'Website Maintenance & Management',
      'Payment Gateway Integration',
      'Hospital & Clinic Management Systems',
      'Restaurant POS & Inventory Management',
      'Digital Transformation Consulting',
      'Custom CRM & Lead Management Systems',
    ],
    stats: [
      { value: '10x', label: 'Faster Reporting' },
      { value: '100%', label: 'Custom Fit' },
      { value: '24/7', label: 'Cloud Access' },
    ],
    highlights: ['Custom Dashboards', 'Role-Based Access', 'Real-Time Sync'],
  },
  {
    id: 'additional-system-integration-services',
    number: '07',
    title: 'Additional System Integration Services',
    tagline: 'Connecting legacy tools with modern APIs',
    description:
      'Bridge the gap between your existing hardware, payment gateways, accounting software, and modern cloud applications with reliable middleware and custom connectors.',
    accent: 'text-emerald-400',
    accentBg: 'bg-emerald-500/10',
    accentBorder: 'border-emerald-500/30',
    icon: Layers,
    subServices: [
      'Smart Office & Building Automation',
      'Internet of Things (IoT) Integration',
      'Attendance & Workforce Management Systems',
      'Visitor Management Systems',
      'Intercom & Video Door Phone Systems',
      'Public Address (PA) & Paging Systems',
      'Access Control & Turnstile Integration',
      'Enterprise Wi-Fi & Wireless Network Solutions',
      'Network Monitoring & Management',
      'IT Infrastructure Audit & Optimization',
    ],
    stats: [
      { value: '50+', label: 'API Connectors' },
      { value: 'Real-Time', label: 'Data Sync' },
      { value: '24/7', label: 'Dedicated Support' },
    ],
    highlights: ['REST & GraphQL', 'Webhook Bridges', 'Hardware & POS Sync'],
  },
];

export const ServicesPage: React.FC<ServicesPageProps> = ({
  selectedSlug,
  onSelectService,
  onBackHome,
  onOpenContact,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [corePulse, setCorePulse] = useState(0);
  const [orbitExpanded, setOrbitExpanded] = useState(true);
  const [mangaloreTime, setMangaloreTime] = useState(() =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date())
  );
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const whoWeAreRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setMangaloreTime(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date())
      );
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (selectedSlug) return;

    const updateActiveOnScroll = () => {
      const targetY = window.innerHeight * 0.42;
      let closestIdx = 0;
      let minDist = Infinity;

      itemRefs.current.forEach((el, index) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - targetY);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = index;
        }
      });

      setActiveIndex(closestIdx);
    };

    updateActiveOnScroll();
    window.addEventListener('scroll', updateActiveOnScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveOnScroll);
  }, [selectedSlug]);

  const scrollToService = (index: number) => {
    const target = itemRefs.current[index];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const activeService = SERVICES[activeIndex];
  const ActiveIcon = activeService.icon;

  const selectedService = selectedSlug
    ? SERVICES.find((s) => s.id === selectedSlug)
    : null;

  if (selectedService) {
    const DetailIcon = selectedService.icon;
    return (
      <div className="min-h-screen bg-white text-zinc-950">
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-500"
        />

        {/* Detail Hero */}
        <section className="relative overflow-hidden border-b border-zinc-200/80 bg-gradient-to-br from-emerald-50/50 via-white to-sky-50/50 pt-24 pb-12">
          {/* Subtle Animated Background Orbs */}
          <motion.div
            animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -25, 0], y: [0, 20, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-sky-400/15 blur-3xl"
          />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <button
              type="button"
              onClick={() => onSelectService(null)}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-700 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Services
            </button>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="max-w-5xl"
            >
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{
                    boxShadow: [
                      '0 0 0 0px rgba(16, 185, 129, 0.35)',
                      '0 0 0 14px rgba(16, 185, 129, 0)',
                      '0 0 0 0px rgba(16, 185, 129, 0)',
                    ],
                  }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-zinc-950 text-white shadow-lg"
                >
                  <DetailIcon className={`h-7 w-7 ${selectedService.accent}`} />
                </motion.div>
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600">
                    Service {selectedService.number}
                  </p>
                  <h1 className="mt-1 font-heading text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
                    {selectedService.title}
                  </h1>
                </div>
              </div>

              <p className="mt-6 font-heading text-xl font-medium leading-snug text-zinc-800 sm:text-2xl lg:text-3xl">
                {selectedService.tagline}
              </p>
              <p className="mt-3 max-w-4xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                {selectedService.description}
              </p>
            </motion.div>

            {/* Horizontal Highlight Cards Strip */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3" style={{ perspective: 900 }}>
              {[
                {
                  step: '01 · Architecture',
                  desc: 'Clean, scalable foundations tailored to your workflows.',
                },
                {
                  step: '02 · Execution',
                  desc: 'Rapid, tested delivery with modern engineering standards.',
                },
                {
                  step: '03 · Scale & Support',
                  desc: 'Continuous optimization, monitoring, and growth.',
                },
              ].map((pillar, i) => (
                <motion.div
                  key={pillar.step}
                  initial={{ opacity: 0, y: 28, rotateX: 16 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.12, ease: 'easeOut' }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 p-6 text-white shadow-lg"
                >
                  <motion.div
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      repeatDelay: 2.5,
                      delay: i * 0.6,
                      ease: 'easeInOut',
                    }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
                  />
                  <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    {pillar.step}
                  </p>
                  <p className={`mt-3 font-heading text-xl font-bold ${selectedService.accent}`}>
                    {selectedService.highlights[i] || selectedService.title}
                  </p>
                  <p className="mt-1.5 text-sm text-zinc-300">{pillar.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Dark Statement & Stats Band */}
        <section className="bg-zinc-950 py-16 text-white">
          <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
            <p className="font-heading text-xl font-medium leading-relaxed text-zinc-200 sm:text-2xl">
              {selectedService.description}
            </p>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-zinc-800 pt-8">
              {selectedService.stats.map((stat) => (
                <div key={stat.label}>
                  <p className={`font-heading text-2xl font-bold sm:text-3xl ${selectedService.accent}`}>
                    <CountUpStat value={stat.value} />
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services We Provide Grid */}
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Services We Provide
          </h2>
          {RECOVERY_ROUTES.some(r => r.category.slug === selectedService.id) && (
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {RECOVERY_ROUTES.filter(r => r.category.slug === selectedService.id).map(r => (
                <li key={r.path}><a href={r.path} className="font-medium underline decoration-zinc-300 underline-offset-4 hover:text-green-700">{r.service.title}</a></li>
              ))}
            </ul>
          )}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {selectedService.subServices.map((sub, idx) => (
              <motion.div
                key={sub}
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                animate={{ y: [0, -6, 0] }}
                transition={{
                  opacity: { duration: 0.4, delay: (idx % 3) * 0.08 },
                  scale: { duration: 0.4, delay: (idx % 3) * 0.08 },
                  y: {
                    duration: 3.6 + (idx % 3) * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.2,
                  },
                }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950 p-7 text-white shadow-lg transition-shadow hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/10"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-500/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div>
                  <span className="font-mono text-xs text-zinc-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 font-heading text-xl font-bold text-white">
                    {sub}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    Tailored {sub.toLowerCase()} engineered for reliability, security, and measurable business growth.
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onOpenContact?.(selectedService.title)}
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-4 py-2 text-xs font-semibold text-white transition hover:border-emerald-500 hover:bg-emerald-500 hover:text-zinc-950"
                  >
                    <span>Let&apos;s Talk</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <motion.div
                    animate={{ y: [0, -4, 0], rotate: [0, 5, 0] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: idx * 0.15,
                    }}
                  >
                    <DetailIcon className={`h-8 w-8 opacity-25 transition group-hover:scale-110 group-hover:opacity-60 ${selectedService.accent}`} />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact / Consultation Form */}
        <section id="service-contact" className="border-t border-zinc-200 bg-zinc-50/80 py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-700">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Start a Conversation</span>
              </div>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                Build seamless digital systems with our tailored engineering.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                Share your requirements for {selectedService.title} and our team will get back to you with a clear roadmap.
              </p>

              <div className="mt-8 space-y-3 rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono uppercase tracking-wider text-zinc-400">Response SLA</span>
                  <span className="font-semibold text-emerald-600">Under 24 Hours</span>
                </div>
                <div className="flex items-center justify-between border-t border-zinc-100 pt-3 text-xs">
                  <span className="font-mono uppercase tracking-wider text-zinc-400">Direct Email</span>
                  <span className="font-semibold text-zinc-900">hr@e26media.com</span>
                </div>
                <div className="flex items-center justify-between border-t border-zinc-100 pt-3 text-xs">
                  <span className="font-mono uppercase tracking-wider text-zinc-400">WhatsApp</span>
                  <span className="font-semibold text-zinc-900">+91 84959 01407</span>
                </div>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.open('https://wa.me/918495901407', '_blank', 'noopener,noreferrer');
              }}
              className="space-y-5 rounded-3xl border border-zinc-200/90 bg-white p-7 shadow-xl shadow-zinc-900/5 sm:p-9 lg:col-span-7"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter Your Name"
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 transition focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Enter Email"
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 transition focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+91"
                  className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 transition focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your project, timeline, and goals..."
                  className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 transition focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-emerald-600 sm:w-auto"
              >
                <span>Send Inquiry</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-zinc-950">
      {/* Poured Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-500"
      />
      {/* Top Editorial Hero */}
      <section className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-black px-5 pb-10 pt-24 text-white sm:px-8 lg:px-14">
        {/* Flowing Smoke / Silk Wave Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <svg
            viewBox="0 0 1440 900"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full object-cover"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="e26Wave1" x1="0%" y1="60%" x2="100%" y2="10%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.02" />
                <stop offset="40%" stopColor="#e4e4e7" stopOpacity="0.24" />
                <stop offset="75%" stopColor="#ffffff" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.12" />
              </linearGradient>
              <linearGradient id="e26Wave2" x1="5%" y1="80%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.03" />
                <stop offset="45%" stopColor="#d4d4d8" stopOpacity="0.28" />
                <stop offset="85%" stopColor="#ffffff" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.15" />
              </linearGradient>
              <filter id="e26Blur" x="-15%" y="-15%" width="130%" height="130%">
                <feGaussianBlur stdDeviation="16" />
              </filter>
            </defs>
            <motion.path
              d="M-80 620 C 220 720, 480 560, 680 360 C 860 180, 1120 140, 1520 60 L 1520 260 C 1180 320, 920 260, 720 450 C 520 640, 240 820, -80 710 Z"
              initial={{ d: 'M-80 620 C 220 720, 480 560, 680 360 C 860 180, 1120 140, 1520 60 L 1520 260 C 1180 320, 920 260, 720 450 C 520 640, 240 820, -80 710 Z' }}
              fill="url(#e26Wave1)"
              filter="url(#e26Blur)"
              animate={{
                d: [
                  'M-80 620 C 220 720, 480 560, 680 360 C 860 180, 1120 140, 1520 60 L 1520 260 C 1180 320, 920 260, 720 450 C 520 640, 240 820, -80 710 Z',
                  'M-80 560 C 240 640, 500 460, 710 300 C 900 150, 1160 210, 1520 110 L 1520 310 C 1160 360, 900 220, 700 410 C 500 600, 220 760, -80 660 Z',
                  'M-80 620 C 220 720, 480 560, 680 360 C 860 180, 1120 140, 1520 60 L 1520 260 C 1180 320, 920 260, 720 450 C 520 640, 240 820, -80 710 Z',
                ],
                opacity: [0.8, 1, 0.8],
              }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.path
              d="M-40 520 C 260 660, 520 480, 740 280 C 930 110, 1190 130, 1500 20"
              initial={{ d: 'M-40 520 C 260 660, 520 480, 740 280 C 930 110, 1190 130, 1500 20' }}
              stroke="url(#e26Wave2)"
              strokeWidth="3"
              animate={{
                d: [
                  'M-40 520 C 260 660, 520 480, 740 280 C 930 110, 1190 130, 1500 20',
                  'M-40 470 C 280 580, 540 400, 760 240 C 960 90, 1210 190, 1500 80',
                  'M-40 520 C 260 660, 520 480, 740 280 C 930 110, 1190 130, 1500 20',
                ],
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.path
              d="M-60 560 C 240 700, 510 510, 730 310 C 920 140, 1200 170, 1510 90"
              initial={{ d: 'M-60 560 C 240 700, 510 510, 730 310 C 920 140, 1200 170, 1510 90' }}
              stroke="url(#e26Wave1)"
              strokeWidth="2"
              animate={{
                d: [
                  'M-60 560 C 240 700, 510 510, 730 310 C 920 140, 1200 170, 1510 90',
                  'M-60 610 C 220 750, 490 560, 710 360 C 900 190, 1180 120, 1510 40',
                  'M-60 560 C 240 700, 510 510, 730 310 C 920 140, 1200 170, 1510 90',
                ],
                opacity: [0.6, 0.95, 0.6],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.path
              d="M40 660 C 340 740, 590 540, 810 340 C 1010 160, 1240 210, 1520 160"
              initial={{ d: 'M40 660 C 340 740, 590 540, 810 340 C 1010 160, 1240 210, 1520 160' }}
              stroke="url(#e26Wave2)"
              strokeWidth="1.5"
              animate={{
                d: [
                  'M40 660 C 340 740, 590 540, 810 340 C 1010 160, 1240 210, 1520 160',
                  'M40 600 C 320 680, 570 480, 790 290 C 990 120, 1220 260, 1520 210',
                  'M40 660 C 340 740, 590 540, 810 340 C 1010 160, 1240 210, 1520 160',
                ],
                opacity: [0.5, 0.9, 0.5],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </svg>
        </div>

        {/* Top Back Navigation */}
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <motion.button
            type="button"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-sm transition hover:border-white/30 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </motion.button>
        </div>

        {/* Center Editorial Typography */}
        <div className="relative z-10 mx-auto my-auto w-full max-w-7xl py-12">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-8"
            >
              <h1 className="font-heading text-5xl font-light uppercase leading-[1.02] tracking-tight text-white sm:text-7xl lg:text-[5.5rem]">
                <span className="block">FULL-SERVICE</span>
                <span className="mt-1 flex items-center gap-5 sm:gap-8">
                  <span className="h-[1px] w-16 shrink-0 bg-white/75 sm:w-32 lg:w-40" />
                  <span>ENGINEERING</span>
                </span>
                <span className="mt-1 block">STUDIO</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-4"
            >
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>E26 Vision &amp; Practices</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-200 sm:text-base">
                  Engineering connected websites, custom software, mobile apps, and AI automation that drive measurable growth.
                </p>
                <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4 text-xs text-zinc-300">
                  <div className="rounded-lg bg-white/[0.04] px-3 py-2">Web &amp; Software</div>
                  <div className="rounded-lg bg-white/[0.04] px-3 py-2">AI &amp; Automation</div>
                  <div className="rounded-lg bg-white/[0.04] px-3 py-2">Cybersecurity</div>
                  <div className="rounded-lg bg-white/[0.04] px-3 py-2">Cloud &amp; IT Infra</div>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToService(0)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400"
                >
                  <span>Explore Services</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Hero Bar: Live Mangalore Time & Scroll Down */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between pt-6 text-xs text-zinc-400 sm:text-sm">
          <div className="inline-flex items-center gap-2.5 font-mono">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>Mangalore, {mangaloreTime}</span>
          </div>

          <button
            type="button"
            onClick={() => whoWeAreRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 font-medium text-zinc-300 transition hover:text-white"
          >
            <span>&darr;</span>
            <span>Scroll Down</span>
          </button>
        </div>
      </section>

      {/* Who We Are — Vision & Practice Overview */}
      <section
        ref={whoWeAreRef}
        className="relative border-t border-white/10 bg-black px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-14"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="lg:col-span-4"
            >
              <p className="text-base font-medium tracking-wide text-zinc-300 sm:text-lg lg:text-xl">
                Who we are -
              </p>
            </motion.div>

            <div className="lg:col-span-8">
              <motion.h2
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="font-heading text-4xl font-normal uppercase leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
              >
                TRANSFORMING YOUR BUSINESS WITH IMPACTFUL ENGINEERING &amp; DESIGN
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
                className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl"
              >
                Guided by our vision to simplify complexity and empower ambitious teams, E26 unites custom software, AI automation, cybersecurity, and digital growth into one cohesive ecosystem.
              </motion.p>

              {/* Quick-jump Service Pills */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.18, ease: 'easeOut' }}
                className="mt-8 flex flex-wrap gap-2"
              >
                {SERVICES.map((service, idx) => {
                  const Icon = service.icon;
                  return (
                    <motion.button
                      key={service.id}
                      type="button"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => scrollToService(idx)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        idx === activeIndex
                          ? 'border-emerald-400 bg-emerald-500/15 text-emerald-300'
                          : 'border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:border-zinc-700 hover:text-white'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 text-emerald-400" />
                      <span>{service.title}</span>
                    </motion.button>
                  );
                })}
              </motion.div>

              {/* Key Metrics */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: 0.24, ease: 'easeOut' }}
                className="mt-12 grid grid-cols-3 gap-8 border-t border-white/10 pt-8"
              >
                <div>
                  <p className="font-heading text-3xl font-bold text-emerald-400 sm:text-4xl">
                    <CountUpNumber target={7} padZero />
                  </p>
                  <p className="mt-1.5 text-xs text-zinc-400 sm:text-sm">Core Practices</p>
                </div>
                <div>
                  <p className="font-heading text-3xl font-bold text-white sm:text-4xl">
                    <CountUpNumber target={100} suffix="+" />
                  </p>
                  <p className="mt-1.5 text-xs text-zinc-400 sm:text-sm">Systems Shipped</p>
                </div>
                <div>
                  <p className="font-heading text-3xl font-bold text-white sm:text-4xl">
                    <CountUpNumber target={24} suffix="/7" />
                  </p>
                  <p className="mt-1.5 text-xs text-zinc-400 sm:text-sm">Active Support</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Split-Screen Sticky Scroll Section */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
          {/* Left Column: Scrolling Services List */}
          <div className="w-full space-y-20 lg:w-1/2 lg:space-y-32 lg:py-10">
            {SERVICES.map((service, index) => {
              const Icon = service.icon;
              const isActive = index === activeIndex;

              return (
                <motion.div
                  key={service.id}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className={`transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                  }`}
                >
                  <div className="mb-5 flex items-center gap-3.5">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-950 text-white shadow-sm`}
                    >
                      <Icon className={`h-6 w-6 ${service.accent}`} />
                    </div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-400">
                      Service {service.number}
                    </span>
                  </div>

                  <h2 className="font-heading text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                    {service.title}
                  </h2>

                  {/* Mobile-only Inline Dark Showcase Card */}
                  <div className="mt-5 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-5 text-white shadow-xl lg:hidden">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                          {service.number} / 07
                        </span>
                        <p className={`mt-1 text-xs font-semibold ${service.accent}`}>
                          {service.tagline}
                        </p>
                      </div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                        <Icon className={`h-5 w-5 ${service.accent}`} />
                      </div>
                    </div>

                    <div className="my-5">
                      <h3 className="font-heading text-xl font-bold text-white">
                        {service.title}
                      </h3>
                      {service.highlights && service.highlights.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {service.highlights.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-zinc-800 bg-zinc-900/90 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {service.stats && service.stats.length > 0 && (
                      <div className="grid grid-cols-3 gap-3 border-t border-zinc-800/80 pt-4">
                        {service.stats.map((stat) => (
                          <div key={stat.label}>
                            <div className={`font-heading text-lg font-bold ${service.accent}`}>
                              {stat.value}
                            </div>
                            <div className="text-[10px] text-zinc-400">{stat.label}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <p className="mt-4 text-base leading-relaxed text-zinc-600">
                    {service.description}
                  </p>

                  {/* Sub-services 2-column list */}
                  <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {service.subServices.map((sub) => (
                      <li
                        key={sub}
                        className="flex items-center gap-2 text-sm font-medium text-zinc-700"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-green-500" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      className="inline-flex items-center gap-2 rounded-full border border-zinc-950 bg-white px-6 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-950 hover:text-white"
                    >
                      <span>Explore</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Sticky Dynamic Visual Showcase */}
          <div className="hidden lg:sticky lg:top-28 lg:block lg:w-1/2">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative min-h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-6 text-white shadow-2xl sm:h-[520px] sm:p-8"
            >
              {/* Subtle background glow */}
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-green-500/10 blur-3xl" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="relative z-10 flex h-full flex-col justify-between"
                >
                  {/* Top Row: Number & Icon */}
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                        {activeService.number} / 07
                      </span>
                      <p className={`mt-1 text-sm font-semibold ${activeService.accent}`}>
                        {activeService.tagline}
                      </p>
                    </div>
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${activeService.accentBorder} ${activeService.accentBg}`}
                    >
                      <ActiveIcon className={`h-7 w-7 ${activeService.accent}`} />
                    </div>
                  </div>

                  {/* Center: Bold Title & Tech Highlights */}
                  <div className="my-auto py-6">
                    <h3 className="font-heading text-3xl font-bold leading-tight tracking-tight text-white xl:text-4xl">
                      {activeService.title}
                    </h3>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {activeService.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-zinc-800 bg-zinc-900/90 px-3.5 py-1.5 font-mono text-xs text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom: 3 Key Stats + Stepper Dots */}
                  <div className="space-y-6">
                    <div className="grid grid-cols-3 gap-4 border-t border-zinc-800/80 pt-6">
                      {activeService.stats.map((stat) => (
                        <div key={stat.label}>
                          <p className={`font-heading text-2xl font-bold ${activeService.accent}`}>
                            {stat.value}
                          </p>
                          <p className="mt-0.5 text-xs text-zinc-400">{stat.label}</p>
                        </div>
                      ))}
                    </div>

                    {/* Interactive Stepper */}
                    <div className="flex items-center justify-between border-t border-zinc-900 pt-4">
                      <div className="flex items-center gap-2">
                        {SERVICES.map((s, idx) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => scrollToService(idx)}
                            aria-label={`Jump to ${s.title}`}
                            className={`h-2 rounded-full transition-all ${
                              idx === activeIndex
                                ? 'w-7 bg-green-500'
                                : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                            }`}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectService(activeService.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 transition hover:text-white"
                      >
                        <span>Start a Build</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-green-400" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
