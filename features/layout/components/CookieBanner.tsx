'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { button3D } from '@/lib/buttonStyles';

export const COOKIE_CONSENT_KEY = 'cookie_consent';
export type CookieConsentValue = 'accepted' | 'rejected';

export function CookieBanner() {
  const [consent, setConsent] = useState<'loading' | 'pending' | CookieConsentValue>(
    'loading'
  );

  useEffect(() => {
    let initial: 'pending' | CookieConsentValue = 'pending';
    try {
      const stored = window.localStorage.getItem(COOKIE_CONSENT_KEY);
      if (stored === 'accepted' || stored === 'rejected') {
        initial = stored;
      }
    } catch {
      initial = 'pending';
    }

    const frame = window.requestAnimationFrame(() => {
      setConsent(initial);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const handleChoice = (value: CookieConsentValue) => {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
    } catch {
      // Ignorar si el almacenamiento está restringido
    }
    window.dispatchEvent(
      new CustomEvent<CookieConsentValue>('triplea:cookie-consent', {
        detail: value,
      })
    );
    setConsent(value);
  };

  if (consent !== 'pending') {
    return null;
  }

  return (
    <aside
      aria-label="Aviso de privacidad y cookies"
      className="fixed right-4 bottom-4 left-4 z-50 rounded-2xl border border-stone-200/90 bg-[#FFFBF9] p-4 shadow-[0_18px_40px_-15px_rgba(28,25,23,0.18)] sm:right-auto sm:left-6 sm:max-w-md sm:p-5"
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600">
          <ShieldCheck className="h-4 w-4" />
        </div>
        <div className="text-xs leading-relaxed text-stone-600">
          <p className="font-semibold text-stone-900">
            Tu privacidad es sencilla aquí.
          </p>
          <p className="mt-1">
            Solo usamos tecnologías técnicas esenciales para que la página funcione correctamente. No recolectamos, rastreamos ni vendemos información personal más allá de la que tú decides enviarnos voluntariamente al contactarnos.{' '}
            <Link
              href="/privacidad"
              className="font-semibold text-rose-700 underline decoration-rose-300 underline-offset-2 hover:text-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
            >
              Ver aviso
            </Link>
          </p>

          <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleChoice('accepted')}
              className={`rounded-xl px-4 py-2 text-xs font-semibold ${button3D.primary}`}
            >
              Aceptar
            </button>
            <button
              type="button"
              onClick={() => handleChoice('rejected')}
              className={`rounded-xl px-4 py-2 text-xs font-semibold ${button3D.secondary}`}
            >
              Rechazar
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
