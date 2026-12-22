import Link from 'next/link';
import { TripleALogo } from '@/shared/components/branding/TripleALogo';

export const Footer = () => {
  return (
    <footer className="border-t border-stone-200 bg-[#FFFBF7] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <TripleALogo />
            <p className="mt-3 max-w-sm text-sm text-stone-600">
              Software a medida, sistemas en Google Sheets y automatizaciones para ordenar tu trabajo diario.
            </p>
          </div>

          <nav
            aria-label="Navegación de pie de página"
            className="flex flex-wrap gap-6 text-sm font-medium text-stone-600"
          >
            <Link
              href="/#services"
              className="rounded-md transition-colors hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              Servicios
            </Link>
            <Link
              href="/#benefits"
              className="rounded-md transition-colors hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              Forma de trabajo
            </Link>
            <Link
              href="/#contact"
              className="rounded-md transition-colors hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              Contacto
            </Link>
            <Link
              href="/privacidad"
              className="rounded-md transition-colors hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              Privacidad y Términos
            </Link>
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-stone-200/80 pt-6 text-xs text-stone-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Triple A Estudio · Guatemala</p>
          <div className="flex flex-wrap items-center gap-4 font-mono">
            <a
              href="https://wa.me/50258463811"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              WhatsApp: +502 5846 3811
            </a>
            <span aria-hidden="true" className="text-stone-300">
              ·
            </span>
            <p>tripleaestudio.gua.gt</p>
          </div>
        </div>
      </div>
    </footer>
  );
};