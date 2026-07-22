export const WHATSAPP_NUMBER = '917337667066';
export const WHATSAPP_DISPLAY = '+91 73376 67066';

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello! I'm interested in getting a website designed for my business. Please share more details.";

export function getWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
