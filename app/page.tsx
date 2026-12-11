import { HeroSection } from '@/features/landing/components/HeroSection';
import { ServicesSection } from '@/features/landing/components/ServicesSection';
import { BenefitsSection } from '@/features/landing/components/BenefitsSection';
import { ContactSection } from '@/features/landing/components/ContactSection';
import { siteConfig, siteLinks } from '@/lib/config/site';

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: siteLinks.phoneInternational,
  areaServed: {
    '@type': 'Country',
    name: 'Guatemala',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servicios de Triple A Estudio',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Software a Medida y Plataformas Web',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Sistemas Operativos en Google Sheets',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Automatizaciones de WhatsApp y Procesos con Google',
        },
      },
    ],
  },
};

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HeroSection />
      <ServicesSection />
      <BenefitsSection />
      <ContactSection />
    </main>
  );
}
