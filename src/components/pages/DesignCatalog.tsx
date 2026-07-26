import React, { useMemo, useState } from 'react';
import { Search, Filter, Star, Eye, MessageSquare, Check } from 'lucide-react';
import { catalogData } from '../../data/catalogData';
import { SITE_DISCOUNT_PERCENT } from '../../lib/currency';
import { LazyImage } from '../ui/LazyImage';
import { PriceTag } from '../ui/PriceTag';
import { SalesQuoteBanner } from '../ui/SalesQuoteBanner';
import type { TemplateItem, CategoryType } from '../../types';

interface DesignCatalogProps {
  onOpenPreview: (template: TemplateItem) => void;
  onCustomize: (template: TemplateItem) => void;
}

export const DesignCatalog: React.FC<DesignCatalogProps> = ({ onOpenPreview, onCustomize }) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All');
  const [searchQuery, setSearchQuery] = useState(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('q') ?? '';
  });
  const [sortBy, setSortBy] = useState<'popular' | 'price-low' | 'price-high' | 'rating'>('popular');

  const categories: CategoryType[] = [
    'All',
    'Business',
    'E-Commerce',
    'Portfolio',
    'Restaurant',
    'Healthcare',
    'Education',
    'Landing Pages'
  ];

  const sortedTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = catalogData.filter((item) => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.subcategory.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-low') return a.startingPrice - b.startingPrice;
      if (sortBy === 'price-high') return b.startingPrice - a.startingPrice;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
    });
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-brand-500/10 text-brand-600 dark:text-brand-300 border border-brand-500/20">
          Website Design Catalog
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">
          Custom Website Design Templates in India
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mx-auto">
          Explore production-ready website concepts tailored for every industry. Every template is 100% customizable — need something special? Contact sales for a final quotation.
        </p>
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-400 text-navy-950 text-[11px] font-black uppercase tracking-wider">
          Limited offer · {SITE_DISCOUNT_PERCENT}% OFF on all designs
        </span>
      </div>

      <SalesQuoteBanner compact className="mt-2" />

      {/* Search & Sort Controls */}
      <div className="glass-card p-4 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search Input */}
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search templates (e.g. Finance, Fashion, Clinic)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 border border-slate-200 dark:border-slate-700"
          />
        </div>

        {/* Sorting Options */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Sort By:
          </span>
          <select
            value={sortBy}
            onChange={(e: any) => setSortBy(e.target.value)}
            className="px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none border border-slate-200 dark:border-slate-700"
          >
            <option value="popular">Most Popular</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

      </div>

      {/* Category Tabs Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-navy-900 to-brand-600 text-white shadow-lg'
                  : 'bg-slate-200/70 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Template Grid */}
      {sortedTemplates.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedTemplates.map((item) => (
            <div
              key={item.id}
              className="glass-card rounded-3xl overflow-hidden flex flex-col group hover:shadow-xl hover:-translate-y-0.5 transition-transform duration-200 border border-slate-200/60 dark:border-slate-800 h-full"
            >
              {/* Visual Thumbnail Frame */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-200 dark:bg-slate-800">
                <LazyImage
                  src={item.previewUrl}
                  alt={`${item.name} — ${item.category} website design preview`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  width={800}
                  height={500}
                />
                
                {/* Category Pill */}
                <span className="absolute top-3 left-3 px-3 py-1 bg-slate-950/90 text-white text-[10px] font-extrabold uppercase rounded-full">
                  {item.category}
                </span>

                {/* Price Tag */}
                <div className="absolute top-3 right-3 px-2.5 py-1.5 bg-navy-950/95 rounded-xl shadow-lg">
                  <PriceTag price={item.startingPrice} light />
                </div>

                {/* Rating Badge */}
                <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-slate-950/90 text-amber-400 text-[11px] font-bold rounded-full flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{item.rating} ({item.reviewsCount})</span>
                </div>
              </div>

              {/* Content Box */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                
                <div>
                  <span className="text-[11px] font-semibold text-brand-600 dark:text-brand-400">
                    {item.subcategory}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-sans mt-0.5 group-hover:text-brand-500 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>

                {/* Features Checklist */}
                <div className="space-y-1.5 pt-2 border-t border-slate-200/60 dark:border-slate-800">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
                    Included Highlights:
                  </span>
                  {item.features.slice(0, 3).map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                      <span className="line-clamp-1">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="pt-3 flex items-center gap-2">
                  <button
                    onClick={() => onOpenPreview(item)}
                    className="flex-1 py-2.5 px-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Eye className="w-4 h-4 text-brand-500" />
                    <span>Live Preview</span>
                  </button>

                  <button
                    onClick={() => onCustomize(item)}
                    className="flex-1 py-2.5 px-3 rounded-2xl bg-gradient-to-r from-navy-900 via-navy-800 to-brand-600 hover:from-navy-800 hover:to-brand-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-brand-600/25 transition-all"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Customize</span>
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 rounded-3xl text-center space-y-3">
          <p className="text-lg font-bold text-slate-700 dark:text-slate-300">No templates found</p>
          <p className="text-xs text-slate-500">Try adjusting your search query or selecting a different category tab.</p>
        </div>
      )}

    </div>
  );
};
