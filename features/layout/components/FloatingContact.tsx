'use client';

import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { smoothScrollToSection } from '@/lib/smoothScroll';

export function FloatingContact() {
  const [pastHero, setPastHero] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setPastHero(window.scrollY > 420);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const contactSection = document.getElementById('contact');
    if (!contactSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setContactVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(contactSection);
    return () => observer.disconnect();
  }, []);

  const isVisible = pastHero && !contactVisible;

  const handleClick = () => {
    smoothScrollToSection('#contact');
  };

  return (
    <div
      aria-hidden={!isVisible}
      className={`fixed right-5 bottom-5 z-40 transition-all duration-300 ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <button
        type="button"
        onClick={handleClick}
        tabIndex={isVisible ? 0 : -1}
        aria-label="Ir al formulario de contacto"
        className="group flex items-center gap-2.5 rounded-full border border-stone-700 bg-stone-900 px-4 py-3 text-xs font-semibold text-white shadow-[0_4px_0_0_#44403c,0_10px_24px_-6px_rgba(28,25,23,0.35)] transition-all duration-150 hover:-translate-y-0.5 hover:border-rose-700 hover:bg-rose-600 hover:shadow-[0_5px_0_0_#9f1239,0_12px_28px_-6px_rgba(225,29,72,0.35)] active:translate-y-[2px] active:shadow-[0_1px_0_0_#9f1239] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>
        <MessageCircle className="h-4 w-4 text-rose-400 transition-colors group-hover:text-white" />
        <span>Platicar por WhatsApp</span>
      </button>
    </div>
  );
}
