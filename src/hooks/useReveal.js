import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-reveal for every [data-reveal] element inside scopeRef.
 *   data-reveal="up" (default) | "left" | "right"
 * - Skipped entirely when the visitor prefers reduced motion.
 * - Sideways slides only apply from 900px up, so phones never get horizontal overflow.
 * - Reverted on unmount: no leaked ScrollTriggers when navigating between routes.
 */
export default function useReveal(scopeRef) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const wide = window.matchMedia('(min-width: 900px)').matches;

    const ctx = gsap.context(() => {
      scope.querySelectorAll('[data-reveal]').forEach((el) => {
        const dir = el.dataset.reveal || 'up';
        const from = { opacity: 0 };
        if (dir === 'left' && wide) from.x = -80;
        else if (dir === 'right' && wide) from.x = 80;
        else from.y = 40;

        gsap.fromTo(el, from, {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          clearProps: 'transform', // so CSS :hover transforms keep working afterwards
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
        });
      });
    }, scope);

    return () => ctx.revert();
  }, [scopeRef]);
}
