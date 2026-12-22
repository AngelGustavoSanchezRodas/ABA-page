import type { Metadata } from 'next';
import { Outfit, DM_Sans, JetBrains_Mono } from 'next/font/google';
import { SmoothScrollProvider } from '@/shared/components/SmoothScrollProvider';
import { Navbar } from '@/features/layout/components/Navbar';
import { Footer } from '@/features/layout/components/Footer';
import { FloatingContact } from '@/features/layout/components/FloatingContact';
import { CookieBanner } from '@/features/layout/components/CookieBanner';
import { siteConfig } from '@/lib/config/site';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    'software a medida Guatemala',
    'desarrollo web Guatemala',
    'puntos de venta POS',
    'sistemas en Google Sheets',
    'automatización de WhatsApp',
    'integración herramientas de Google',
    'Triple A Estudio',
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: '/',
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${outfit.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#FFFBF7] font-sans text-stone-900 antialiased selection:bg-rose-200 selection:text-rose-950">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-rose-500 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:shadow-md focus:outline-none"
        >
          Saltar al contenido principal
        </a>
        <SmoothScrollProvider />
        <Navbar />
        {children}
        <Footer />
        <FloatingContact />
        <CookieBanner />
      </body>
    </html>
  );
}