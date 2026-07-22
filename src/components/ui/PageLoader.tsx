import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export const PageLoader: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center gap-6"
        >
          <img
            src="/velniq-labs-logo.png"
            alt="Velniq Labs"
            className="w-20 h-20 rounded-2xl bg-white object-contain shadow-xl animate-pulse"
          />
          <div className="loader-ring" />
          <p className="text-sm font-bold tracking-widest uppercase text-slate-400">
            Velniq Labs
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
