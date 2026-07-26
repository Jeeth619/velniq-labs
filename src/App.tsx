import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp';
import { MobileQuoteBar } from './components/layout/MobileQuoteBar';
import { PageLoader } from './components/ui/PageLoader';
import { BackToTop } from './components/ui/BackToTop';
import { LegalModal } from './components/ui/LegalModal';
import { SeoHead } from './components/seo/SeoHead';

import type { TemplateItem } from './types';
import { pageIdToPath, pathToPageId, type PageId } from './lib/seo';
import { trackEvent } from './lib/analytics';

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
const FoundersPage = lazy(() =>
  import('./components/pages/FoundersPage').then((m) => ({ default: m.FoundersPage }))
);
const CareersPage = lazy(() =>
  import('./components/pages/CareersPage').then((m) => ({ default: m.CareersPage }))
);
const AboutPage = lazy(() =>
  import('./components/pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./components/pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const GetQuotePage = lazy(() =>
  import('./components/pages/GetQuotePage').then((m) => ({ default: m.GetQuotePage }))
);
const AdminPage = lazy(() =>
  import('./components/pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);
const WhatsAppQuoteWizard = lazy(() =>
  import('./components/contact/WhatsAppQuoteWizard').then((m) => ({
    default: m.WhatsAppQuoteWizard,
  }))
);
const TemplatePreviewModal = lazy(() =>
  import('./components/catalog/TemplatePreviewModal').then((m) => ({
    default: m.TemplatePreviewModal,
  }))
);

const VALID_PAGES: PageId[] = [
  'home',
  'catalog',
  'services',
  'portfolio',
  'pricing',
  'founders',
  'careers',
  'about',
  'contact',
  'get-quote',
  'admin',
];

function asPageId(tab: string): PageId {
  return VALID_PAGES.includes(tab as PageId) ? (tab as PageId) : 'home';
}

function PageFallback() {
  return (
    <div className="flex-1 flex items-center justify-center py-32 text-sm text-slate-500">
      Loading…
    </div>
  );
}

export function App() {
  const [activeTab, setActiveTabState] = useState<PageId>(() =>
    typeof window !== 'undefined' ? pathToPageId(window.location.pathname) : 'home'
  );
  const [previewTemplate, setPreviewTemplate] = useState<TemplateItem | null>(null);
  const [isQuoteWizardOpen, setIsQuoteWizardOpen] = useState(false);
  const [quoteCategory, setQuoteCategory] = useState<string>('Business Website');
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  const isMinimalChrome = activeTab === 'get-quote' || activeTab === 'admin';

  const setActiveTab = useCallback((tab: string) => {
    const pageId = asPageId(tab);
    setActiveTabState(pageId);
    const nextPath = pageIdToPath(pageId);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ page: pageId }, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setActiveTabState(pathToPageId(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);

    const current = pathToPageId(window.location.pathname);
    const expected = pageIdToPath(current);
    if (window.location.pathname !== expected) {
      window.history.replaceState({ page: current }, '', expected);
    }
    setActiveTabState(current);

    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    void trackEvent('page_view', { page: activeTab });
  }, [activeTab]);

  const handleOpenPreview = (template: TemplateItem) => {
    setPreviewTemplate(template);
  };

  const handleCustomizeTemplate = (template: TemplateItem) => {
    setQuoteCategory(`${template.category} - ${template.name}`);
    setIsQuoteWizardOpen(true);
  };

  const openQuote = (category = 'Business Website') => {
    void trackEvent('quote_wizard_open', { category });
    setQuoteCategory(category);
    setIsQuoteWizardOpen(true);
  };

  return (
    <ThemeProvider>
      <PageLoader />
      <SeoHead pageId={activeTab} />
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-white focus:text-navy-900 focus:rounded-lg focus:shadow-lg"
        >
          Skip to main content
        </a>

        {!isMinimalChrome && (
          <Navbar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onOpenQuoteWizard={() => openQuote()}
          />
        )}

        <main
          className={`flex-1 ${isMinimalChrome ? '' : 'pb-16 sm:pb-0'} page-enter`}
          id="main-content"
          key={activeTab}
        >
          <Suspense fallback={<PageFallback />}>
            {activeTab === 'home' && (
              <Home
                setActiveTab={setActiveTab}
                onOpenPreview={handleOpenPreview}
                onOpenQuoteWizard={() => openQuote()}
              />
            )}
            {activeTab === 'catalog' && (
              <DesignCatalog
                onOpenPreview={handleOpenPreview}
                onCustomize={handleCustomizeTemplate}
              />
            )}
            {activeTab === 'services' && (
              <ServicesPage onOpenQuoteWizard={() => openQuote('Custom Website Design')} />
            )}
            {activeTab === 'portfolio' && <PortfolioPage />}
            {activeTab === 'pricing' && (
              <PricingPage
                onOpenQuoteWizard={() => openQuote()}
                setActiveTab={setActiveTab}
              />
            )}
            {activeTab === 'founders' && (
              <FoundersPage onOpenQuoteWizard={() => openQuote('Startup Partnership')} />
            )}
            {activeTab === 'careers' && <CareersPage />}
            {activeTab === 'about' && <AboutPage />}
            {activeTab === 'contact' && <ContactPage />}
            {activeTab === 'get-quote' && <GetQuotePage />}
            {activeTab === 'admin' && <AdminPage />}
          </Suspense>
        </main>

        {!isMinimalChrome && (
          <Footer
            setActiveTab={setActiveTab}
            onOpenQuoteWizard={() => openQuote()}
            onOpenLegal={setLegalDoc}
          />
        )}

        {!isMinimalChrome && (
          <>
            <FloatingWhatsApp />
            <MobileQuoteBar onOpenQuoteWizard={() => openQuote()} />
            <BackToTop />
          </>
        )}

        <Suspense fallback={null}>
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
        </Suspense>

        <LegalModal type={legalDoc} onClose={() => setLegalDoc(null)} />
      </div>
    </ThemeProvider>
  );
}

export default App;
