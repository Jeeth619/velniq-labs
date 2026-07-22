import { SITE_NAME, SITE_URL } from './site';

export type PageId =
  | 'home'
  | 'catalog'
  | 'services'
  | 'portfolio'
  | 'pricing'
  | 'about'
  | 'contact';

export interface PageSeo {
  id: PageId;
  path: string;
  title: string;
  description: string;
  keywords: string;
  ogTitle?: string;
  ogDescription?: string;
}

export const PAGE_SEO: Record<PageId, PageSeo> = {
  home: {
    id: 'home',
    path: '/',
    title: `${SITE_NAME} | Website Design Company in India`,
    description:
      'Velniq Labs builds modern business websites, e-commerce stores, and landing pages that convert. Remote-first studio in India. Digital Marketing launching soon. Free WhatsApp quote — 20% OFF launch offer.',
    keywords:
      'website design company India, custom website design, e-commerce website, landing page design, Velniq Labs, WhatsApp website quote',
  },
  catalog: {
    id: 'catalog',
    path: '/catalog',
    title: `Website Design Catalog | ${SITE_NAME}`,
    description:
      'Browse 50+ premium website templates for business, restaurants, clinics, education, SaaS and more. Fully customizable designs with transparent INR pricing.',
    keywords:
      'website templates, business website design, restaurant website, clinic website design, education website template',
  },
  services: {
    id: 'services',
    path: '/services',
    title: `Web Design Services | ${SITE_NAME}`,
    description:
      'Custom website development, e-commerce, UI/UX, SEO setup, and branding. Digital Marketing & PPC launching soon — join the WhatsApp waitlist.',
    keywords:
      'web design services, SEO services India, UI UX design, ecommerce development, digital marketing launching soon',
  },
  portfolio: {
    id: 'portfolio',
    path: '/portfolio',
    title: `Client Portfolio & Case Studies | ${SITE_NAME}`,
    description:
      'See how Velniq Labs helps brands grow with high-converting websites across finance, fashion, healthcare, real estate, SaaS and hospitality.',
    keywords:
      'web design portfolio, website case studies, client success stories, Velniq Labs work',
  },
  pricing: {
    id: 'pricing',
    path: '/pricing',
    title: `Website Design Pricing in India | ${SITE_NAME}`,
    description:
      'Transparent website packages in INR. Compare plans and request a final sales quotation for custom features on WhatsApp.',
    keywords:
      'website design cost India, website package price, custom website quotation, Velniq Labs pricing',
  },
  about: {
    id: 'about',
    path: '/about',
    title: `About Us | ${SITE_NAME}`,
    description:
      'Velniq Labs is a remote-first website design studio based in India. We craft premium sites that look sharp and convert visitors into customers.',
    keywords: 'about Velniq Labs, website design studio India, remote web design agency',
  },
  contact: {
    id: 'contact',
    path: '/contact',
    title: `Contact & Free Quote | ${SITE_NAME}`,
    description:
      'Talk to Velniq Labs on WhatsApp (+91 73376 67066) for a free website quote. Usually replies within 15 minutes.',
    keywords: 'contact website designer, WhatsApp website quote, hire web designer India',
  },
};

export const PATH_TO_PAGE: Record<string, PageId> = Object.fromEntries(
  Object.values(PAGE_SEO).map((p) => [p.path, p.id])
) as Record<string, PageId>;

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const clean = pathname.replace(/\/+$/, '');
  return clean || '/';
}

export function pathToPageId(pathname: string): PageId {
  const path = normalizePath(pathname);
  return PATH_TO_PAGE[path] ?? 'home';
}

export function pageIdToPath(id: string): string {
  const page = PAGE_SEO[id as PageId];
  return page?.path ?? '/';
}

export function absoluteUrl(path: string): string {
  if (path.startsWith('http')) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
