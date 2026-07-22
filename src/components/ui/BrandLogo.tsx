import React from 'react';

interface BrandLogoProps {
  className?: string;
  /** Compact square mark + text, or full wordmark image */
  variant?: 'mark' | 'full';
  dark?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  variant = 'full',
  dark = false,
}) => {
  if (variant === 'full') {
    return (
      <span className={`inline-flex items-center ${className}`}>
        <img
          src="/velniq-labs-logo.png"
          alt="Velniq Labs"
          className="h-10 sm:h-11 w-auto object-contain rounded-lg bg-white px-1.5 py-1 shadow-sm"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src="/velniq-labs-logo.png"
        alt="Velniq Labs"
        className="h-10 w-10 object-cover rounded-xl bg-white shadow-sm"
        width={40}
        height={40}
      />
      <span className="text-left leading-tight">
        <span
          className={
            dark
              ? 'text-xl font-bold font-display tracking-tight text-white'
              : 'text-xl font-bold font-display tracking-tight gradient-text'
          }
        >
          Velniq Labs
        </span>
        <span
          className={`block text-[10px] uppercase font-semibold tracking-wider ${
            dark ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          Digital Agency
        </span>
      </span>
    </span>
  );
};
