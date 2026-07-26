import React, { useEffect, useState } from 'react';
import {
  ArrowRight, Star, Code, Zap, MessageSquare,
  ChevronDown, ChevronUp, HelpCircle,
  Shield, Gauge, Headphones, Award, Palette, Search, Handshake
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { catalogData } from '../../data/catalogData';
import { servicesData } from '../../data/servicesData';
import { faqData } from '../../data/faqData';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { ScrollReveal } from '../ui/ScrollReveal';
import { LazyImage } from '../ui/LazyImage';
import { getWhatsAppUrl, WHATSAPP_DISPLAY } from '../../lib/whatsapp';
import {
  FOUNDERS_WHATSAPP_PARTNER,
  getFoundersWhatsAppUrl,
} from '../../data/foundersProgramData';
import { SITE_DISCOUNT_PERCENT } from '../../lib/currency';
import { PriceTag } from '../ui/PriceTag';
import { SalesQuoteBanner } from '../ui/SalesQuoteBanner';
import { DigitalMarketingSoonBanner } from '../ui/DigitalMarketingSoonBanner';
import type { TemplateItem } from '../../types';

interface HomeProps {
  setActiveTab: (tab: string) => void;
  onOpenPreview: (template: TemplateItem) => void;
  onOpenQuoteWizard: () => void;
}

const testimonials = [
  {
    name: 'Ananya Sharma',
    role: 'Founder',
    company: 'Sharma Financial Advisors, Bengaluru',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    content: 'Velniq Labs transformed our online presence. Our new corporate website loads in under a second and brought in over ₹10 lakh in consulting inquiries in the first month alone!',
  },
  {
    name: 'Rahul Mehta',
    role: 'Owner',
    company: 'Mehta Fashion Hub, Mumbai',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    content: 'WhatsApp ordering changed everything for our store! Customers browse the catalogue on mobile and place orders instantly. Our conversion rate went up by nearly 3x.',
  },
  {
    name: 'Dr. Priya Nair',
    role: 'Medical Director',
    company: 'CareWell Clinic, Kochi',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80',
    content: 'Very professional and quick delivery. The online appointment booking works perfectly for our patients. Highly recommend Velniq Labs for clinics and hospitals across India!',
  },
];

const whyUs = [
  { icon: Gauge, title: 'Lightning Fast', desc: '95+ Lighthouse scores with optimized builds and CDN-ready assets.' },
  { icon: Palette, title: 'Premium Design', desc: 'Custom branding and conversion-focused layouts for every industry.' },
  { icon: Shield, title: 'Secure & Reliable', desc: 'SSL, backups, and clean code you fully own.' },
  { icon: Headphones, title: 'WhatsApp Support', desc: `Direct chat on ${WHATSAPP_DISPLAY} — quotes in minutes.` },
];

const processSteps = [
  { step: '01', title: 'Discovery', desc: 'Clarify goals and shortlist the right design direction.' },
  { step: '02', title: 'Design', desc: 'Tailor mockups with your brand, content, and features.' },
  { step: '03', title: 'Development', desc: 'Build fast, mobile-first, SEO-ready websites.' },
  { step: '04', title: 'Launch', desc: 'Go live with hosting, handoff, and ongoing support.' },
];

export const Home: React.FC<HomeProps> = ({ setActiveTab, onOpenPreview, onOpenQuoteWizard }) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const featuredTemplates = catalogData.filter((t) => t.featured).slice(0, 4);
  const heroPreviews = catalogData.filter((t) => t.featured || t.popular).slice(0, 3);

  useEffect(() => {
    const id = setInterval(() => {
      setTestimonialIdx((i) => (i + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  const iconForService = (i: number) => {
    const icons = [Code, Palette, Search, Zap];
    const Icon = icons[i % icons.length];
    return <Icon className="w-5 h-5" />;
  };

  return (
    <div className="pb-20">
      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden bg-navy-950">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=75"
            alt="Modern office workspace representing Velniq Labs website design studio"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/95 to-navy-900/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/50" />
        </div>

        <div className="absolute right-0 top-20 w-[280px] h-[280px] rounded-full bg-brand-500/15 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-8 sm:pb-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Copy */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-5 sm:space-y-6"
            >
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-brand-400 font-display text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase">
                  Velniq Labs
                </p>
                <span className="px-2.5 py-1 rounded-full bg-amber-400 text-navy-950 text-[10px] font-black uppercase tracking-wider">
                  {SITE_DISCOUNT_PERCENT}% OFF launch offer
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTab('founders')}
                  className="px-2.5 py-1 rounded-full border border-brand-400/50 bg-brand-500/15 text-brand-200 text-[10px] font-bold uppercase tracking-wider hover:bg-brand-500/25 transition-colors"
                >
                  Founders Program
                </button>
                <span className="px-2.5 py-1 rounded-full border border-amber-400/50 bg-amber-400/10 text-amber-200 text-[10px] font-bold uppercase tracking-wider">
                  Digital Marketing · Launching Soon
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] xl:text-6xl font-extrabold font-display text-white tracking-tight leading-[1.08]">
                Where Great Design Meets Business Growth
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
                Remote-first design studio based in India. Custom sites, e-commerce & landing pages — quote us on WhatsApp. Digital Marketing is launching soon.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button onClick={() => setActiveTab('catalog')} className="btn-primary px-7 py-3.5 text-sm sm:text-base">
                  View Designs
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={onOpenQuoteWizard}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold text-white border-2 border-white/25 bg-white/5 hover:bg-white/12 backdrop-blur-sm transition-all"
                >
                  <Zap className="w-5 h-5 text-brand-400" />
                  Get Free Quote
                </button>
              </div>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                Or chat on WhatsApp · {WHATSAPP_DISPLAY}
              </a>
            </motion.div>

            {/* Preview stack — fills empty right space */}
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative hidden md:block"
            >
              <div className="relative h-[340px] lg:h-[400px]">
                {heroPreviews.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenPreview(item)}
                    className="absolute overflow-hidden rounded-2xl border border-white/15 bg-navy-900 shadow-2xl shadow-black/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 transition-transform hover:-translate-y-1 hover:z-20"
                    style={{
                      width: '78%',
                      top: `${i * 18}%`,
                      left: i === 0 ? '8%' : i === 1 ? '18%' : '4%',
                      zIndex: 3 - i,
                      transform: `rotate(${(i - 1) * 2.5}deg)`,
                    }}
                  >
                    <div className="relative aspect-[16/10]">
                      <LazyImage
                        src={item.previewUrl}
                        alt={`${item.name} — ${item.category} website design preview`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 flex items-end justify-between gap-2">
                        <div className="min-w-0 text-left">
                          <p className="text-[10px] uppercase tracking-wider text-brand-300 font-bold">{item.category}</p>
                          <p className="text-xs sm:text-sm font-bold text-white font-display truncate">{item.name}</p>
                        </div>
                        <PriceTag price={item.startingPrice} light />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              <p className="mt-3 text-center text-[11px] text-slate-400">
                Tap a preview · {catalogData.length}+ designs in catalog
              </p>
            </motion.div>
          </div>
        </div>

        {/* Stats pulled into hero — no dead gap */}
        <div className="relative z-10 border-t border-white/10 bg-navy-950/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
            <div className="grid grid-cols-3 gap-4 sm:gap-8">
              {[
                { value: 10, suffix: '+', label: 'Projects Completed' },
                { value: 10, suffix: '+', label: 'Happy Clients' },
                { value: 2, suffix: '+', label: 'Years Experience' },
              ].map((stat) => (
                <div key={stat.label} className="text-center sm:text-left space-y-0.5">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    className="text-2xl sm:text-3xl font-black font-display text-brand-400"
                  />
                  <div className="text-[9px] sm:text-[11px] uppercase font-bold tracking-wider text-slate-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 space-y-12">
        <ScrollReveal className="max-w-xl space-y-3">
          <p className="text-xs uppercase font-extrabold tracking-widest text-brand-600 dark:text-brand-400">What we do</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display leading-tight">
            Website design that grows your business
          </h2>
        </ScrollReveal>

        <DigitalMarketingSoonBanner compact />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-0 divide-y divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800">
          {servicesData.filter((s) => !s.comingSoon).slice(0, 4).map((srv, i) => (
            <ScrollReveal key={srv.id} delay={i * 0.06}>
              <button
                type="button"
                onClick={() => setActiveTab('services')}
                className="w-full text-left py-8 flex gap-5 group hover:bg-brand-50/50 dark:hover:bg-brand-500/5 transition-colors px-2 -mx-2 rounded-xl"
              >
                <span className="mt-1 w-10 h-10 rounded-xl bg-navy-900 text-brand-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  {iconForService(i)}
                </span>
                <span className="space-y-1.5 min-w-0">
                  <span className="flex items-center justify-between gap-3">
                    <span className="text-lg font-bold text-slate-900 dark:text-white font-display group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                      {srv.title}
                    </span>
                    <span className="text-xs font-bold text-slate-400 shrink-0">
                      From <PriceTag price={srv.startingPrice} />
                      {srv.priceSuffix || ''}
                    </span>
                  </span>
                  <span className="block text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{srv.shortDesc}</span>
                </span>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ─── FOUNDERS PROGRAM TEASER ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-navy-950 text-white px-6 py-10 sm:px-12 sm:py-14">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(0,180,216,0.22),transparent_50%)] pointer-events-none" />
            <div className="relative grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 border border-brand-400/30 text-[10px] font-black uppercase tracking-wider">
                    <Handshake className="w-3.5 h-3.5" />
                    Velniq Labs Founders Program
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display leading-tight">
                  A tech team founders can trust
                </h2>
                <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                  We partner with high-potential founders as your technology teammates —
                  end-to-end development with flexible models that can include project fees,
                  equity, or revenue sharing when it&apos;s a good fit.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('founders')}
                  className="btn-primary justify-center"
                >
                  Explore Partnership
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={getFoundersWhatsAppUrl(FOUNDERS_WHATSAPP_PARTNER)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white border-2 border-white/20 bg-white/5 hover:bg-white/10 transition-all"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  Connect with our Founder
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ─── FEATURED DESIGNS ─── */}
      <section className="bg-navy-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <ScrollReveal>
              <p className="text-xs uppercase font-extrabold tracking-widest text-brand-400">Design catalog</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display mt-2">Featured website designs</h2>
            </ScrollReveal>
            <button onClick={() => setActiveTab('catalog')} className="btn-primary self-start sm:self-auto text-xs">
              View all designs
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredTemplates.map((item, i) => (
              <ScrollReveal key={item.id} delay={i * 0.05}>
                <button
                  type="button"
                  onClick={() => onOpenPreview(item)}
                  className="group text-left w-full overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-navy-800">
                    <LazyImage
                      src={item.previewUrl}
                      alt={`${item.name} — ${item.category} website design preview`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
                    <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider text-white/90">
                      {item.category}
                    </span>
                    <span className="absolute top-3 right-3">
                      <PriceTag price={item.startingPrice} light />
                    </span>
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="font-bold font-display text-sm line-clamp-1 group-hover:text-brand-300 transition-colors">
                        {item.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-[11px] text-white/60 mt-1 group-hover:text-brand-400 transition-colors">
                        Preview <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>

          <div className="pt-2 sm:pt-4">
            <SalesQuoteBanner compact />
          </div>
        </div>
      </section>

      {/* ─── WHY US ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <ScrollReveal className="lg:col-span-5 space-y-4">
            <p className="text-xs uppercase font-extrabold tracking-widest text-brand-600 dark:text-brand-400">Why Velniq Labs</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display leading-tight">
              Built for trust, speed & conversions
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              An independent, remote-first studio — no bloated agency overhead, just direct WhatsApp communication and solid delivery.
            </p>
            <button onClick={onOpenQuoteWizard} className="btn-secondary mt-2">
              <Zap className="w-4 h-4 text-brand-600" />
              Get Free Quote
            </button>
          </ScrollReveal>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-8">
            {whyUs.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.06}>
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white font-display">{item.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROCESS ─── */}
      <section className="border-y border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <ScrollReveal className="text-center max-w-xl mx-auto space-y-3">
            <p className="text-xs uppercase font-extrabold tracking-widest text-brand-600 dark:text-brand-400">How we work</p>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white font-display">
              Discovery → Design → Development → Launch
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6 relative">
            <div className="hidden md:block absolute top-6 left-[12%] right-[12%] h-px bg-gradient-to-r from-navy-900 via-brand-500 to-brand-400" />
            {processSteps.map((proc, i) => (
              <ScrollReveal key={proc.step} delay={i * 0.08} className="relative text-center md:text-left space-y-3">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-navy-900 text-brand-400 text-sm font-black font-display relative z-10 border-4 border-slate-50 dark:border-slate-900">
                  {proc.step}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white font-display">{proc.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{proc.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-navy-950 text-white px-6 py-14 sm:px-14 sm:py-16">
            <div className="absolute top-0 right-0 w-56 h-56 bg-brand-500/15 rounded-full pointer-events-none" />
            <div className="relative max-w-3xl mx-auto text-center space-y-8 min-h-[260px] flex flex-col justify-center">
              <div className="flex items-center justify-center gap-1 text-brand-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-400" />
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonialIdx}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-8"
                >
                  <p className="text-xl sm:text-2xl lg:text-3xl font-display font-medium text-slate-100 leading-snug tracking-tight">
                    "{testimonials[testimonialIdx].content}"
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <LazyImage
                      src={testimonials[testimonialIdx].avatar}
                      alt={testimonials[testimonialIdx].name}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-brand-500/50"
                    />
                    <div className="text-left">
                      <h5 className="font-bold text-sm font-display">{testimonials[testimonialIdx].name}</h5>
                      <p className="text-xs text-slate-400">
                        {testimonials[testimonialIdx].role}, {testimonials[testimonialIdx].company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-center gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setTestimonialIdx(idx)}
                    aria-label={`Show review ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      testimonialIdx === idx ? 'bg-brand-400 w-8' : 'bg-white/20 w-4 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ─── FAQ ─── */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-8">
        <ScrollReveal className="text-center space-y-3">
          <p className="text-xs uppercase font-extrabold tracking-widest text-brand-600 dark:text-brand-400">FAQ</p>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white font-display">Common questions</h2>
        </ScrollReveal>

        <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
          {faqData.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full py-5 text-left font-bold text-sm text-slate-900 dark:text-white flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-brand-500 shrink-0" />
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-brand-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="overflow-hidden">
                    <p className="pb-5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed pl-6">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy-950 via-navy-900 to-brand-800 p-10 sm:p-16 text-center space-y-6">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(0,180,216,0.25),transparent_55%)] pointer-events-none" />
            <Award className="relative w-8 h-8 text-brand-400 mx-auto" />
            <h2 className="relative text-3xl sm:text-4xl font-extrabold text-white font-display">
              Ready to launch your website?
            </h2>
            <p className="relative text-slate-300 text-sm max-w-md mx-auto">
              Browse designs or message us on WhatsApp for a free consultation — no office visit needed.
            </p>
            <div className="relative flex flex-wrap items-center justify-center gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 transition-all"
              >
                <MessageSquare className="w-5 h-5" />
                Chat on WhatsApp
              </a>
              <button onClick={() => setActiveTab('catalog')} className="btn-primary">
                View Designs
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
