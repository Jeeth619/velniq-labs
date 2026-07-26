import React, { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { getWhatsAppUrl, WHATSAPP_DISPLAY } from '../../lib/whatsapp';
import { trackWhatsAppClick } from '../../lib/analytics';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const whatsappUrl = getWhatsAppUrl();

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-[min(20rem,calc(100vw-2rem))] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white overflow-hidden flex items-center justify-center">
                  <img src="/velniq-labs-logo.png" alt="Velniq Labs" className="w-full h-full object-cover" />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-emerald-700 rounded-full" />
              </div>
              <div>
                <h4 className="font-bold text-sm leading-tight">Velniq Labs Support</h4>
                <span className="text-[11px] text-emerald-100 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" />
                  Online • Replies in ~5m
                </span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1 rounded-full hover:bg-white/20 transition-colors text-white" aria-label="Close chat">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-950/70 space-y-3 text-xs text-slate-700 dark:text-slate-300">
            <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none shadow-sm border border-slate-200/50 dark:border-slate-700/50">
              <p className="font-medium text-slate-900 dark:text-white">Hi there!</p>
              <p className="mt-1 leading-relaxed">
                Looking for a custom website, e-commerce store, or portfolio? Chat with our designer on WhatsApp ({WHATSAPP_DISPLAY}).
              </p>
            </div>
          </div>

          <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('floating_widget')}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={getWhatsAppUrl("Hello! I'd like to get an instant quote for a website. Please share more details.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('floating_instant_quote')}
              className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold text-xs transition-all"
            >
              Get Instant Quote
            </a>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative flex items-center gap-2 px-4 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold shadow-xl shadow-emerald-500/30 transition-transform active:scale-95"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-6 h-6 fill-white" />
        <span className="hidden sm:inline-block text-xs font-extrabold tracking-wide">Chat on WhatsApp</span>
        <span className="w-2.5 h-2.5 rounded-full bg-white" />
      </button>
    </div>
  );
};
