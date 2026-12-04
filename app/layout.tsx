import type { Metadata } from 'next';
import { Outfit, DM_Sans, JetBrains_Mono } from 'next/font/google';
import { SmoothScrollProvider } from '@/shared/components/SmoothScrollProvider';
import { Navbar } from '@/features/layout/components/Navbar';
import { Footer } from '@/features/layout/components/Footer';
import { FloatingContact } from '@/features/layout/components/FloatingContact';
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
  title: 'Triple A Estudio | Software a Medida, Sistemas en Excel y Plantillas',
  description:
    'Desarrollamos plataformas web, puntos de venta, sistemas administrativos en Excel y plantillas corporativas para ordenar la operación de tu negocio.',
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
      </body>
    </html>
  );
}