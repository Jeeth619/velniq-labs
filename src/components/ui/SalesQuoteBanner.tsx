import React from 'react';
import { MessageSquare, CheckCircle2, ArrowRight } from 'lucide-react';
import { getWhatsAppUrl } from '../../lib/whatsapp';
import { SITE_DISCOUNT_PERCENT } from '../../lib/currency';

interface SalesQuoteBannerProps {
  compact?: boolean;
  className?: string;
}

const SALES_MSG =
  "Hello! I have custom requirements for my website. Please connect me with the sales team for a final quotation.";

export const SalesQuoteBanner: React.FC<SalesQuoteBannerProps> = ({
  compact = false,
  className = '',
}) => {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl sm:rounded-3xl border border-brand-400/25 bg-navy-950 text-white ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-950 to-brand-900/80" />
      <div className="absolute -top-16 -right-10 w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-brand-500/20 pointer-events-none" />

      <div
        className={`relative grid grid-cols-1 lg:grid-cols-[1fr_auto] items-center ${
          compact ? 'gap-3 p-3.5 sm:p-4' : 'gap-4 p-4 sm:p-5 md:p-6'
        }`}
      >
        <div className="min-w-0 space-y-2.5 sm:space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400 text-navy-950 text-[10px] font-black uppercase tracking-wider">
              Custom work welcome
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-brand-500/20 text-brand-300 border border-brand-400/30 text-[10px] font-bold uppercase tracking-wider">
              {SITE_DISCOUNT_PERCENT}% OFF · Final quote via sales
            </span>
          </div>

          <h3
            className={`font-extrabold font-display leading-snug tracking-tight ${
              compact ? 'text-base sm:text-lg' : 'text-lg sm:text-xl md:text-2xl'
            }`}
          >
            Custom requirements?{' '}
            <span className="text-brand-300">We’ve got you covered.</span>
          </h3>

          <p
            className={`text-slate-300 leading-relaxed max-w-2xl ${
              compact ? 'text-xs sm:text-[13px]' : 'text-xs sm:text-sm'
            }`}
          >
            Need extra features, unique design, or any special requirement — contact our{' '}
            <strong className="text-white font-semibold">sales team</strong> and get your{' '}
            <strong className="text-white font-semibold">final quotation</strong>. Everything can be
            tailored to your business.
          </p>

          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 pt-0.5">
            {['Any feature request', 'Tailored design', 'Final sales quote'].map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-400 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <a
          href={getWhatsAppUrl(SALES_MSG)}
          target="_blank"
          rel="noopener noreferrer"
          className="group w-full lg:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm shadow-lg shadow-emerald-500/30 transition-transform hover:-translate-y-0.5"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Contact Sales Team</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </a>
      </div>
    </div>
  );
};
