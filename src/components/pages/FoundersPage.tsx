import React from 'react';
import {
  Check,
  Handshake,
  MessageSquare,
  Phone,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';
import {
  FOUNDERS_DISCLAIMER,
  FOUNDERS_PHONE,
  FOUNDERS_WHATSAPP_PARTNER,
  foundersCapabilities,
  foundersProcessSteps,
  getFoundersCallUrl,
  getFoundersWhatsAppUrl,
  hireInsteadRoles,
  partnershipIncludes,
  partnershipModels,
} from '../../data/foundersProgramData';

interface FoundersPageProps {
  onOpenQuoteWizard?: () => void;
}

export const FoundersPage: React.FC<FoundersPageProps> = ({ onOpenQuoteWizard }) => {
  const discoveryUrl = getFoundersCallUrl();
  const partnerUrl = getFoundersWhatsAppUrl(FOUNDERS_WHATSAPP_PARTNER);

  return (
    <div className="pb-14">
      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden bg-navy-950">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=75"
            alt="Founders collaborating with their technical partners"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/95 to-navy-900/85" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-10 sm:pb-14">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-brand-400 font-display text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase">
                Velniq Labs Founders Program
              </p>
              <span className="px-2.5 py-1 rounded-full bg-amber-400 text-navy-950 text-[10px] font-black uppercase tracking-wider">
                By evaluation
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-white tracking-tight leading-[1.1]">
              Your Technical Team. Without Hiring One.
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              Think of us as the tech teammates you can rely on — building websites, apps, AI
              solutions, and cloud infrastructure, then sticking around with long-term support.
            </p>

            <p className="text-sm text-brand-100/90 max-w-2xl leading-relaxed border-l-2 border-brand-400/40 pl-4">
              We keep things founder-friendly: fair development costs, and when it&apos;s a good
              fit, flexible options like revenue sharing or equity — always as a partnership, never
              a hard sell.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={discoveryUrl}
                className="btn-primary px-6 py-3 text-sm"
              >
                <Phone className="w-4 h-4" />
                Book a Discovery Call
              </a>
              <a
                href={partnerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white border-2 border-white/25 bg-white/5 hover:bg-white/12 backdrop-blur-sm transition-all"
              >
                <Handshake className="w-4 h-4 text-brand-400" />
                Partner With Us
              </a>
            </div>
            <p className="text-xs text-slate-400">
              Call {FOUNDERS_PHONE} · or WhatsApp our founder to partner
            </p>
          </div>
        </div>
      </section>

      {/* ─── PROGRAM INTRO ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <ScrollReveal className="lg:col-span-5 space-y-3">
            <p className="text-xs uppercase font-extrabold tracking-widest text-brand-600 dark:text-brand-400">
              Startup Partnership Program
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-display leading-tight">
              Building a startup is hard. Finding a team you trust shouldn&apos;t be.
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              We don&apos;t disappear after delivery. We work alongside you like an in-house tech
              team — steady communication, honest advice, and care for the product you&apos;re
              building.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.06} className="lg:col-span-7">
            <p className="text-xs uppercase font-extrabold tracking-widest text-slate-500 mb-3">
              What our team can take care of
            </p>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
              {foundersCapabilities.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── PARTNERSHIP MODELS ─── */}
      <section className="border-y border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <ScrollReveal className="max-w-xl space-y-2">
            <p className="text-xs uppercase font-extrabold tracking-widest text-brand-600 dark:text-brand-400">
              Partnership models
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-display leading-tight">
              Simple ways to work with us
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Pick what feels right for your stage. We&apos;ll help you choose — no rush.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5 items-stretch">
            {partnershipModels.map((model, i) => (
              <ScrollReveal key={model.id} delay={i * 0.05}>
                <div
                  className={`h-full rounded-2xl p-5 sm:p-6 flex flex-col gap-4 transition-all ${
                    model.highlight
                      ? 'bg-navy-950 text-white border-2 border-brand-500 shadow-lg shadow-brand-500/10'
                      : 'glass-card border border-slate-200/60 dark:border-slate-800'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`text-[10px] font-black uppercase tracking-wider ${
                          model.highlight ? 'text-brand-300' : 'text-brand-600 dark:text-brand-400'
                        }`}
                      >
                        {model.option}
                      </span>
                      {model.highlight && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-400 text-navy-950 text-[10px] font-black uppercase tracking-wider">
                          Most founders pick this
                        </span>
                      )}
                    </div>
                    <h3
                      className={`text-lg font-bold font-display ${
                        model.highlight ? 'text-white' : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {model.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        model.highlight ? 'text-slate-300' : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {model.description}
                    </p>
                  </div>

                  <ul className="space-y-2 mt-auto pt-3 border-t border-white/10 dark:border-slate-800">
                    {model.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-sm">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            model.highlight ? 'text-brand-400' : 'text-emerald-500'
                          }`}
                        />
                        <span
                          className={
                            model.highlight
                              ? 'text-slate-200 font-medium'
                              : 'text-slate-700 dark:text-slate-200 font-medium'
                          }
                        >
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 space-y-8">
        <ScrollReveal className="text-center max-w-xl mx-auto space-y-2">
          <p className="text-xs uppercase font-extrabold tracking-widest text-brand-600 dark:text-brand-400">
            How it works
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-display">
            A clear path — with us beside you
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-3 relative">
          <div className="hidden lg:block absolute top-5 left-[8%] right-[8%] h-px bg-gradient-to-r from-navy-900 via-brand-500 to-brand-400" />
          {foundersProcessSteps.map((proc, i) => (
            <ScrollReveal key={proc.step} delay={i * 0.05} className="relative text-center space-y-2">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-navy-900 text-brand-400 text-xs font-black font-display relative z-10 border-4 border-slate-50 dark:border-slate-950">
                {proc.step}
              </span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
                {proc.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{proc.desc}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ─── WHY FOUNDERS CHOOSE THIS ─── */}
      <section className="bg-navy-950 text-white py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <ScrollReveal className="lg:col-span-5 space-y-3">
              <p className="text-xs uppercase font-extrabold tracking-widest text-brand-400">
                Why founders choose this
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display leading-tight">
                One trusted team. Not six separate hires.
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Hiring a full tech stack is expensive and slow. With us, you get people who already
                work well together — so you can focus on the business with less stress.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.06} className="lg:col-span-7">
              <div className="grid sm:grid-cols-2 gap-2">
                {hireInsteadRoles.map((role) => (
                  <div
                    key={role}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-white/10 bg-white/5"
                  >
                    <X className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span className="text-sm text-slate-300 line-through decoration-slate-600">
                      {role}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-3 px-4 py-3.5 rounded-2xl border border-brand-400/30 bg-brand-500/10">
                <Users className="w-5 h-5 text-brand-400 shrink-0" />
                <p className="text-sm font-semibold text-brand-100">
                  Think of us as your dedicated technology partner—not just another agency.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── DISCLAIMER + PRICING ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 space-y-8">
        <ScrollReveal>
          <blockquote className="max-w-3xl mx-auto text-center space-y-2 px-4">
            <p className="text-xs uppercase font-extrabold tracking-widest text-brand-600 dark:text-brand-400">
              How we engage
            </p>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              {FOUNDERS_DISCLAIMER}
            </p>
          </blockquote>
        </ScrollReveal>

        <ScrollReveal delay={0.06}>
          <div className="max-w-lg mx-auto glass-card rounded-2xl p-6 sm:p-8 border-2 border-brand-500/40 space-y-5 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-brand-500/10 pointer-events-none" />
            <div className="relative space-y-1.5">
              <span className="px-2.5 py-1 rounded-full bg-amber-400 text-navy-950 text-[10px] font-black uppercase tracking-wider">
                Selected startups
              </span>
              <h3 className="text-xl font-extrabold font-display text-slate-900 dark:text-white">
                Startup Partnership
              </h3>
              <p className="text-brand-600 dark:text-brand-400 font-bold">
                Custom fees + Partnership Model
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Available after a friendly evaluation call — we only take on partners we can support well.
              </p>
            </div>

            <ul className="relative space-y-2 border-t border-slate-200 dark:border-slate-800 pt-4">
              {partnershipIncludes.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-200 font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <div className="relative flex flex-col sm:flex-row gap-2.5 pt-1">
              <a
                href={partnerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex-1 justify-center text-sm"
              >
                <MessageSquare className="w-4 h-4" />
                Connect with our Founder
              </a>
              <a
                href={discoveryUrl}
                className="inline-flex items-center justify-center gap-2 flex-1 px-5 py-3 rounded-full text-sm font-bold border-2 border-brand-500/40 text-navy-900 dark:text-brand-300 bg-brand-50 dark:bg-brand-500/10 hover:bg-brand-100 dark:hover:bg-brand-500/20 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Discovery Call
              </a>
            </div>

            {onOpenQuoteWizard && (
              <button
                type="button"
                onClick={onOpenQuoteWizard}
                className="relative w-full text-center text-xs font-semibold text-slate-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
              >
                Or build a standard project quote
                <Zap className="w-3.5 h-3.5 inline ml-1" />
              </button>
            )}
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
