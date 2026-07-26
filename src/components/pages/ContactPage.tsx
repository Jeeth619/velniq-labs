import React, { useState } from 'react';
import { Mail, MessageSquare, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { getWhatsAppUrl, WHATSAPP_DISPLAY } from '../../lib/whatsapp';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    business: '',
    requirements: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.7 }
    });

    const msg = `Hello! I submitted an inquiry from your website contact page.

👤 *Contact Details:*
- *Name:* ${formData.name}
- *Phone:* ${formData.phone}
- *Email:* ${formData.email}
- *Business Name:* ${formData.business}
- *Requirements:* ${formData.requirements}

Please reply with quote & timeline details!`;

    setTimeout(() => {
      window.open(getWhatsAppUrl(msg), '_blank');
    }, 500);
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-brand-500/10 text-brand-600 dark:text-brand-300 border border-brand-500/20">
          Get In Touch
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">
          Hire a Website Designer in India — Free WhatsApp Quote
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mx-auto">
          Reach out via our quick contact form or message us directly on WhatsApp ({WHATSAPP_DISPLAY}) for an instant response.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
        
        {/* Contact Form */}
        <div className="lg:col-span-3 glass-card p-8 rounded-3xl space-y-6 border border-slate-200/60 dark:border-slate-800">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white font-sans">
            Send Us a Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Phone / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 border border-slate-200 dark:border-slate-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Business Name / Industry
                </label>
                <input
                  type="text"
                  placeholder="Acme Real Estate"
                  value={formData.business}
                  onChange={(e) => setFormData({ ...formData, business: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 border border-slate-200 dark:border-slate-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Project Requirements & Details *
              </label>
              <textarea
                rows={4}
                required
                placeholder="Tell us about your project, preferred design catalog style, target deadline..."
                value={formData.requirements}
                onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 border border-slate-200 dark:border-slate-700"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-navy-900 via-navy-800 to-brand-600 hover:from-navy-800 hover:to-brand-500 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-xl shadow-brand-600/25 transition-transform hover:scale-[1.01]"
            >
              <Send className="w-4 h-4" />
              <span>Submit & Open WhatsApp Direct</span>
            </button>
          </form>
        </div>

        {/* Agency Information Card & Map Placeholder */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="glass-card p-8 rounded-3xl space-y-6 border border-slate-200/60 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white font-sans">
              Direct Contact Details
            </h3>

            <div className="space-y-4 text-xs">
              
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-extrabold text-slate-400 block">WhatsApp Direct</span>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-slate-900 dark:text-white hover:text-emerald-500 transition-colors"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                  <span className="block text-[11px] text-emerald-500 font-semibold mt-0.5">● Available Now for Consultation</span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-extrabold text-slate-400 block">Official Email</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">hello@velniqlabs.com</span>
                </div>
              </div>

            </div>
          </div>

          {/* Remote studio note */}
          <div className="glass-card rounded-3xl overflow-hidden h-64 relative border border-slate-200/60 dark:border-slate-800 bg-slate-900 text-white flex flex-col items-center justify-center p-6 text-center">
            <div className="absolute inset-0 opacity-30 bg-cover bg-center" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80)` }} />
            <div className="relative z-10 space-y-2">
              <div className="w-12 h-12 rounded-full bg-brand-600/80 backdrop-blur-md text-white flex items-center justify-center mx-auto shadow-lg">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-sm font-sans">Remote-First Studio · Based in India</h4>
              <p className="text-xs text-slate-300 max-w-xs mx-auto">
                We work with clients across India and worldwide — connect anytime on WhatsApp for a quick consultation.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
