import type { ServiceItem } from '../types';

export const servicesData: ServiceItem[] = [
  {
    id: 'custom-website-design',
    title: 'Custom Website Design',
    iconName: 'Layout',
    shortDesc: 'Bespoke UI/UX website design crafted specifically for your brand identity and conversion goals.',
    fullDesc: 'We create 100% tailor-made digital experiences from scratch. No cookie-cutter templates—just custom design tailored to captivate your audience, project authority, and convert visitors into paying clients. Custom requirements welcome — contact sales for a final quotation.',
    features: [
      'Tailored UI/UX Figma Prototypes',
      'Mobile-First Responsive Architecture',
      'Custom Animations & Micro-Interactions',
      'SEO-Optimized Code Structure',
      'Fast Load Speeds (95+ Lighthouse Score)'
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Figma'],
    startingPrice: 31499,
    badge: 'Most Popular'
  },
  {
    id: 'ecommerce-websites',
    title: 'E-Commerce Websites',
    iconName: 'ShoppingBag',
    shortDesc: 'High-performing online stores optimized for maximum sales, instant checkout, and seamless inventory management.',
    fullDesc: 'Turn browsers into buyers with our high-conversion e-commerce development. From product catalog setup to secure payment gateways and instant WhatsApp checkout, we build scalable online storefronts.',
    features: [
      'Custom Shopping Cart & Checkout',
      'Payment Gateway Integration (Stripe, Razorpay, PayPal)',
      'Inventory & Order Management',
      'WhatsApp Order Instant Checkout',
      'Mobile Shopping Optimization'
    ],
    technologies: ['Shopify', 'Next.js', 'WooCommerce', 'Stripe', 'Tailwind CSS'],
    startingPrice: 47499,
    badge: 'High Conversion'
  },
  {
    id: 'website-redesign',
    title: 'Website Redesign',
    iconName: 'RefreshCw',
    shortDesc: 'Transform outdated, slow websites into high-converting modern digital powerhouses.',
    fullDesc: 'Is your current website feeling slow, outdated, or failing to generate leads? We revamp your existing website with modern aesthetics, faster page load speeds, and optimized conversion funnels.',
    features: [
      'Modern UI/UX Aesthetic Overhaul',
      'Speed & Performance Optimization',
      'Content Migration & SEO Preservation',
      'Mobile Responsiveness Fixes',
      'Conversion Rate Optimization (CRO)'
    ],
    technologies: ['Vite', 'React', 'Tailwind CSS', 'PageSpeed Insights'],
    startingPrice: 22499
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    iconName: 'Palette',
    shortDesc: 'User-centered design systems, wireframes, and interactive prototypes built for delightful user experiences.',
    fullDesc: 'We conduct deep user research to design intuitive interfaces that reduce friction and maximize user engagement. From wireframing to high-fidelity clickable prototypes, we cover every pixel.',
    features: [
      'User Journey & Wireframing',
      'Interactive Figma Prototypes',
      'Design System & Component Library',
      'Usability Testing & Feedback',
      'Developer-Ready Handout Tokens'
    ],
    technologies: ['Figma', 'Adobe XD', 'Protopie', 'Storybook'],
    startingPrice: 26499
  },
  {
    id: 'seo-optimization',
    title: 'Search Engine Optimization (SEO)',
    iconName: 'Search',
    shortDesc: 'Drive high-intent organic traffic to your business with proven technical, on-page, and local SEO strategies.',
    fullDesc: 'Get noticed on the first page of Google. Our technical and content SEO strategies ensure your brand gets continuous targeted organic traffic and local Google Maps visibility.',
    features: [
      'Comprehensive Keyword Research',
      'Technical SEO & Speed Optimization',
      'On-Page Meta & Schema Markup',
      'Google My Business & Local SEO',
      'Monthly Ranking & Analytics Reports'
    ],
    technologies: ['Google Search Console', 'Ahrefs', 'SEMrush', 'Schema.org'],
    startingPrice: 18999,
    badge: 'Traffic Booster'
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing & PPC',
    iconName: 'TrendingUp',
    shortDesc: 'Google Ads, Meta Ads, and social campaigns for measurable ROI — launching soon at Velniq Labs.',
    fullDesc: 'Our full digital marketing suite (Google Ads, Meta Ads, retargeting, and campaign management) is launching soon. Join the waitlist on WhatsApp and we’ll notify you the moment it goes live.',
    features: [
      'Google Ads & Search PPC',
      'Meta (Facebook & Instagram) Campaign Setup',
      'Retargeting & Lead Funnel Optimization',
      'Conversion Tracking & Analytics',
      'Dedicated Campaign Manager'
    ],
    technologies: ['Google Ads', 'Meta Business Suite', 'Google Analytics 4'],
    startingPrice: 31499,
    badge: 'Launching Soon',
    comingSoon: true
  },
  {
    id: 'branding',
    title: 'Branding',
    iconName: 'Sparkles',
    shortDesc: 'Cohesive brand identity systems — colors, typography, voice, and visual guidelines that scale.',
    fullDesc: 'Build a cohesive brand image that stands out in crowded markets. We create brand guidelines, stationery, and digital visual assets that leave a lasting impression.',
    features: [
      'Brand Strategy Workshop',
      'Color Palette & Typography System',
      'Comprehensive Brand Guidelines PDF',
      'Business Cards & Letterhead Templates',
      'Social Media Assets & Kit'
    ],
    technologies: ['Adobe Illustrator', 'Photoshop', 'Figma'],
    startingPrice: 18999
  },
  {
    id: 'logo-design',
    title: 'Logo Design',
    iconName: 'PenTool',
    shortDesc: 'Distinctive logo concepts with revisions, vector files, and usage-ready brand marks.',
    fullDesc: 'Get a memorable logo that works across web, print, and social. Multiple concepts, iterative revisions, and full file delivery included.',
    features: [
      '3 Initial Logo Concepts',
      'Unlimited Revisions (within package)',
      'Vector & PNG File Delivery',
      'Favicon & Social Avatar Pack',
      'Simple Usage Guidelines'
    ],
    technologies: ['Adobe Illustrator', 'Figma', 'SVG Export'],
    startingPrice: 11499
  },
  {
    id: 'website-hosting',
    title: 'Hosting',
    iconName: 'Server',
    shortDesc: 'High-speed cloud hosting with SSL, CDN, and 99.9% uptime for your live website.',
    fullDesc: 'Deploy on optimized infrastructure with SSL certificates, global CDN, and proactive uptime monitoring so your site stays fast and available.',
    features: [
      '99.9% Uptime Cloud Hosting',
      'Free SSL Certificate',
      'Global CDN Acceleration',
      'Daily Automated Backups',
      'Email / Domain Setup Assistance'
    ],
    technologies: ['Vercel', 'AWS CloudFront', 'Cloudflare'],
    startingPrice: 1999,
    priceSuffix: '/mo'
  },
  {
    id: 'website-maintenance',
    title: 'Maintenance',
    iconName: 'ShieldCheck',
    shortDesc: 'Ongoing updates, security patches, content changes, and priority WhatsApp support.',
    fullDesc: 'Keep your website secure and up-to-date without lifting a finger. Monthly content updates, security scanning, and dedicated support included.',
    features: [
      'Monthly Content Updates (Up to 3 hrs)',
      '24/7 Security Scanning',
      'Plugin / Dependency Updates',
      'Performance Health Checks',
      'Priority WhatsApp Tech Support'
    ],
    technologies: ['GitHub', 'Cloudflare', 'Uptime Monitoring'],
    startingPrice: 3999,
    priceSuffix: '/mo',
    badge: 'Peace of Mind'
  }
];
