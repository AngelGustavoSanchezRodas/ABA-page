export const WHATSAPP_PHONE = '50258463811';
export const WHATSAPP_DISPLAY = '+502 5846 3811';

export function buildWhatsAppWebUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_PHONE}`;
  if (!message?.trim()) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppAppUrl(message?: string): string {
  const base = `whatsapp://send?phone=${WHATSAPP_PHONE}`;
  if (!message?.trim()) return base;
  return `${base}&text=${encodeURIComponent(message)}`;
}
