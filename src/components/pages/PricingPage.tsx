import React, { useState } from 'react';
import { Check, X, MessageSquare, Zap, Handshake, ArrowRight } from 'lucide-react';
import { pricingPackages, featureComparison } from '../../data/pricingData';
import { getWhatsAppUrl } from '../../lib/whatsapp';
import { formatINR, getOriginalPrice, SITE_DISCOUNT_PERCENT } from '../../lib/currency';
import { SalesQuoteBanner } from '../ui/SalesQuoteBanner';
import {
  FOUNDERS_WHATSAPP_PARTNER,
  getFoundersWhatsAppUrl,
  partnershipIncludes,
} from '../../data/foundersProgramData';

interface PricingPageProps {
  onOpenQuoteWizard?: () => void;
  setActiveTab?: (tab: string) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onOpenQuoteWizard, setActiveTab }) => {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-brand-500/10 text-brand-600 dark:text-brand-300 border border-brand-500/20">
          Transparent Pricing
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">
          Website Design Cost in India — Affordable Packages
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mx-auto">
          Affordable website packages in INR — clear pricing, no surprises. Limited {SITE_DISCOUNT_PERCENT}% launch discount applied. Need custom features? Ask sales for a final quote.
        </p>
        <span className="inline-flex px-3 py-1.5 rounded-full bg-amber-400 text-navy-950 text-[11px] font-black uppercase tracking-wider">
          {SITE_DISCOUNT_PERCENT}% OFF · Limited offer
        </span>

        {/* Annual / Monthly Switcher */}
        <div className="pt-4 flex items-center justify-center gap-3">
          <span className={`text-xs font-bold ${!isAnnual ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
            Monthly Billing
          </span>
          <button
            onClick={() => setIsAnnual(!isAnnual)}
            className="relative w-14 h-8 bg-slate-300 dark:bg-slate-800 rounded-full p-1 transition-colors focus:outline-none"
          >
            <div
              className={`w-6 h-6 rounded-full bg-brand-600 transition-transform ${
                isAnnual ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
          <span className={`text-xs font-bold flex items-center gap-1.5 ${isAnnual ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
            Annual Plan
            <span className="px-2 py-0.5 text-[10px] font-extrabold bg-amber-400 text-slate-950 rounded-full">
              SAVE 20%
            </span>
          </span>
        </div>
      </div>

      <SalesQuoteBanner compact />

      {/* Package Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {pricingPackages.map((pkg) => {
          const price = isAnnual ? pkg.priceAnnual : pkg.priceMonthly;
          const billingSuffix = isAnnual ? '/year' : '/month';

          const whatsappUrl = getWhatsAppUrl(pkg.whatsappMessage);

          return (
            <div
              key={pkg.id}
              className={`glass-card rounded-3xl p-8 flex flex-col justify-between relative transition-all duration-300 ${
                pkg.popular
                  ? 'border-2 border-brand-500 shadow-2xl md:scale-105 bg-gradient-to-b from-slate-900 to-slate-950 text-white'
                  : 'border border-slate-200/60 dark:border-slate-800'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-navy-900 to-brand-600 text-white text-[11px] font-extrabold uppercase tracking-wider shadow-md">
                  MOST POPULAR PACKAGE
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className={`text-xl font-bold font-display ${pkg.popular ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                    {pkg.name}
                  </h3>
                  <p className={`text-xs mt-1 ${pkg.popular ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>
                    {pkg.tagline}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className={`text-xs line-through ${pkg.popular ? 'text-slate-400' : 'text-slate-400'}`}>
                    {formatINR(getOriginalPrice(price))}{billingSuffix}
                  </div>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className={`text-4xl sm:text-5xl font-black font-display ${pkg.popular ? 'text-brand-300' : 'text-emerald-600 dark:text-emerald-400'}`}>
                      {formatINR(price)}
                    </span>
                    <span className={`text-xs font-semibold ${pkg.popular ? 'text-slate-400' : 'text-slate-500'}`}>
                      {billingSuffix}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-amber-400 text-navy-950 text-[10px] font-black">
                      {SITE_DISCOUNT_PERCENT}% OFF
                    </span>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-3 pt-4 border-t border-slate-200/60 dark:border-slate-800">
                  {pkg.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs">
                      {feat.included ? (
                        <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      ) : (
                        <X className="w-4 h-4 text-slate-400 dark:text-slate-600 flex-shrink-0 mt-0.5" />
                      )}
                      <span className={feat.included ? 'text-slate-700 dark:text-slate-200 font-medium' : 'text-slate-400 dark:text-slate-600 line-through'}>
                        {feat.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-8">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3.5 px-6 rounded-full font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-105 ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-navy-900 via-navy-800 to-brand-600 text-white'
                      : 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{pkg.ctaText}</span>
                </a>
              </div>

            </div>
          );
        })}
      </div>

      {/* Startup Partnership Card */}
      <div className="relative overflow-hidden rounded-3xl border-2 border-brand-500/40 bg-gradient-to-br from-navy-950 via-navy-900 to-brand-900 p-8 sm:p-10 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(0,180,216,0.2),transparent_45%)] pointer-events-none" />
        <div className="relative grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 border border-brand-400/30 text-[10px] font-black uppercase tracking-wider">
                <Handshake className="w-3.5 h-3.5" />
                Founders Program
              </span>
              <span className="px-2.5 py-1 rounded-full bg-amber-400 text-navy-950 text-[10px] font-black uppercase tracking-wider">
                By evaluation
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-display">Startup Partnership</h3>
            <p className="text-brand-300 font-bold text-lg">Custom fees + Partnership Model</p>
            <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
              Dedicated technical team, product development, and flexible commercial structure —
              available only for selected startups after evaluation.
            </p>
            <ul className="grid sm:grid-cols-2 gap-2 pt-1">
              {partnershipIncludes.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-slate-200">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-3">
            <a
              href={getFoundersWhatsAppUrl(FOUNDERS_WHATSAPP_PARTNER)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 rounded-full font-bold text-sm flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg shadow-emerald-500/20 transition-transform hover:scale-[1.02]"
            >
              <MessageSquare className="w-4 h-4" />
              Connect with our Founder
            </a>
            {setActiveTab && (
              <button
                type="button"
                onClick={() => setActiveTab('founders')}
                className="w-full py-3.5 px-6 rounded-full font-bold text-sm flex items-center justify-center gap-2 border-2 border-white/25 bg-white/5 hover:bg-white/10 transition-all"
              >
                View Founders Program
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {onOpenQuoteWizard && (
        <div className="text-center">
          <button onClick={onOpenQuoteWizard} className="btn-primary">
            <Zap className="w-4 h-4" />
            Build a Custom Instant Quote
          </button>
        </div>
      )}

      {/* Feature Comparison Matrix Table */}
      <div className="space-y-8 pt-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-display">
            Comprehensive Feature Matrix
          </h2>
          <p className="text-xs text-slate-500 mt-1">Compare plan capabilities side-by-side</p>
        </div>

        <div className="glass-card rounded-3xl overflow-hidden border border-slate-200/60 dark:border-slate-800 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800">
                <th className="p-4 font-bold text-slate-900 dark:text-white uppercase tracking-wider">Features</th>
                <th className="p-4 font-bold text-slate-900 dark:text-white">Starter</th>
                <th className="p-4 font-bold text-brand-600 dark:text-brand-400">Professional</th>
                <th className="p-4 font-bold text-brand-600 dark:text-brand-400">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/50 dark:divide-slate-800">
              {featureComparison.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors">
                  <td className="p-4 font-medium text-slate-900 dark:text-slate-200">{row.feature}</td>
                  <td className="p-4 text-slate-600 dark:text-slate-400">{row.starter}</td>
                  <td className="p-4 font-semibold text-brand-600 dark:text-brand-300">{row.pro}</td>
                  <td className="p-4 font-semibold text-brand-600 dark:text-brand-300">{row.enterprise}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
