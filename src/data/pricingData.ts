import type { PricingPackage } from '../types';

export const pricingPackages: PricingPackage[] = [
  {
    id: 'starter',
    name: 'Starter Package',
    tagline: 'Perfect for small businesses, startups & portfolio websites.',
    priceMonthly: 2499,
    priceAnnual: 24999,
    features: [
      { text: 'Custom 1-5 Page Responsive Website', included: true },
      { text: 'Mobile & Tablet Optimization', included: true },
      { text: 'Basic SEO Setup & Meta Tags', included: true },
      { text: 'WhatsApp Quick Chat Integration', included: true },
      { text: 'Contact Form & Google Maps', included: true },
      { text: 'Free SSL Certificate & Security', included: true },
      { text: 'E-Commerce & Online Store', included: false },
      { text: 'Custom Admin Dashboard', included: false },
      { text: '24/7 Dedicated Priority Support', included: false }
    ],
    ctaText: 'Get Starter Package',
    whatsappMessage: "Hello! I'm interested in the Starter Package (₹24,999/yr after discount). Please share the final quotation."
  },
  {
    id: 'professional',
    name: 'Professional Package',
    tagline: 'Ideal for growing companies, service agencies & e-commerce brands.',
    priceMonthly: 4999,
    priceAnnual: 49999,
    popular: true,
    features: [
      { text: 'Custom Up to 12 Page Website', included: true },
      { text: 'Advanced UI/UX & Glassmorphism Design', included: true },
      { text: 'Comprehensive Technical & On-Page SEO', included: true },
      { text: 'WhatsApp Instant Order & Booking', included: true },
      { text: 'Full E-Commerce / Catalog Setup (Up to 50 items)', included: true },
      { text: 'Content Management System (CMS)', included: true },
      { text: 'Speed Optimization (95+ Lighthouse Score)', included: true },
      { text: 'Multi-Language Support', included: false },
      { text: 'Dedicated Account Manager', included: true }
    ],
    ctaText: 'Get Professional Package',
    whatsappMessage: "Hello! I'm interested in the Professional Package (₹49,999/yr after discount). Please share the final quotation."
  },
  {
    id: 'premium',
    name: 'Enterprise Premium',
    tagline: 'Tailored enterprise platforms with custom web apps & digital marketing.',
    priceMonthly: 8999,
    priceAnnual: 89999,
    features: [
      { text: 'Unlimited Custom Pages & Subdomains', included: true },
      { text: 'Tailor-Made Bespoke Design System', included: true },
      { text: 'Full E-Commerce with Unlimited Products', included: true },
      { text: 'Custom Web Application & API Integrations', included: true },
      { text: 'Advanced PPC & Digital Marketing Strategy', included: true },
      { text: 'Multi-Language & Localization', included: true },
      { text: '24/7 Priority WhatsApp & Phone Tech Support', included: true },
      { text: 'Dedicated Project Manager & Designer', included: true },
      { text: 'Lifetime Maintenance & Cloud Backups', included: true }
    ],
    ctaText: 'Get Enterprise Plan',
    whatsappMessage: "Hello! I'm interested in the Enterprise Premium Package (₹89,999/yr after discount). Please share the final quotation."
  }
];

export const featureComparison = [
  { feature: 'Number of Pages', starter: '1 - 5 Pages', pro: 'Up to 12 Pages', enterprise: 'Unlimited Pages' },
  { feature: 'Design Quality', starter: 'Modern Template', pro: 'Custom UI/UX', enterprise: 'Bespoke Design System' },
  { feature: 'Mobile Responsiveness', starter: 'Yes', pro: 'Yes', enterprise: 'Yes' },
  { feature: 'WhatsApp Integration', starter: 'Basic Button', pro: 'Order & Form Sync', enterprise: 'Custom Bot & API' },
  { feature: 'SEO Optimization', starter: 'Basic On-Page', pro: 'Advanced Technical SEO', enterprise: 'Full Organic Ranking Strategy' },
  { feature: 'E-Commerce Capabilities', starter: 'No', pro: 'Up to 50 Products', enterprise: 'Unlimited Products & Payments' },
  { feature: 'Page Load Speed', starter: '< 2.5s', pro: '< 1.2s (95+ Score)', enterprise: '< 0.8s Global CDN' },
  { feature: 'Revision Rounds', starter: '2 Rounds', pro: '5 Rounds', enterprise: 'Unlimited Revisions' },
  { feature: 'Maintenance & Support', starter: '30 Days Free', pro: '6 Months Free', enterprise: '1 Year 24/7 Priority Support' },
  { feature: 'Custom Requirements', starter: 'Via Sales Team Quote', pro: 'Via Sales Team Quote', enterprise: 'Fully Custom Quote' }
];
