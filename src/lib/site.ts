/** Site-wide constants for SEO, schema, and sharing. Update SITE_URL after you buy a domain. */
export const SITE_NAME = 'Velniq Labs';
export const SITE_TAGLINE = 'Premium Website Design · Digital Marketing Launching Soon';

/** Production domain — change this when your .com is live */
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL as string | undefined
)?.replace(/\/$/, '') || 'https://velniqlabs.com';

export const SITE_LOGO = `${SITE_URL}/velniq-labs-logo.png`;
export const DEFAULT_OG_IMAGE = SITE_LOGO;

export const CONTACT_EMAIL = 'hello@velniqlabs.com';
export const CONTACT_PHONE_DISPLAY = '+91 73376 67066';
export const CONTACT_PHONE_E164 = '+917337667066';

export const BUSINESS_AREA = 'India';
export const BUSINESS_TYPE = 'ProfessionalService';

/** Optional: set VITE_GA_MEASUREMENT_ID=G-XXXXXXXX in .env for Google Analytics 4 */
export const GA_MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined) || '';
