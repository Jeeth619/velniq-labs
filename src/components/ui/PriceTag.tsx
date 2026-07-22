import React from 'react';
import { formatINR, getOriginalPrice, SITE_DISCOUNT_PERCENT } from '../../lib/currency';

interface PriceTagProps {
  price: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  light?: boolean;
}

export const PriceTag: React.FC<PriceTagProps> = ({
  price,
  className = '',
  size = 'sm',
  light = false,
}) => {
  const original = getOriginalPrice(price);
  const saleClass =
    size === 'lg'
      ? 'text-2xl sm:text-3xl font-black'
      : size === 'md'
        ? 'text-base font-extrabold'
        : 'text-[11px] font-extrabold';
  const mrpClass =
    size === 'lg'
      ? 'text-sm'
      : size === 'md'
        ? 'text-xs'
        : 'text-[10px]';

  return (
    <span className={`inline-flex flex-wrap items-center gap-1.5 ${className}`}>
      <span className={`${mrpClass} line-through ${light ? 'text-white/50' : 'text-slate-400'}`}>
        {formatINR(original)}
      </span>
      <span className={`${saleClass} ${light ? 'text-brand-300' : 'text-emerald-600 dark:text-emerald-400'}`}>
        {formatINR(price)}
      </span>
      <span
        className={`px-1.5 py-0.5 rounded-md font-black uppercase tracking-wide ${
          size === 'lg' ? 'text-[11px]' : 'text-[9px]'
        } ${light ? 'bg-amber-400 text-navy-950' : 'bg-amber-400/90 text-navy-950'}`}
      >
        {SITE_DISCOUNT_PERCENT}% OFF
      </span>
    </span>
  );
};
