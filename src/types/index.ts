export type CategoryType = 
  | 'All' 
  | 'Business' 
  | 'E-Commerce' 
  | 'Portfolio' 
  | 'Restaurant' 
  | 'Healthcare' 
  | 'Education' 
  | 'Landing Pages';

export interface TemplateItem {
  id: string;
  name: string;
  category: CategoryType;
  subcategory: string;
  previewUrl: string;
  screenshotUrl: string;
  description: string;
  features: string[];
  startingPrice: number;
  rating: number;
  reviewsCount: number;
  popular?: boolean;
  featured?: boolean;
  demoUrl?: string;
  colorScheme: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  iconName: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  technologies: string[];
  startingPrice: number;
  priceSuffix?: string;
  badge?: string;
  comingSoon?: boolean;
}

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  industry: string;
  image: string;
  description: string;
  technologies: string[];
  results: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface PricingPackage {
  id: string;
  name: string;
  tagline: string;
  priceMonthly: number;
  priceAnnual: number;
  popular?: boolean;
  features: {
    text: string;
    included: boolean;
  }[];
  ctaText: string;
  whatsappMessage: string;
}

export interface FAQItem {
  id: string;
  category: 'General' | 'Design' | 'Pricing' | 'Support';
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  content: string;
  projectType: string;
}
