import { useEffect, useRef, useState } from 'react';

/**
 * Small utility hook to trigger animations when an element
 * enters the viewport. Uses IntersectionObserver if available
 * and falls back to always-visible on older browsers.
 */
export const useInView = <T extends HTMLElement>(
  options?: IntersectionObserverInit
) => {
  const ref = useRef<T | null>(null);
  const [isInView, setIsInView] = useState(() => {
    // Fallback for browsers without IntersectionObserver support.
    if (typeof window === 'undefined') {
      return false;
    }

    return !('IntersectionObserver' in window);
  });

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    if (!('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.15,
        ...options,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [options]);

  return { ref, isInView };
};

