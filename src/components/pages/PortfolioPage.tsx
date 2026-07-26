import React, { useState } from 'react';
import { Award, MessageSquare, ExternalLink } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { LazyImage } from '../ui/LazyImage';
import { getWhatsAppUrl } from '../../lib/whatsapp';

export const PortfolioPage: React.FC = () => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');

  const industries = ['All', 'Finance & Banking', 'E-Commerce & Fashion', 'Healthcare', 'Real Estate', 'SaaS & AI', 'Restaurant & Hospitality'];

  const filteredProjects = portfolioData.filter(
    (p) => selectedIndustry === 'All' || p.industry === selectedIndustry
  );

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-brand-500/10 text-brand-600 dark:text-brand-300 border border-brand-500/20">
          Our Success Stories
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">
          Website Design Portfolio India — Case Studies
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mx-auto">
          Discover how we helped businesses scale traffic, increase conversion rates, and build dominant online brands.
        </p>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {industries.map((ind) => (
          <button
            key={ind}
            onClick={() => setSelectedIndustry(ind)}
            className={`px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              selectedIndustry === ind
                ? 'bg-gradient-to-r from-navy-900 to-brand-600 text-white shadow-lg'
                : 'bg-slate-200/70 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {ind}
          </button>
        ))}
      </div>

      {/* Projects Showcase Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((proj) => (
          <div
            key={proj.id}
            className="glass-card rounded-3xl overflow-hidden flex flex-col group hover:shadow-xl hover:-translate-y-0.5 transition-transform duration-200 border border-slate-200/60 dark:border-slate-800 h-full"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-200 dark:bg-slate-800">
              <LazyImage
                src={proj.image}
                alt={`${proj.title} — ${proj.industry} website design case study`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                width={800}
                height={500}
              />
              <span className="absolute top-3 left-3 px-3 py-1 bg-slate-950/90 text-white text-[10px] font-extrabold uppercase rounded-full">
                {proj.industry}
              </span>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[11px] font-bold text-slate-400">Client: {proj.client}</span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display mt-0.5 group-hover:text-brand-500 transition-colors">
                  {proj.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed line-clamp-3">
                  {proj.description}
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-2">
                <Award className="w-4 h-4 flex-shrink-0" />
                <span className="line-clamp-1">{proj.results}</span>
              </div>

              <div className="flex flex-wrap gap-1">
                {proj.technologies.map((t) => (
                  <span key={t} className="px-2 py-0.5 bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-mono rounded-md">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                <a
                  href={proj.liveUrl || getWhatsAppUrl(`Hello! I saw the "${proj.title}" case study and want a similar website. Please share more details.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 rounded-2xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Visit Website</span>
                </a>
                <a
                  href={getWhatsAppUrl(`Hello! I want a website similar to "${proj.title}" for my business. Please share more details.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center transition-colors"
                  aria-label="WhatsApp inquire"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
