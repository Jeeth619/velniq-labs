import React, { useState } from 'react';
import { X, Monitor, Tablet, Smartphone, MessageSquare, CheckCircle } from 'lucide-react';
import { formatINR, getOriginalPrice, SITE_DISCOUNT_PERCENT } from '../../lib/currency';
import { getWhatsAppUrl } from '../../lib/whatsapp';
import { PriceTag } from '../ui/PriceTag';
import type { TemplateItem } from '../../types';

interface TemplatePreviewModalProps {
  template: TemplateItem | null;
  onClose: () => void;
  onCustomize: (template: TemplateItem) => void;
}

export const TemplatePreviewModal: React.FC<TemplatePreviewModalProps> = ({
  template,
  onClose,
  onCustomize
}) => {
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  if (!template) return null;

  const getWidthClass = () => {
    switch (device) {
      case 'desktop':
        return 'w-full max-w-5xl h-[680px]';
      case 'tablet':
        return 'w-[768px] h-[650px]';
      case 'mobile':
        return 'w-[375px] h-[620px]';
      default:
        return 'w-full max-w-5xl h-[680px]';
    }
  };

  const whatsappUrl = getWhatsAppUrl(
    `Hello! I'm interested in customizing the "${template.name}" template (Offer price ${formatINR(template.startingPrice)}, was ${formatINR(getOriginalPrice(template.startingPrice))}). Please share the final quotation — I may have custom requirements.`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-6xl bg-slate-900 rounded-3xl shadow-2xl border border-slate-800 overflow-hidden flex flex-col max-h-[95vh]">
        
        {/* Top Header Controls */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
          
          {/* Template Info */}
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-brand-500/20 text-brand-400 border border-brand-500/30">
              {template.category}
            </span>
            <div>
              <h3 className="text-base font-bold text-white font-sans flex items-center gap-2">
                <span>{template.name}</span>
                {template.popular && (
                  <span className="px-2 py-0.5 text-[10px] bg-amber-400 text-slate-950 font-extrabold rounded-full">
                    POPULAR
                  </span>
                )}
              </h3>
              <div className="mt-1">
                <PriceTag price={template.startingPrice} light />
                <span className="text-xs text-slate-500 ml-2">• {template.subcategory}</span>
              </div>
            </div>
          </div>

          {/* Device Frame Selectors */}
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-full border border-slate-800">
            <button
              onClick={() => setDevice('desktop')}
              className={`p-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                device === 'desktop' ? 'bg-brand-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
              title="Desktop View"
            >
              <Monitor className="w-4 h-4" />
              <span className="hidden md:inline">Desktop</span>
            </button>

            <button
              onClick={() => setDevice('tablet')}
              className={`p-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                device === 'tablet' ? 'bg-brand-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
              title="Tablet View"
            >
              <Tablet className="w-4 h-4" />
              <span className="hidden md:inline">Tablet</span>
            </button>

            <button
              onClick={() => setDevice('mobile')}
              className={`p-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                device === 'mobile' ? 'bg-brand-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
              title="Mobile View"
            >
              <Smartphone className="w-4 h-4" />
              <span className="hidden md:inline">Mobile</span>
            </button>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Order on WhatsApp</span>
            </a>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* Viewport Frame Box */}
        <div className="flex-1 bg-slate-950 p-4 overflow-auto flex items-center justify-center">
          
          <div className={`transition-all duration-300 ${getWidthClass()} bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-700 overflow-hidden flex flex-col`}>
            
            {/* Simulated Browser Bar */}
            <div className="bg-slate-800 px-4 py-2 flex items-center gap-2 border-b border-slate-700">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
              </div>
              <div className="flex-1 max-w-sm mx-auto bg-slate-900 px-3 py-1 rounded-md text-[11px] text-slate-400 font-mono flex items-center gap-1">
                <span className="text-emerald-400 font-bold">https://</span>
                <span>preview.velniqlabs.com/templates/{template.id}</span>
              </div>
            </div>

            {/* Simulated Live Template Webpage Content */}
            <div className="flex-1 overflow-y-auto bg-slate-900 text-slate-100">
              
              {/* Simulated Hero */}
              <div className="relative p-8 sm:p-12 text-center bg-gradient-to-b from-slate-900 via-slate-850 to-slate-950 overflow-hidden">
                <div 
                  className="absolute inset-0 opacity-20 bg-cover bg-center filter blur-sm"
                  style={{ backgroundImage: `url(${template.previewUrl})` }}
                />
                
                <div className="relative z-10 max-w-2xl mx-auto space-y-4">
                  <span className="inline-block px-3 py-1 bg-brand-500/20 text-brand-400 text-xs font-bold rounded-full uppercase tracking-wider">
                    {template.subcategory} Live Demo
                  </span>
                  
                  <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-sans leading-tight">
                    {template.name}
                  </h1>

                  <p className="text-slate-300 text-sm leading-relaxed">
                    {template.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 rounded-full bg-emerald-500 text-white font-bold text-xs shadow-lg hover:bg-emerald-400"
                    >
                      Get This Template · {SITE_DISCOUNT_PERCENT}% OFF ({formatINR(template.startingPrice)})
                    </a>
                    <button
                      onClick={() => {
                        onClose();
                        onCustomize(template);
                      }}
                      className="px-6 py-2.5 rounded-full bg-gradient-to-r from-navy-900 via-navy-800 to-brand-600 text-white font-bold text-xs shadow-lg hover:from-navy-800 hover:to-brand-500"
                    >
                      Customize Features
                    </button>
                  </div>
                </div>
              </div>

              {/* Template Features Preview */}
              <div className="p-8 max-w-4xl mx-auto space-y-6">
                <h3 className="text-base font-bold text-white font-sans uppercase tracking-wider text-center">
                  Included Template Features & Components
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {template.features.map((feat, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60 flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-semibold text-white">{feat}</h4>
                        <p className="text-xs text-slate-400 mt-0.5">Optimized for search engines & mobile responsiveness.</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Screenshot Visual */}
                <div className="mt-8 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl">
                  <img
                    src={template.screenshotUrl}
                    alt={template.name}
                    className="w-full object-cover max-h-96"
                  />
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
