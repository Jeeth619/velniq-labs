import React from 'react';
import { MessageSquare, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { getWhatsAppUrl, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../../lib/whatsapp';
import { BrandLogo } from '../ui/BrandLogo';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  onOpenQuoteWizard: () => void;
  onOpenLegal?: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenQuoteWizard, onOpenLegal }) => {
  const handleNav = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-brand-600/10 rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-brand-600/10 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Callout Card */}
        <div className="bg-gradient-to-r from-navy-900 via-brand-900 to-slate-900 border border-brand-500/30 rounded-3xl p-8 sm:p-10 mb-16 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="inline-block px-3 py-1 bg-brand-500/20 text-brand-400 font-semibold text-xs rounded-full uppercase tracking-wider mb-3">
              Ready to grow your business?
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-sans">
              Let's Build Your Dream Website Today
            </h3>
            <p className="text-slate-400 text-sm mt-2 max-w-xl">
              Get a custom design preview and exact quote within 15 minutes on WhatsApp. No obligations.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 transition-all hover:scale-105"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Chat on WhatsApp</span>
            </a>
            <button
              onClick={onOpenQuoteWizard}
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition-all"
            >
              <span>Instant Quote Builder</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <BrandLogo dark />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-md">
              We are a Website Design studio creating high-converting, lightning-fast digital experiences. Digital Marketing (PPC & Ads) is launching soon.
            </p>
            <div className="flex items-center gap-3">
              <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-500/50 transition-colors" aria-label="WhatsApp">
                <MessageSquare className="w-5 h-5" />
              </a>
              <a href={`tel:+${WHATSAPP_NUMBER}`} className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-brand-400 hover:border-brand-500/50 transition-colors" aria-label="Call">
                <Phone className="w-5 h-5" />
              </a>
              <a href="mailto:hello@velniqlabs.com" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-purple-400 hover:border-purple-500/50 transition-colors" aria-label="Email">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              {['home', 'catalog', 'services', 'portfolio', 'pricing', 'founders', 'careers', 'about', 'contact'].map((tab) => (
                <li key={tab}>
                  <button 
                    onClick={() => handleNav(tab)}
                    className="hover:text-brand-400 transition-colors capitalize text-slate-400"
                  >
                    {tab === 'catalog' ? 'Design Catalog' : tab === 'founders' ? 'Founders Program' : tab === 'careers' ? 'Careers' : tab}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><button onClick={() => handleNav('services')} className="hover:text-brand-400 transition-colors text-left">Custom Website Design</button></li>
              <li><button onClick={() => handleNav('services')} className="hover:text-brand-400 transition-colors text-left">E-Commerce Stores</button></li>
              <li><button onClick={() => handleNav('services')} className="hover:text-brand-400 transition-colors text-left">UI/UX & Branding</button></li>
              <li><button onClick={() => handleNav('services')} className="hover:text-brand-400 transition-colors text-left">Digital Marketing <span className="text-amber-400 text-[10px] font-bold ml-1">SOON</span></button></li>
              <li><button onClick={() => handleNav('services')} className="hover:text-brand-400 transition-colors text-left">Hosting & Maintenance</button></li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Contact Agency</h4>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MessageSquare className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors font-semibold text-slate-200">
                  {WHATSAPP_DISPLAY}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <span>hello@velniqlabs.com</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-400 mt-1 flex-shrink-0" />
                <span>Remote-first studio · Based in India</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Velniq Labs. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => onOpenLegal?.('privacy')} className="hover:text-slate-300 transition-colors">Privacy Policy</button>
            <button type="button" onClick={() => onOpenLegal?.('terms')} className="hover:text-slate-300 transition-colors">Terms of Service</button>
            <button type="button" onClick={() => handleNav('admin')} className="hover:text-slate-300 transition-colors opacity-60">Admin</button>
          </div>
        </div>

      </div>
    </footer>
  );
};
