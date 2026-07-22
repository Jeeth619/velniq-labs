import React from 'react';
import { MessageSquare, Calculator } from 'lucide-react';
import { getWhatsAppUrl } from '../../lib/whatsapp';

interface MobileQuoteBarProps {
  onOpenQuoteWizard: () => void;
}

export const MobileQuoteBar: React.FC<MobileQuoteBarProps> = ({ onOpenQuoteWizard }) => {
  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-slate-900 border-t border-slate-800 p-2.5 px-4 shadow-2xl flex items-center justify-between gap-2">
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md"
      >
        <MessageSquare className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>

      <button
        onClick={onOpenQuoteWizard}
        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-gradient-to-r from-navy-900 to-brand-600 text-white font-bold text-xs shadow-md"
      >
        <Calculator className="w-4 h-4" />
        <span>Get Quote</span>
      </button>
    </div>
  );
};
