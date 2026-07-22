import type { PageId } from './seo';

const prefetchers: Record<PageId, () => Promise<unknown>> = {
  home: () => import('../components/pages/Home'),
  catalog: () => import('../components/pages/DesignCatalog'),
  services: () => import('../components/pages/ServicesPage'),
  portfolio: () => import('../components/pages/PortfolioPage'),
  pricing: () => import('../components/pages/PricingPage'),
  about: () => import('../components/pages/AboutPage'),
  contact: () => import('../components/pages/ContactPage'),
};

export function prefetchPage(pageId: string) {
  const load = prefetchers[pageId as PageId];
  if (load) void load();
}
