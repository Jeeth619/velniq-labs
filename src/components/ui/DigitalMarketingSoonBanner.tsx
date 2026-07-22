import React from 'react';
import { Rocket, Bell, ArrowRight } from 'lucide-react';
import { getWhatsAppUrl } from '../../lib/whatsapp';

interface DigitalMarketingSoonBannerProps {
  compact?: boolean;
  className?: string;
}

const WAITLIST_MSG =
  "Hello! I'd like to join the waitlist for Velniq Labs Digital Marketing (PPC / Ads). Please notify me when it launches.";

export const DigitalMarketingSoonBanner: React.FC<DigitalMarketingSoonBannerProps> = ({
  compact = false,
  className = '',
}) => {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl sm:rounded-3xl border border-amber-400/30 bg-navy-950 text-white ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-950 to-slate-900" />
      <div className="absolute -top-20 -right-16 w-56 h-56 rounded-full bg-amber-400/15 pointer-events-none" />
      <div className="absolute -bottom-16 -left-10 w-44 h-44 rounded-full bg-cyan-500/10 pointer-events-none" />

      <div
        className={`relative flex flex-col sm:flex-row sm:items-center gap-4 ${
          compact ? 'p-4 sm:p-5' : 'p-5 sm:p-7'
        }`}
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-navy-950 shadow-lg shadow-amber-400/20">
          <Rocket className="w-6 h-6" />
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-amber-400 text-navy-950 text-[10px] font-black uppercase tracking-wider">
              Launching Soon
            </span>
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              New service
            </span>
          </div>
          <h3
            className={`font-extrabold font-display tracking-tight ${
              compact ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'
            }`}
          >
            Digital Marketing is launching soon
          </h3>
          <p className={`text-slate-300 leading-relaxed ${compact ? 'text-xs' : 'text-sm'} max-w-2xl`}>
            Google Ads, Meta Ads, retargeting & growth campaigns are on the way. Websites are live now —
            marketing joins next. Join the waitlist and we’ll ping you on WhatsApp.
          </p>
        </div>

        <a
          href={getWhatsAppUrl(WAITLIST_MSG)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 shrink-0 px-5 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-navy-950 font-bold text-sm transition-colors"
        >
          <Bell className="w-4 h-4" />
          <span>Notify Me</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
