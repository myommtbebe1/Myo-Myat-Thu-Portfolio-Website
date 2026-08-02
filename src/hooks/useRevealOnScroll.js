import { useEffect } from 'react';

function observeRevealElements() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pending = document.querySelectorAll('.reveal:not(.reveal-visible)');

  if (!pending.length) {
    return null;
  }

  if (prefersReduced) {
    pending.forEach((el) => el.classList.add('reveal-visible'));
    return null;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -5% 0px' }
  );

  pending.forEach((el) => observer.observe(el));
  return observer;
}

export function useRevealOnScroll() {
  useEffect(() => {
    let observer = observeRevealElements();
    let timeoutId;

    const scheduleObserve = () => {
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        observer?.disconnect();
        observer = observeRevealElements();
      }, 50);
    };

    const root = document.getElementById('root') ?? document.body;
    const mutationObserver = new MutationObserver(scheduleObserve);
    mutationObserver.observe(root, { childList: true, subtree: true });

    return () => {
      observer?.disconnect();
      mutationObserver.disconnect();
      window.clearTimeout(timeoutId);
    };
  }, []);
}
