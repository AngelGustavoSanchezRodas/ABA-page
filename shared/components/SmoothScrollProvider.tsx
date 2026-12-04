'use client';

import { useEffect } from 'react';
import { smoothScrollToSection } from '@/lib/smoothScroll';

export const SmoothScrollProvider = () => {
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;

      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const [cleanId] = href.slice(1).split('?');
      if (!cleanId) return;

      const targetElement = document.getElementById(cleanId);
      if (!targetElement) return;

      e.preventDefault();
      smoothScrollToSection(href);
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return null;
};