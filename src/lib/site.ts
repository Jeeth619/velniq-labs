/** Site-wide constants for SEO, schema, and sharing. */
export const SITE_NAME = 'Velniq Labs';
export const SITE_TAGLINE = 'Premium Website Design · Digital Marketing Launching Soon';

/** Production domain — override with VITE_SITE_URL when .com is live */
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL as string | undefined
)?.replace(/\/$/, '') || 'https://velniq-labs.vercel.app';

export const SITE_LOGO = `${SITE_URL}/velniq-labs-logo.png`;
export const DEFAULT_OG_IMAGE = SITE_LOGO;

export const CONTACT_EMAIL = 'hello@velniqlabs.com';
export const CAREERS_EMAIL = 'creatorweb580@gmail.com';
export const LEADS_EMAIL = 'creatorweb580@gmail.com';
export const CONTACT_PHONE_DISPLAY = '+91 73376 67066';
export const CONTACT_PHONE_E164 = '+917337667066';

export const BUSINESS_AREA = 'India';
export const BUSINESS_TYPE = 'ProfessionalService';

/** Set in Vercel env / .env — leave empty until you have IDs */
export const GA_MEASUREMENT_ID =
  (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined) || '';
export const META_PIXEL_ID =
  (import.meta.env.VITE_META_PIXEL_ID as string | undefined) || '';
