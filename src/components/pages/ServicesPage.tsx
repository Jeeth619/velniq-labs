import React from 'react';
import { 
  Layout, ShoppingBag, RefreshCw, Palette, Search, TrendingUp, Sparkles, ShieldCheck,
  PenTool, Server, CheckCircle, ArrowRight, MessageSquare, Clock
} from 'lucide-react';
import { servicesData } from '../../data/servicesData';
import { getWhatsAppUrl } from '../../lib/whatsapp';
import { formatINR } from '../../lib/currency';
import { PriceTag } from '../ui/PriceTag';
import { SalesQuoteBanner } from '../ui/SalesQuoteBanner';
import { DigitalMarketingSoonBanner } from '../ui/DigitalMarketingSoonBanner';

interface ServicesPageProps {
  onOpenQuoteWizard: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenQuoteWizard }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout': return <Layout className="w-6 h-6" />;
      case 'ShoppingBag': return <ShoppingBag className="w-6 h-6" />;
      case 'RefreshCw': return <RefreshCw className="w-6 h-6" />;
      case 'Palette': return <Palette className="w-6 h-6" />;
      case 'Search': return <Search className="w-6 h-6" />;
      case 'TrendingUp': return <TrendingUp className="w-6 h-6" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />;
      case 'PenTool': return <PenTool className="w-6 h-6" />;
      case 'Server': return <Server className="w-6 h-6" />;
      default: return <Layout className="w-6 h-6" />;
    }
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-brand-500/10 text-brand-600 dark:text-brand-300 border border-brand-500/20">
          Agency Core Services
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">
          E-Commerce Website Developer & Custom Web Design Services in India
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mx-auto">
          Custom websites, e-commerce, UI/UX, SEO setup & branding — available now. Digital Marketing (PPC & Ads) is launching soon.
        </p>
      </div>

      <DigitalMarketingSoonBanner compact />
      <SalesQuoteBanner compact />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {servicesData.map((service) => {
          const waitlistUrl = getWhatsAppUrl(
            `Hello! I'd like to join the waitlist for "${service.title}". Please notify me when it launches.`
          );
          const whatsappUrl = getWhatsAppUrl(
            `Hello! I'm interested in your "${service.title}" service (offer from ${formatINR(service.startingPrice)}${service.priceSuffix || ''}). I may have custom requirements — please share the final quotation.`
          );

          return (
            <div
              key={service.id}
              className={`glass-card rounded-3xl p-8 space-y-6 flex flex-col justify-between transition-all border h-full ${
                service.comingSoon
                  ? 'border-amber-400/40'
                  : 'border-slate-200/60 dark:border-slate-800 hover:shadow-xl'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div
                    className={`w-14 h-14 rounded-2xl text-white flex items-center justify-center shadow-lg ${
                      service.comingSoon
                        ? 'bg-gradient-to-tr from-amber-600 to-amber-400'
                        : 'bg-gradient-to-tr from-navy-900 to-brand-600'
                    }`}
                  >
                    {getIcon(service.iconName)}
                  </div>
                  {service.badge && (
                    <span className="px-3 py-1 bg-amber-400 text-slate-950 font-black text-xs rounded-full">
                      {service.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white font-sans">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {service.fullDesc}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-200/60 dark:border-slate-800">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
                    {service.comingSoon ? 'Coming With Launch:' : "What's Included:"}
                  </span>
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle
                        className={`w-4 h-4 flex-shrink-0 ${
                          service.comingSoon ? 'text-amber-500' : 'text-emerald-500'
                        }`}
                      />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-bold font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between gap-3">
                <div>
                  {service.comingSoon ? (
                    <>
                      <span className="text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400 mb-1 inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Coming soon
                      </span>
                      <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Pricing on launch</p>
                    </>
                  ) : (
                    <>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Starting From</span>
                      <PriceTag price={service.startingPrice} size="md" />
                      {service.priceSuffix && (
                        <span className="text-xs text-slate-500 ml-1">{service.priceSuffix}</span>
                      )}
                    </>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {service.comingSoon ? (
                    <a
                      href={waitlistUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-navy-950 font-bold text-xs flex items-center gap-1.5 shadow-md"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Join Waitlist</span>
                    </a>
                  ) : (
                    <>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Inquire</span>
                      </a>
                      <button
                        onClick={onOpenQuoteWizard}
                        className="px-4 py-2.5 rounded-full bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md"
                      >
                        <span>Get Quote</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
