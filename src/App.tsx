import { lazy, Suspense, useCallback, useEffect, useState, startTransition } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp';
import { MobileQuoteBar } from './components/layout/MobileQuoteBar';
import { WhatsAppQuoteWizard } from './components/contact/WhatsAppQuoteWizard';
import { TemplatePreviewModal } from './components/catalog/TemplatePreviewModal';
import { PageLoader } from './components/ui/PageLoader';
import { BackToTop } from './components/ui/BackToTop';
import { LegalModal } from './components/ui/LegalModal';
import { SeoHead } from './components/seo/SeoHead';

import type { TemplateItem } from './types';
import { pageIdToPath, pathToPageId, type PageId } from './lib/seo';

const Home = lazy(() => import('./components/pages/Home').then((m) => ({ default: m.Home })));
const DesignCatalog = lazy(() =>
  import('./components/pages/DesignCatalog').then((m) => ({ default: m.DesignCatalog }))
);
const ServicesPage = lazy(() =>
  import('./components/pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const PortfolioPage = lazy(() =>
  import('./components/pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage }))
);
const PricingPage = lazy(() =>
  import('./components/pages/PricingPage').then((m) => ({ default: m.PricingPage }))
);
const AboutPage = lazy(() => import('./components/pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() =>
  import('./components/pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

const VALID_PAGES: PageId[] = [
  'home',
  'catalog',
  'services',
  'portfolio',
  'pricing',
  'about',
  'contact',
];

function asPageId(tab: string): PageId {
  return VALID_PAGES.includes(tab as PageId) ? (tab as PageId) : 'home';
}

function PageFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center" aria-hidden>
      <div className="loader-ring" />
    </div>
  );
}

export function App() {
  const [activeTab, setActiveTabState] = useState<PageId>(() =>
    typeof window !== 'undefined' ? pathToPageId(window.location.pathname) : 'home'
  );
  const [mountedPages, setMountedPages] = useState<Set<PageId>>(() => new Set([activeTab]));
  const [previewTemplate, setPreviewTemplate] = useState<TemplateItem | null>(null);
  const [isQuoteWizardOpen, setIsQuoteWizardOpen] = useState(false);
  const [quoteCategory, setQuoteCategory] = useState<string>('Business Website');
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  const setActiveTab = useCallback((tab: string) => {
    const pageId = asPageId(tab);
    startTransition(() => {
      setActiveTabState(pageId);
      setMountedPages((prev) => {
        if (prev.has(pageId)) return prev;
        const next = new Set(prev);
        next.add(pageId);
        return next;
      });
    });
    const nextPath = pageIdToPath(pageId);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ page: pageId }, '', nextPath);
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const pageId = pathToPageId(window.location.pathname);
      startTransition(() => {
        setActiveTabState(pageId);
        setMountedPages((prev) => new Set(prev).add(pageId));
      });
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', onPopState);

    const current = pathToPageId(window.location.pathname);
    const expected = pageIdToPath(current);
    if (window.location.pathname !== expected) {
      window.history.replaceState({ page: current }, '', expected);
    }
    setActiveTabState(current);
    setMountedPages(new Set([current]));

    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleOpenPreview = (template: TemplateItem) => {
    setPreviewTemplate(template);
  };

  const handleCustomizeTemplate = (template: TemplateItem) => {
    setQuoteCategory(`${template.category} - ${template.name}`);
    setIsQuoteWizardOpen(true);
  };

  const openQuote = (category = 'Business Website') => {
    setQuoteCategory(category);
    setIsQuoteWizardOpen(true);
  };

  const pageProps = {
    home: {
      setActiveTab,
      onOpenPreview: handleOpenPreview,
      onOpenQuoteWizard: () => openQuote(),
    },
    catalog: {
      onOpenPreview: handleOpenPreview,
      onCustomize: handleCustomizeTemplate,
    },
    services: { onOpenQuoteWizard: () => openQuote('Custom Website Design') },
    portfolio: {},
    pricing: { onOpenQuoteWizard: () => openQuote() },
    about: {},
    contact: {},
  };

  return (
    <ThemeProvider>
      <PageLoader />
      <SeoHead pageId={activeTab} />
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-white focus:text-navy-900 focus:rounded-lg focus:shadow-lg"
        >
          Skip to main content
        </a>

        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenQuoteWizard={() => openQuote()}
        />

        <main className="flex-1 pb-16 sm:pb-0" id="main-content">
          <Suspense fallback={<PageFallback />}>
            {mountedPages.has('home') && (
              <div className={activeTab === 'home' ? 'contents' : 'hidden'} aria-hidden={activeTab !== 'home'}>
                <Home {...pageProps.home} />
              </div>
            )}
            {mountedPages.has('catalog') && (
              <div className={activeTab === 'catalog' ? 'contents' : 'hidden'} aria-hidden={activeTab !== 'catalog'}>
                <DesignCatalog {...pageProps.catalog} />
              </div>
            )}
            {mountedPages.has('services') && (
              <div className={activeTab === 'services' ? 'contents' : 'hidden'} aria-hidden={activeTab !== 'services'}>
                <ServicesPage {...pageProps.services} />
              </div>
            )}
            {mountedPages.has('portfolio') && (
              <div className={activeTab === 'portfolio' ? 'contents' : 'hidden'} aria-hidden={activeTab !== 'portfolio'}>
                <PortfolioPage />
              </div>
            )}
            {mountedPages.has('pricing') && (
              <div className={activeTab === 'pricing' ? 'contents' : 'hidden'} aria-hidden={activeTab !== 'pricing'}>
                <PricingPage {...pageProps.pricing} />
              </div>
            )}
            {mountedPages.has('about') && (
              <div className={activeTab === 'about' ? 'contents' : 'hidden'} aria-hidden={activeTab !== 'about'}>
                <AboutPage />
              </div>
            )}
            {mountedPages.has('contact') && (
              <div className={activeTab === 'contact' ? 'contents' : 'hidden'} aria-hidden={activeTab !== 'contact'}>
                <ContactPage />
              </div>
            )}
          </Suspense>
        </main>

        <Footer
          setActiveTab={setActiveTab}
          onOpenQuoteWizard={() => openQuote()}
          onOpenLegal={setLegalDoc}
        />

        <FloatingWhatsApp />
        <MobileQuoteBar onOpenQuoteWizard={() => openQuote()} />
        <BackToTop />

        <TemplatePreviewModal
          template={previewTemplate}
          onClose={() => setPreviewTemplate(null)}
          onCustomize={handleCustomizeTemplate}
        />

        <WhatsAppQuoteWizard
          isOpen={isQuoteWizardOpen}
          onClose={() => setIsQuoteWizardOpen(false)}
          initialCategory={quoteCategory}
        />

        <LegalModal type={legalDoc} onClose={() => setLegalDoc(null)} />
      </div>
    </ThemeProvider>
  );
}

export default App;
