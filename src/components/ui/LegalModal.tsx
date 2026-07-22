import React from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  const isPrivacy = type === 'privacy';

  return (
    <AnimatePresence>
      {type && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[80vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-title"
          >
            <div className="sticky top-0 flex items-center justify-between p-5 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
              <h2 id="legal-title" className="text-lg font-bold font-display text-slate-900 dark:text-white">
                {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
              </h2>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Close">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {isPrivacy ? (
                <>
                  <p>Velniq Labs ("we", "us") respects your privacy. This policy explains how we collect and use information when you browse our website or contact us via forms or WhatsApp.</p>
                  <p><strong className="text-slate-900 dark:text-white">Information we collect:</strong> name, phone, email, business details, and project requirements you voluntarily share through our contact form or WhatsApp (+91 73376 67066).</p>
                  <p><strong className="text-slate-900 dark:text-white">How we use it:</strong> to respond to inquiries, prepare quotes, deliver services, and improve our website experience. We do not sell your personal data.</p>
                  <p><strong className="text-slate-900 dark:text-white">WhatsApp:</strong> messages sent via WhatsApp are subject to Meta/WhatsApp's own privacy terms. We use your chat content only to assist with your project.</p>
                  <p><strong className="text-slate-900 dark:text-white">Contact:</strong> for privacy requests email hello@velniqlabs.com or message us on WhatsApp.</p>
                </>
              ) : (
                <>
                  <p>By using the Velniq Labs website and services, you agree to these terms.</p>
                  <p><strong className="text-slate-900 dark:text-white">Services:</strong> we provide website design, development, marketing, and related digital services as described on this site. Quotes shared via WhatsApp are estimates until confirmed in writing.</p>
                  <p><strong className="text-slate-900 dark:text-white">Payments:</strong> typical projects require a deposit before work begins and final payment before launch. Refund policies are project-specific and stated in your proposal.</p>
                  <p><strong className="text-slate-900 dark:text-white">Intellectual property:</strong> upon full payment, you own the final delivered website assets. Catalog concepts remain our design library until customized for your brand.</p>
                  <p><strong className="text-slate-900 dark:text-white">Limitation:</strong> we are not liable for indirect damages arising from use of our website or third-party tools (hosting, WhatsApp, payment gateways).</p>
                </>
              )}
              <p className="text-xs text-slate-400 pt-2">Last updated: July 2026</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
