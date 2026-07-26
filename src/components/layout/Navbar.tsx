import React, { useState, useEffect } from 'react';
import {
  Sun,
  Moon,
  MessageSquare,
  Menu,
  X,
  ChevronRight,
  Home,
  LayoutGrid,
  Briefcase,
  FolderKanban,
  IndianRupee,
  Handshake,
  Users,
  Mail,
  BriefcaseBusiness,
  Sparkles,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { getWhatsAppUrl, WHATSAPP_DISPLAY } from '../../lib/whatsapp';
import { BrandLogo } from '../ui/BrandLogo';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenQuoteWizard: () => void;
}

const navLinks = [
  { id: 'home', label: 'Home', hint: 'Start here', Icon: Home },
  { id: 'catalog', label: 'Design Catalog', hint: '50+ ready templates', Icon: LayoutGrid, badge: 'HOT' },
  { id: 'services', label: 'Services', hint: 'What we build', Icon: Briefcase },
  { id: 'portfolio', label: 'Portfolio', hint: 'Recent work', Icon: FolderKanban },
  { id: 'pricing', label: 'Pricing', hint: 'Transparent INR plans', Icon: IndianRupee },
  { id: 'founders', label: 'Founders', hint: 'Startup partnership', Icon: Handshake, badge: 'NEW' },
  { id: 'careers', label: 'Careers', hint: 'Join our sales team', Icon: BriefcaseBusiness },
  { id: 'about', label: 'About', hint: 'Meet Velniq Labs', Icon: Users },
  { id: 'contact', label: 'Contact', hint: 'Talk to us', Icon: Mail },
];

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onOpenQuoteWizard }) => {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 20;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 transition-all duration-300 ${
        mobileMenuOpen ? 'z-[100]' : 'z-40'
      } ${isScrolled ? 'glass-nav py-3 shadow-lg' : 'bg-transparent py-5'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left group focus:outline-none hover:opacity-90 transition-opacity"
          >
            <BrandLogo />
          </button>

          <nav className="hidden xl:flex items-center gap-0.5 bg-slate-200/50 dark:bg-slate-900/60 p-1.5 rounded-full border border-slate-300/40 dark:border-slate-800/80 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-navy-900 to-brand-600 text-white shadow-md'
                      : 'text-slate-700 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-slate-200/70 dark:hover:bg-slate-800/50'
                  }`}
                >
                  {link.label}
                  {link.badge && (
                    <span className="ml-1 px-1.5 py-0.5 text-[9px] font-bold bg-amber-400 text-slate-900 rounded-full">
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors focus:outline-none"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </button>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all"
            >
              <MessageSquare className="w-4 h-4 text-emerald-500" />
              <span>{WHATSAPP_DISPLAY}</span>
            </a>

            <button
              onClick={onOpenQuoteWizard}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-navy-900 via-navy-800 to-brand-600 hover:from-navy-800 hover:to-brand-500 shadow-lg shadow-brand-600/30 hover:shadow-brand-500/40 hover:-translate-y-0.5 transition-all"
            >
              <span>Get Free Quote</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors focus:outline-none"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2.5 rounded-2xl transition-all focus:outline-none ${
                mobileMenuOpen
                  ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/40'
                  : 'bg-slate-200 dark:bg-slate-900 text-slate-800 dark:text-slate-200'
              }`}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="xl:hidden fixed inset-0 z-[100] flex flex-col overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {/* Base + depth */}
            <div className="absolute inset-0 bg-[#030b18]" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 100% 70% at 0% 0%, rgba(34,211,238,0.28), transparent 50%), radial-gradient(ellipse 80% 55% at 100% 10%, rgba(14,116,144,0.45), transparent 48%), radial-gradient(ellipse 90% 50% at 50% 110%, rgba(8,145,178,0.22), transparent 55%)',
              }}
            />

            {/* Static light accents (no animated blur — keeps phone smooth) */}
            <div className="absolute -top-20 -right-12 w-48 h-48 rounded-full bg-cyan-400/20 pointer-events-none" />
            <div className="absolute bottom-28 -left-20 w-52 h-52 rounded-full bg-sky-600/15 pointer-events-none" />

            {/* Top bar */}
            <motion.div
              className="relative flex items-center justify-between px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-3"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            >
              <button onClick={() => handleNavClick('home')} className="focus:outline-none">
                <BrandLogo />
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleTheme}
                  className="p-2.5 rounded-2xl bg-white/10 text-white border border-white/15"
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-300" /> : <Moon className="w-5 h-5" />}
                </button>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2.5 rounded-2xl bg-white text-slate-900 shadow-[0_8px_30px_rgba(0,0,0,0.35)] active:scale-95 transition-transform"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </motion.div>

            {/* Hero intro */}
            <motion.div
              className="relative px-5 pb-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06, duration: 0.35 }}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/15 border border-cyan-300/25 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-200">
                  <Sparkles className="w-3 h-3" />
                  Velniq Labs
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-300/90">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                  </span>
                  Available now
                </span>
              </div>
              <h2 className="text-white text-[1.7rem] font-display font-extrabold leading-[1.15] tracking-tight">
                Design that
                <span className="block mt-0.5 text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-sky-300 to-teal-300">
                  converts on WhatsApp
                </span>
              </h2>
            </motion.div>

            {/* Nav links panel */}
            <nav className="relative flex-1 overflow-y-auto px-4 pb-3">
              <div className="rounded-[1.35rem] border border-white/10 bg-[#0a1628]/90 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                {navLinks.map((link) => {
                  const isActive = activeTab === link.id;
                  const { Icon } = link;
                  return (
                    <button
                      key={link.id}
                      onClick={() => handleNavClick(link.id)}
                      className={`relative w-full flex items-center gap-3.5 px-3 py-3 rounded-[1.05rem] text-left transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-cyan-500 via-sky-500 to-teal-500 text-white shadow-lg shadow-cyan-500/30 ring-1 ring-white/25'
                          : 'text-slate-200 active:bg-white/[0.06]'
                      }`}
                    >
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-white/10 text-cyan-300 border border-white/10'
                        }`}
                      >
                        <Icon className="w-5 h-5" strokeWidth={2.1} />
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="flex items-center gap-2">
                          <span className="block text-[15px] font-semibold tracking-tight text-white">
                            {link.label}
                          </span>
                          {link.badge && (
                            <span className="px-1.5 py-0.5 text-[9px] font-extrabold tracking-wide rounded-md bg-amber-300 text-slate-900">
                              {link.badge}
                            </span>
                          )}
                        </span>
                        <span className={`block text-[11px] mt-0.5 ${isActive ? 'text-cyan-50/90' : 'text-slate-400'}`}>
                          {link.hint}
                        </span>
                      </span>
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                          isActive ? 'bg-white/20' : 'bg-white/5'
                        }`}
                      >
                        <ChevronRight className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </nav>

            {/* CTA dock */}
            <motion.div
              className="relative px-4 pt-2 pb-[max(1.1rem,env(safe-area-inset-bottom))]"
              initial={{ y: 28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.22, type: 'spring', stiffness: 260, damping: 24 }}
            >
              <div className="rounded-[1.35rem] border border-white/12 bg-[#071525] p-3 shadow-[0_-20px_60px_rgba(0,0,0,0.45)]">
                <div className="flex items-center gap-2 px-1 pb-2.5 text-[11px] text-slate-400">
                  <Zap className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Reply typically under 15 minutes</span>
                </div>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex items-center justify-center gap-2.5 w-full py-3.5 rounded-2xl bg-[#25D366] text-white font-bold text-sm overflow-hidden active:scale-[0.98] transition-transform shadow-[0_10px_30px_-8px_rgba(37,211,102,0.55)]"
                >
                  <span className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
                  <MessageSquare className="relative w-[18px] h-[18px]" />
                  <span className="relative">WhatsApp · {WHATSAPP_DISPLAY}</span>
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenQuoteWizard();
                  }}
                  className="mt-2 relative flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl text-sm font-bold text-white overflow-hidden active:scale-[0.98] transition-transform bg-gradient-to-r from-[#0b1f3a] via-[#0e7490] to-[#22d3ee] shadow-[0_10px_30px_-8px_rgba(34,211,238,0.45)]"
                >
                  <span className="absolute inset-0 bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />
                  <span className="relative">Calculate Instant Quote</span>
                  <ChevronRight className="relative w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
