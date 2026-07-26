import { SITE_NAME, SITE_URL } from './site';

export type PageId =
  | 'home'
  | 'catalog'
  | 'services'
  | 'portfolio'
  | 'pricing'
  | 'founders'
  | 'careers'
  | 'about'
  | 'contact'
  | 'get-quote'
  | 'admin';

export interface PageSeo {
  id: PageId;
  path: string;
  title: string;
  description: string;
  keywords: string;
  ogTitle?: string;
  ogDescription?: string;
  noindex?: boolean;
}

export const PAGE_SEO: Record<PageId, PageSeo> = {
  home: {
    id: 'home',
    path: '/',
    title: `${SITE_NAME} | Website Design Company in India`,
    description:
      'Velniq Labs is a website design company in India building custom websites, e-commerce stores, and landing pages that convert. Remote-first studio. Free WhatsApp quote — 20% OFF launch offer.',
    keywords:
      'website design company India, custom website design, e-commerce website developer India, landing page design agency, Velniq Labs',
    ogTitle: `${SITE_NAME} | Website Design Company in India`,
    ogDescription:
      'Custom website design, e-commerce development & landing pages. Remote-first studio in India. 20% OFF launch offer — free WhatsApp quote.',
  },
  catalog: {
    id: 'catalog',
    path: '/catalog',
    title: `Custom Website Design Templates India | ${SITE_NAME}`,
    description:
      'Browse 50+ customizable website design templates for business, e-commerce, clinics, education, restaurants and SaaS. Transparent INR pricing from Velniq Labs.',
    keywords:
      'custom website design templates, business website design India, clinic website design, e-commerce website templates, landing page designs',
  },
  services: {
    id: 'services',
    path: '/services',
    title: `E-Commerce Website Developer India | Custom Web Design Services | ${SITE_NAME}`,
    description:
      'Hire Velniq Labs for custom website design, e-commerce development, UI/UX, SEO setup and branding. Remote website design agency serving businesses across India.',
    keywords:
      'e-commerce website developer India, custom web design services, UI UX design agency, SEO website setup India, website redesign',
  },
  portfolio: {
    id: 'portfolio',
    path: '/portfolio',
    title: `Website Design Portfolio India | Case Studies | ${SITE_NAME}`,
    description:
      'See Velniq Labs website design portfolio and case studies across finance, fashion, healthcare, real estate, SaaS and hospitality in India.',
    keywords:
      'website design portfolio India, web design case studies, Velniq Labs portfolio, high converting website examples',
  },
  pricing: {
    id: 'pricing',
    path: '/pricing',
    title: `Website Design Cost India | Affordable Packages from ₹17,499 | ${SITE_NAME}`,
    description:
      'Transparent website design cost in India. Affordable packages from ₹17,499/yr with a limited 20% launch discount. Get a custom WhatsApp quotation from Velniq Labs.',
    keywords:
      'website design cost India, affordable website package, custom website quotation India, Velniq Labs pricing',
  },
  founders: {
    id: 'founders',
    path: '/founders',
    title: `Founders Program | Technology Partner for Startups | ${SITE_NAME}`,
    description:
      'Velniq Labs Founders Program — your fractional technical team. Flexible partnership models including project fees, equity participation, or revenue sharing for high-potential startups.',
    keywords:
      'startup technology partner India, fractional CTO, startup partnership equity, MVP development partner, Velniq Labs Founders Program',
  },
  careers: {
    id: 'careers',
    path: '/careers',
    title: `Careers | Sales Executive (Commission) Bengaluru | ${SITE_NAME}`,
    description:
      'Join Velniq Labs as a Sales Executive in Bengaluru. Commission-based (15% per sale), flexible full-time or part-time. Send your resume today.',
    keywords:
      'sales executive jobs Bengaluru, commission based sales jobs, website design sales career, Velniq Labs careers',
  },
  about: {
    id: 'about',
    path: '/about',
    title: `About Velniq Labs | Remote Website Design Agency India`,
    description:
      'About Velniq Labs — a remote-first website design agency in India crafting premium custom websites that look sharp and convert visitors into customers.',
    keywords:
      'about Velniq Labs, remote website design agency India, website design studio India',
  },
  contact: {
    id: 'contact',
    path: '/contact',
    title: `Hire Website Designer India | Free WhatsApp Quote | ${SITE_NAME}`,
    description:
      'Hire a website designer in India. Contact Velniq Labs on WhatsApp (+91 73376 67066) for a free website quote — usually replies within 15 minutes.',
    keywords:
      'hire website designer India, WhatsApp website quote, contact web design agency, free website consultation',
  },
  'get-quote': {
    id: 'get-quote',
    path: '/get-quote',
    title: `Get Free Website Quote | 20% OFF Launch Offer | ${SITE_NAME}`,
    description:
      'Saw our ad? Get a free website quote from Velniq Labs. 20% OFF launch offer on custom websites, e-commerce and landing pages. Chat on WhatsApp in minutes.',
    keywords:
      'free website quote India, 20% off website design, WhatsApp website quote, Velniq Labs offer',
  },
  admin: {
    id: 'admin',
    path: '/admin',
    title: `Admin Dashboard | ${SITE_NAME}`,
    description: 'Private analytics dashboard for Velniq Labs.',
    keywords: 'admin',
    noindex: true,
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

export function breadcrumbItems(pageId: PageId): { name: string; path: string }[] {
  const home = { name: 'Home', path: '/' };
  if (pageId === 'home') return [home];
  const seo = PAGE_SEO[pageId];
  const labels: Partial<Record<PageId, string>> = {
    catalog: 'Design Catalog',
    services: 'Services',
    portfolio: 'Portfolio',
    pricing: 'Pricing',
    founders: 'Founders Program',
    careers: 'Careers',
    about: 'About',
    contact: 'Contact',
    'get-quote': 'Get Quote',
    admin: 'Admin',
  };
  return [home, { name: labels[pageId] ?? seo.title, path: seo.path }];
}
