'use client';

import { animate } from 'framer-motion';

const NAVBAR_OFFSET = 76; // Altura del Navbar (64px) + margen respirable

export const SELECT_CONTACT_SERVICE_EVENT = 'contact:select-service';

function dispatchServiceSelection(queryString?: string) {
  if (!queryString) return;
  const params = new URLSearchParams(queryString);
  const serviceId = params.get('service');
  if (serviceId) {
    window.dispatchEvent(
      new CustomEvent(SELECT_CONTACT_SERVICE_EVENT, { detail: serviceId })
    );
  }
}

export function smoothScrollToSection(targetId: string) {
  const [cleanId, queryString] = targetId.replace(/^#/, '').split('?');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nextHash = queryString ? `#${cleanId}?${queryString}` : `#${cleanId || 'home'}`;

  dispatchServiceSelection(queryString);

  // Si va al inicio (#home), sube hasta arriba
  if (!cleanId || cleanId === 'home') {
    if (prefersReducedMotion) {
      window.scrollTo(0, 0);
    } else {
      animate(window.scrollY, 0, {
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (latest) => window.scrollTo(0, latest),
      });
    }
    window.history.pushState(null, '', '#home');
    return;
  }

  const element = document.getElementById(cleanId);
  if (!element) return;

  const elementTop = element.getBoundingClientRect().top + window.scrollY;
  const destination = Math.max(0, elementTop - NAVBAR_OFFSET);

  if (prefersReducedMotion) {
    window.scrollTo(0, destination);
  } else {
    animate(window.scrollY, destination, {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1], // Aceleración rápida y frenado muy suave
      onUpdate: (latest) => window.scrollTo(0, latest),
    });
  }

  window.history.pushState(null, '', nextHash);
}
