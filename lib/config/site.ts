interface SiteConfig {
  name: string;
  url: string;
  title: string;
  description: string;
  locale: string;
  phone: string;
  phoneCountryCode: string;
  whatsappMessage: string;
}

export const siteConfig: SiteConfig = {
  name: 'Triple A Estudio',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://tripleaestudio.gua.gt',
  title: 'Triple A Estudio | Software a Medida, Google Sheets y Automatizaciones',
  description:
    'Desarrollamos plataformas web, puntos de venta (POS), sistemas en Google Sheets y automatizaciones con WhatsApp y herramientas de Google en Guatemala para ordenar la operación de tu negocio.',
  locale: 'es_GT',
  phone: '58463811',
  phoneCountryCode: '502',
  whatsappMessage:
    'Hola Triple A Estudio, quisiera conversar sobre una solución para mi negocio.',
};

const cleanPhone = (phone: string) => phone.replace(/[^0-9]/g, '');
const normalizedPhone = cleanPhone(siteConfig.phone);
const countryCode = cleanPhone(siteConfig.phoneCountryCode);
const fullPhone = normalizedPhone.startsWith(countryCode)
  ? normalizedPhone
  : `${countryCode}${normalizedPhone}`;

export const siteLinks = {
  phoneInternational: `+${fullPhone}`,
  phone: `tel:+${fullPhone}`,
  whatsapp: `https://wa.me/${fullPhone}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`,
};
