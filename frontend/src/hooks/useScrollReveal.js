import { useEffect } from 'react';

// Reversible IntersectionObserver scroll triggers for elements with [data-reveal].
export function useScrollReveal(rootRef) {
  useEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;

    const targets = rootEl.querySelectorAll('[data-reveal]');
    if (targets.length === 0) return;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || typeof window.IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-revealed', entry.isIntersecting);
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -4% 0px' },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [rootRef]);
}
