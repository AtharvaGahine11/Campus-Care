import { useEffect, useRef } from 'react';
import { disposeCelebration, triggerCelebration } from '../../lib/confetti3d';

/**
 * Observes a target element by data-testid and triggers a one-time celebration per page visit
 * only after the user has scrolled to it.
 */
export function CelebrationTrigger({ particleType = 'hearts', target = 'footer-wordmark' }) {
  const hasFiredRef = useRef(false);
  const hasScrolledRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 40) {
        hasScrolledRef.current = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const el = document.querySelector(`[data-testid="${target}"]`);
    if (!el || !('IntersectionObserver' in window)) {
      return () => {
        window.removeEventListener('scroll', onScroll);
        disposeCelebration();
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          entry.isIntersecting &&
          entry.intersectionRatio >= 0.6 &&
          hasScrolledRef.current &&
          !hasFiredRef.current
        ) {
          hasFiredRef.current = true;
          triggerCelebration(el, { particleType }).catch(console.error);
          observer.disconnect();
        }
      },
      { threshold: 0.6 }
    );

    observer.observe(el);

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
      disposeCelebration();
    };
  }, [particleType, target]);

  return null;
}
