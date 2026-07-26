import React from 'react';
import { Target, Eye } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-brand-500/10 text-brand-600 dark:text-brand-300 border border-brand-500/20">
          Our Agency Story
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">
          About Velniq Labs — Remote Website Design Agency in India
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mx-auto">
          Founded with a mission to deliver enterprise-grade web design and digital marketing at accessible pricing.
        </p>
      </div>

      {/* Mission & Vision Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-card p-8 rounded-3xl space-y-4 border border-slate-200/60 dark:border-slate-800">
          <div className="w-12 h-12 rounded-2xl bg-brand-600 text-white flex items-center justify-center shadow-lg">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white font-sans">Our Mission</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            To empower businesses of all sizes with modern, high-converting, lightning-fast websites that turn casual visitors into loyal long-term customers. We merge cutting-edge technology with elegant design aesthetics.
          </p>
        </div>

        <div className="glass-card p-8 rounded-3xl space-y-4 border border-slate-200/60 dark:border-slate-800">
          <div className="w-12 h-12 rounded-2xl bg-brand-600 text-white flex items-center justify-center shadow-lg">
            <Eye className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white font-sans">Our Vision</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            To become the premier web design agency globally, known for speed, visual excellence, conversion rate optimization, and transparent direct communication via instant messaging.
          </p>
        </div>
      </div>

    </div>
  );
};
