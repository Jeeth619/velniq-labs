import React, { useState } from 'react';
import { Check, MessageSquare, Shield, Zap } from 'lucide-react';
import { catalogData } from '../../data/catalogData';
import { LazyImage } from '../ui/LazyImage';
import { SITE_DISCOUNT_PERCENT } from '../../lib/currency';
import { getWhatsAppUrl, WHATSAPP_DISPLAY } from '../../lib/whatsapp';
import { LEADS_EMAIL } from '../../lib/site';
import { pushLocalLead, trackEvent, trackWhatsAppClick } from '../../lib/analytics';

const AD_WHATSAPP_MESSAGE =
  'Hi, I saw your ad and want a free quote';

const projectTypes = ['Business site', 'E-commerce', 'Clinic', 'Education', 'SaaS'] as const;
const budgetRanges = [
  'Under ₹20,000',
  '₹20,000 – ₹40,000',
  '₹40,000 – ₹75,000',
  '₹75,000+',
  'Not sure yet',
] as const;

export const GetQuotePage: React.FC = () => {
  const previews = catalogData.filter((t) => t.featured || t.popular).slice(0, 3);
  const whatsappUrl = getWhatsAppUrl(AD_WHATSAPP_MESSAGE);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const handleWhatsAppCta = () => {
    trackWhatsAppClick('get_quote_hero');
    void trackEvent('ad_cta_click', { placement: 'get_quote_hero' });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const businessType = String(data.get('businessType') || '').trim();
    const budget = String(data.get('budget') || '').trim();
    const projectType = String(data.get('projectType') || '').trim();

    setSending(true);

    const lead = {
      name,
      businessType,
      budget,
      projectType,
      source: 'get-quote',
      ts: new Date().toISOString(),
    };

    pushLocalLead(lead);
    await trackEvent('generate_lead', {
      business_type: businessType,
      budget,
      project_type: projectType,
      source: 'get-quote',
    });

    try {
      const fd = new FormData();
      fd.append('name', name);
      fd.append('businessType', businessType);
      fd.append('budget', budget);
      fd.append('projectType', projectType);
      fd.append('_subject', 'Velniq Labs Lead — Get Quote (Ad)');
      fd.append('_captcha', 'false');
      await fetch(`https://formsubmit.co/ajax/${LEADS_EMAIL}`, {
        method: 'POST',
        body: fd,
        headers: { Accept: 'application/json' },
      });
    } catch {
      /* continue to WhatsApp */
    }

    const waMessage = `Hi, I saw your ad and want a free quote.\n\nName: ${name}\nBusiness: ${businessType}\nProject: ${projectType}\nBudget: ${budget}`;
    trackWhatsAppClick('get_quote_form');
    window.open(getWhatsAppUrl(waMessage), '_blank', 'noopener,noreferrer');

    setDone(true);
    setSending(false);
    form.reset();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-16">
      <header className="fixed top-0 inset-x-0 z-40 bg-navy-950/95 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 text-white font-bold text-sm font-display">
            <img src="/velniq-labs-logo.png" alt="Velniq Labs" className="w-8 h-8 rounded-lg object-cover bg-white" width={32} height={32} />
            Velniq Labs
          </a>
          <span className="text-[10px] font-black uppercase tracking-wider text-amber-300">
            {SITE_DISCOUNT_PERCENT}% OFF
          </span>
        </div>
      </header>

      {/* Compact ad hero — mobile first, minimal motion */}
      <section className="bg-navy-950 text-white">
        <div className="max-w-lg mx-auto px-4 pt-20 pb-10 sm:pt-24 sm:pb-12 space-y-5">
          <div className="flex flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-full bg-amber-400 text-navy-950 text-[10px] font-black uppercase tracking-wider">
              {SITE_DISCOUNT_PERCENT}% OFF Launch Offer
            </span>
            <span className="px-2.5 py-1 rounded-full border border-white/20 text-[10px] font-bold uppercase tracking-wider text-slate-200">
              Remote-first studio in India
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight leading-tight">
            Get your website designed — {SITE_DISCOUNT_PERCENT}% off for a limited time
          </h1>

          <p className="text-sm text-slate-300 leading-relaxed">
            Custom business sites, e-commerce stores & landing pages. Chat on WhatsApp for a free
            quote — usually replies within minutes.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppCta}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-base py-4 px-6 shadow-lg shadow-emerald-500/30 transition-colors"
          >
            <MessageSquare className="w-5 h-5" />
            Get Free Quote on WhatsApp
          </a>

          <p className="text-center text-xs text-slate-400">
            Direct line · {WHATSAPP_DISPLAY}
          </p>

          <ul className="grid grid-cols-1 gap-2 pt-1">
            {[
              'Transparent INR pricing',
              'Mobile-first, fast websites',
              'No office visit needed',
            ].map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm text-slate-200">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Trust / portfolio snippets */}
      <section className="max-w-lg mx-auto px-4 py-8 space-y-4">
        <h2 className="text-lg font-extrabold font-display text-slate-900 dark:text-white">
          Recent design work
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {previews.map((item) => (
            <div key={item.id} className="rounded-xl overflow-hidden aspect-[4/3] bg-slate-200 dark:bg-slate-800">
              <LazyImage
                src={item.previewUrl}
                alt={`${item.name} — ${item.category} website design preview`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
        <div className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
          <Shield className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
          Trusted by founders & small businesses across India. You own your code and domain.
        </div>
      </section>

      {/* Lead form */}
      <section className="max-w-lg mx-auto px-4 pb-8">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="text-lg font-extrabold font-display text-slate-900 dark:text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-brand-500" />
              Prefer a short form?
            </h2>
            <p className="text-xs text-slate-500">
              We&apos;ll open WhatsApp with your details filled in so you can send instantly.
            </p>
          </div>

          {done ? (
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-4 text-sm text-emerald-700 dark:text-emerald-300">
              Thanks — WhatsApp should be open. Send the message to finish your quote request.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Name *</span>
                <input
                  name="name"
                  required
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-500/40"
                  placeholder="Your name"
                  autoComplete="name"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Business type *
                </span>
                <input
                  name="businessType"
                  required
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-500/40"
                  placeholder="e.g. Clinic, Boutique, Coaching"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Project type *
                </span>
                <select
                  name="projectType"
                  required
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-500/40"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select…
                  </option>
                  {projectTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Budget range *
                </span>
                <select
                  name="budget"
                  required
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-500/40"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select…
                  </option>
                  {budgetRanges.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="submit"
                disabled={sending}
                className="btn-primary w-full justify-center py-3.5 disabled:opacity-60"
              >
                {sending ? 'Sending…' : 'Submit & Continue on WhatsApp'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
