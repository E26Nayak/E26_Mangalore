import React from 'react';
import {
  Globe,
  ShoppingCart,
  Bot,
  Smartphone,
  Sparkles,
  TrendingUp,
  Layers,
  Utensils,
  PhoneCall,
  BookOpen,
  Gift,
  Building2,
} from 'lucide-react';

interface BrandWorkItem {
  name: string;
  work: string;
  styleClass: string;
  icon: React.ElementType;
  url?: string;
}

const ROW_1: BrandWorkItem[] = [
  {
    name: 'Lamiya Alkhaleej',
    work: 'Corporate Web Platform',
    styleClass: 'font-heading font-bold tracking-tight',
    icon: Building2,
    url: 'https://www.lamiyaalkhaleej.com/',
  },
  {
    name: 'MMART',
    work: 'Supermarket POS & ERP',
    styleClass: 'font-heading font-extrabold tracking-widest uppercase',
    icon: ShoppingCart,
  },
  {
    name: 'Floriva Gifts',
    work: 'Australia Ecommerce Store',
    styleClass: 'font-heading font-semibold tracking-tight italic',
    icon: Gift,
    url: 'https://florivagifts.com/',
  },
  {
    name: 'TAWAKKAL',
    work: 'Android App · Google Play',
    styleClass: 'font-mono font-bold tracking-[0.18em]',
    icon: Smartphone,
    url: 'https://play.google.com/store/apps/details?id=com.tawakkalmuslim',
  },
  {
    name: 'CleanPro',
    work: 'Booking & Lead Platform',
    styleClass: 'font-heading font-bold tracking-normal',
    icon: Sparkles,
    url: 'https://cleanpro-seven.vercel.app',
  },
];

const ROW_2: BrandWorkItem[] = [
  {
    name: 'Abrar Caterers',
    work: 'Website & Ordering App',
    styleClass: 'font-heading font-semibold tracking-tight',
    icon: Utensils,
    url: 'https://www.abrarcaterers.com/',
  },
  {
    name: 'AL MIRATH',
    work: 'UAE Growth & Branding',
    styleClass: 'font-heading font-bold tracking-[0.15em] uppercase',
    icon: Globe,
    url: 'https://www.almirath.ae/',
  },
  {
    name: 'BrightLeaf',
    work: 'SEO & Paid Campaigns',
    styleClass: 'font-heading font-bold tracking-tight',
    icon: TrendingUp,
    url: 'https://brightleaf.com/',
  },
  {
    name: 'Alfiya',
    work: 'Custom React Web App',
    styleClass: 'font-heading font-semibold italic tracking-wide',
    icon: Layers,
  },
  {
    name: 'LAYAN PRODUCTS',
    work: 'B2B Product Catalogue',
    styleClass: 'font-mono font-bold tracking-wider text-sm sm:text-base',
    icon: Layers,
  },
];

const ROW_3: BrandWorkItem[] = [
  {
    name: 'Floriva AI',
    work: '24/7 WhatsApp & Flower Bot',
    styleClass: 'font-heading font-bold tracking-tight',
    icon: Bot,
    url: 'https://florivagifts.com/',
  },
  {
    name: 'E26 IVR AI',
    work: 'AI Inbound Calling System',
    styleClass: 'font-mono font-bold tracking-widest',
    icon: PhoneCall,
  },
  {
    name: 'Madrasa Connect',
    work: 'Institution Management App',
    styleClass: 'font-heading font-semibold tracking-tight',
    icon: BookOpen,
  },
  {
    name: 'Abrar Kitchens',
    work: 'Restaurant Mobile App',
    styleClass: 'font-heading font-bold tracking-normal',
    icon: Smartphone,
  },
  {
    name: 'E26 AI Desk',
    work: 'Intelligent Lead Assistant',
    styleClass: 'font-mono font-semibold tracking-wider',
    icon: Bot,
    url: 'https://www.e26media.com/',
  },
];

const BrandItem: React.FC<{ item: BrandWorkItem }> = ({ item }) => {
  const Icon = item.icon;
  const content = (
    <div className="group relative flex flex-col items-center justify-center px-6 py-3 sm:px-10">
      <div className="flex items-center gap-2.5 text-zinc-700 transition-all duration-300 group-hover:scale-105 group-hover:text-zinc-950">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 text-zinc-600 transition-colors group-hover:border-green-500/40 group-hover:bg-green-50 group-hover:text-green-600">
          <Icon className="h-4 w-4" />
        </span>
        <span className={`text-lg sm:text-xl md:text-2xl ${item.styleClass}`}>
          {item.name}
        </span>
      </div>
      <span className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400 transition-colors group-hover:text-green-600">
        {item.work}
      </span>
    </div>
  );

  if (item.url) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${item.name} — ${item.work}`}
        className="shrink-0 focus:outline-none"
      >
        {content}
      </a>
    );
  }

  return <div className="shrink-0">{content}</div>;
};

export const BrandsMarqueeSection: React.FC = () => {
  return (
    <section
      id="brands-work"
      className="relative overflow-hidden bg-white pb-6 pt-10 sm:pb-8 sm:pt-12"
    >
      {/* Centered Section Title */}
      <div className="mx-auto mb-6 max-w-5xl px-6 text-center sm:mb-8">
        <h2 className="font-heading text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
          Brands &amp; Systems We&apos;ve Built
        </h2>
        <p className="mt-1.5 font-mono text-sm uppercase tracking-[0.18em] text-zinc-500 sm:text-base">
          Live websites, custom software, mobile apps &amp; AI solutions in production
        </p>
      </div>

      {/* Left & Right Soft Edge Fade Masks */}
      <div className="pointer-events-none absolute bottom-0 left-0 top-24 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-32" />
      <div className="pointer-events-none absolute bottom-0 right-0 top-24 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32" />

      {/* 2-Row Animated Brand & Completed Work Marquee */}
      <div className="space-y-4 sm:space-y-5">
        {/* Row 1: Left -> Right */}
        <div className="overflow-hidden">
          <div className="animate-marquee-ltr flex items-center gap-4 sm:gap-8">
            {[...ROW_1, ...ROW_1, ...ROW_1, ...ROW_1].map((item, idx) => (
              <BrandItem key={`r1-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2: Right -> Left */}
        <div className="overflow-hidden">
          <div className="animate-marquee-rtl flex items-center gap-4 sm:gap-8">
            {[...ROW_2, ...ROW_2, ...ROW_2, ...ROW_2].map((item, idx) => (
              <BrandItem key={`r2-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
