import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable GSAP ScrollTrigger hook providing repeatable, position-based
 * cinematic entrance animations across the entire portfolio.
 *
 * Each element's direction is determined by `data-reveal-dir` (default: 'left')
 * and NEVER reverses based on scroll direction:
 * - "left"   : enters smoothly from the LEFT (x: -54 -> 0, opacity: 0 -> 1)
 * - "right"  : enters smoothly from the RIGHT (x: +54 -> 0, opacity: 0 -> 1)
 * - "center" : subtle fade-in + slight scale transition (scale: 0.94 -> 1, opacity: 0 -> 1)
 *
 * Duration: slow, elegant cinematic pace (1.2s - 1.55s) with `power3.out`.
 * Replays every time elements re-enter the viewport (scrolling down OR up).
 */
export function useDirectionalScrollReveal(scopeRef) {
  useEffect(() => {
    const scope = scopeRef?.current;
    if (!scope) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const sections = Array.from(scope.querySelectorAll('[data-reveal-section]'));
    if (!sections.length) return;

    const allTargets = Array.from(scope.querySelectorAll('[data-reveal]'));

    if (prefersReduced) {
      allTargets.forEach((el) => {
        gsap.set(el, { opacity: 1, x: 0, y: 0, scale: 1, clearProps: 'transform' });
      });
      return;
    }

    const ctx = gsap.context(() => {
      const getOriginState = (el) => {
        const dir = el.getAttribute('data-reveal-dir') || 'left';
        const type = el.getAttribute('data-reveal') || 'text';

        if (dir === 'right') {
          return {
            opacity: 0,
            x: type === 'media' ? 62 : 48,
            y: 0,
            scale: 1,
          };
        }
        if (dir === 'center') {
          return {
            opacity: 0,
            x: 0,
            y: 0,
            scale: 0.94,
          };
        }
        // Default: 'left'
        return {
          opacity: 0,
          x: type === 'media' ? -62 : type === 'heading' ? -52 : -44,
          y: 0,
          scale: 1,
        };
      };

      const getDuration = (type) => {
        if (type === 'media') return 1.5;
        if (type === 'heading') return 1.38;
        if (type === 'card') return 1.32;
        return 1.24; // text / button
      };

      const animateIn = (elements) => {
        elements.forEach((el) => {
          const type = el.getAttribute('data-reveal') || 'text';
          const order = parseFloat(el.getAttribute('data-reveal-order') || '0');
          const from = getOriginState(el);
          const delay = Math.min(order * 0.12, 0.92);
          const duration = getDuration(type);

          gsap.killTweensOf(el);
          gsap.fromTo(el, from, {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration,
            delay,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        });
      };

      const resetElements = (elements) => {
        elements.forEach((el) => {
          gsap.killTweensOf(el);
          gsap.set(el, getOriginState(el));
        });
      };

      sections.forEach((section) => {
        const elements = Array.from(section.querySelectorAll('[data-reveal]'));
        if (!elements.length) return;

        elements.sort((a, b) => {
          const oa = parseFloat(a.getAttribute('data-reveal-order') || '0');
          const ob = parseFloat(b.getAttribute('data-reveal-order') || '0');
          return oa - ob;
        });

        // Start prepared at each element's position-based origin
        resetElements(elements);

        // Play immediately if already inside viewport on initial load
        const rect = section.getBoundingClientRect();
        const isInitiallyVisible = rect.top < window.innerHeight * 0.92 && rect.bottom > 80;
        let skipFirstEnter = false;
        if (isInitiallyVisible) {
          animateIn(elements);
          skipFirstEnter = true;
        }

        ScrollTrigger.create({
          trigger: section,
          start: 'top 88%',
          end: 'bottom 12%',
          onEnter: () => {
            if (skipFirstEnter) {
              skipFirstEnter = false;
              return;
            }
            animateIn(elements);
          },
          onEnterBack: () => {
            skipFirstEnter = false;
            animateIn(elements);
          },
          onLeave: () => {
            skipFirstEnter = false;
            resetElements(elements);
          },
          onLeaveBack: () => {
            skipFirstEnter = false;
            resetElements(elements);
          },
        });
      });

      const refreshTimer = setTimeout(() => {
        ScrollTrigger.refresh();
        // Ensure any section visible after initial hash scroll also animates in cleanly
        sections.forEach((section) => {
          const r = section.getBoundingClientRect();
          if (r.top < window.innerHeight * 0.92 && r.bottom > 80) {
            const els = Array.from(section.querySelectorAll('[data-reveal]'));
            animateIn(els);
          }
        });
      }, 240);

      return () => clearTimeout(refreshTimer);
    }, scopeRef);

    return () => {
      ctx.revert();
    };
  }, [scopeRef]);
}
