import { useEffect } from 'react';
import type { PageId } from '../../lib/seo';
import { PAGE_SEO, absoluteUrl } from '../../lib/seo';
import {
  SITE_NAME,
  SITE_URL,
  SITE_LOGO,
  DEFAULT_OG_IMAGE,
  CONTACT_EMAIL,
  CONTACT_PHONE_E164,
  CONTACT_PHONE_DISPLAY,
  BUSINESS_AREA,
  GA_MEASUREMENT_ID,
} from '../../lib/site';
import { WHATSAPP_NUMBER } from '../../lib/whatsapp';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(id: string, data: Record<string, unknown>) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement('script');
    el.id = id;
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

function ensureGa(measurementId: string) {
  if (!measurementId || document.getElementById('ga4-src')) return;

  const src = document.createElement('script');
  src.id = 'ga4-src';
  src.async = true;
  src.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(src);

  const inline = document.createElement('script');
  inline.id = 'ga4-inline';
  inline.textContent = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${measurementId}', { anonymize_ip: true });
  `;
  document.head.appendChild(inline);
}

interface SeoHeadProps {
  pageId: PageId | string;
}

export function SeoHead({ pageId }: SeoHeadProps) {
  useEffect(() => {
    const seo = PAGE_SEO[(pageId as PageId)] ?? PAGE_SEO.home;
    const url = absoluteUrl(seo.path);
    const ogTitle = seo.ogTitle ?? seo.title;
    const ogDescription = seo.ogDescription ?? seo.description;

    document.title = seo.title;
    document.documentElement.lang = 'en';

    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'keywords', seo.keywords);
    upsertMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1');
    upsertMeta('name', 'author', SITE_NAME);
    upsertMeta('name', 'geo.region', 'IN');
    upsertMeta('name', 'geo.placename', BUSINESS_AREA);

    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:title', ogTitle);
    upsertMeta('property', 'og:description', ogDescription);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:image', DEFAULT_OG_IMAGE);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', ogTitle);
    upsertMeta('name', 'twitter:description', ogDescription);
    upsertMeta('name', 'twitter:image', DEFAULT_OG_IMAGE);

    upsertLink('canonical', url);

    upsertJsonLd('schema-organization', {
      '@context': 'https://schema.org',
      '@type': ['Organization', 'ProfessionalService'],
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: SITE_LOGO,
      image: SITE_LOGO,
      description:
        'Remote-first website design and digital marketing studio in India. Custom websites, e-commerce, portfolios, UI/UX and SEO.',
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE_E164,
      areaServed: {
        '@type': 'Country',
        name: 'India',
      },
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'IN',
        addressRegion: BUSINESS_AREA,
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: CONTACT_PHONE_E164,
          contactType: 'sales',
          availableLanguage: ['English', 'Hindi'],
          areaServed: 'IN',
        },
        {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          url: `https://wa.me/${WHATSAPP_NUMBER}`,
          availableLanguage: ['English', 'Hindi'],
        },
      ],
      sameAs: [`https://wa.me/${WHATSAPP_NUMBER}`],
      priceRange: '₹₹',
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '21:00',
      },
    });

    upsertJsonLd('schema-website', {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description: PAGE_SEO.home.description,
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-IN',
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_URL}/catalog?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    });

    upsertJsonLd('schema-webpage', {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: seo.title,
      description: seo.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-IN',
    });

    if (GA_MEASUREMENT_ID) {
      ensureGa(GA_MEASUREMENT_ID);
      const w = window as Window & { gtag?: (...args: unknown[]) => void };
      w.gtag?.('event', 'page_view', {
        page_title: seo.title,
        page_location: url,
        page_path: seo.path,
      });
    }

    // Help screen readers / a11y announce page changes
    const live = document.getElementById('seo-route-announce');
    if (live) live.textContent = `${seo.title}. ${CONTACT_PHONE_DISPLAY}`;
  }, [pageId]);

  return (
    <div id="seo-route-announce" className="sr-only" aria-live="polite" aria-atomic="true" />
  );
}
