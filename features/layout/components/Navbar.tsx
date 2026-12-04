'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { TripleALogo } from '@/shared/components/branding/TripleALogo';

const navLinks = [
  { label: 'Servicios', href: '#services' },
  { label: 'Cómo trabajamos', href: '#benefits' },
  { label: 'Contacto', href: '#contact' },
];

const focusRingClass =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF7]';

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-stone-200 bg-[#FFFBF7]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="#home"
          onClick={() => setOpen(false)}
          className={`flex items-center gap-2.5 rounded-lg ${focusRingClass}`}
        >
          <TripleALogo />
        </Link>

        {/* Navegación Desktop */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-md px-1 py-0.5 text-sm font-medium text-stone-600 transition-colors hover:text-stone-900 ${focusRingClass}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex">
          <Link
            href="#contact"
            className={`inline-flex items-center gap-1.5 rounded-xl bg-rose-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-600 ${focusRingClass}`}
          >
            Cotizar proyecto
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Botón Móvil */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav-menu"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-[#FFF4EC] md:hidden ${focusRingClass}`}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Menú Móvil */}
      {open && (
        <div
          id="mobile-nav-menu"
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-stone-200 bg-white px-4 py-5 md:hidden"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col space-y-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium text-stone-700 hover:bg-[#FFF4EC] hover:text-stone-900 ${focusRingClass}`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className={`mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-600 ${focusRingClass}`}
            >
              Cotizar proyecto
              <ArrowUpRight size={15} />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};