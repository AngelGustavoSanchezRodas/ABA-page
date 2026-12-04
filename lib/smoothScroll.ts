'use client';

import { animate, type AnimationPlaybackControls } from 'framer-motion';

const NAVBAR_OFFSET = 76; // Altura del Navbar (64px) + margen respirable

export const SELECT_CONTACT_SERVICE_EVENT = 'contact:select-service';
export const ARRIVE_CONTACT_EVENT = 'contact:arrive';

let activeScrollAnimation: AnimationPlaybackControls | null = null;
let detachInterruptListeners: (() => void) | null = null;

function stopActiveScroll() {
  if (activeScrollAnimation) {
    activeScrollAnimation.stop();
    activeScrollAnimation = null;
  }
  if (detachInterruptListeners) {
    detachInterruptListeners();
    detachInterruptListeners = null;
  }
}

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

function animateWindowScroll(
  destination: number,
  duration: number,
  onComplete?: () => void
) {
  stopActiveScroll();

  const startY = window.scrollY;
  if (Math.abs(destination - startY) < 2) {
    window.scrollTo(0, destination);
    onComplete?.();
    return;
  }

  const handleUserInterrupt = () => {
    stopActiveScroll();
  };

  window.addEventListener('wheel', handleUserInterrupt, { passive: true, once: true });
  window.addEventListener('touchstart', handleUserInterrupt, { passive: true, once: true });
  detachInterruptListeners = () => {
    window.removeEventListener('wheel', handleUserInterrupt);
    window.removeEventListener('touchstart', handleUserInterrupt);
  };

  activeScrollAnimation = animate(startY, destination, {
    duration,
    ease: [0.22, 1, 0.36, 1], // Aceleración rápida y frenado muy suave
    onUpdate: (latest) => window.scrollTo(0, latest),
    onComplete: () => {
      stopActiveScroll();
      onComplete?.();
    },
  });
}

export function smoothScrollToSection(targetId: string) {
  const [cleanId, queryString] = targetId.replace(/^#/, '').split('?');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nextHash = queryString ? `#${cleanId}?${queryString}` : `#${cleanId || 'home'}`;

  dispatchServiceSelection(queryString);

  // Si va al inicio (#home), sube suavemente hasta arriba
  if (!cleanId || cleanId === 'home') {
    if (prefersReducedMotion) {
      window.scrollTo(0, 0);
    } else {
      animateWindowScroll(0, 0.8);
    }
    window.history.pushState(null, '', '#home');
    return;
  }

  const element = document.getElementById(cleanId);
  if (!element) return;

  const elementTop = element.getBoundingClientRect().top + window.scrollY;
  const destination = Math.max(0, elementTop - NAVBAR_OFFSET);

  const notifyArrival = () => {
    if (cleanId === 'contact') {
      window.dispatchEvent(new CustomEvent(ARRIVE_CONTACT_EVENT));
    }
  };

  if (prefersReducedMotion) {
    window.scrollTo(0, destination);
    notifyArrival();
  } else {
    const distance = Math.abs(destination - window.scrollY);
    const duration = Math.min(1.05, Math.max(0.6, distance / 1800));
    animateWindowScroll(destination, duration, notifyArrival);
  }

  window.history.pushState(null, '', nextHash);
}
