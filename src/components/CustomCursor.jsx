import React, { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [data-project-card], input[type="button"], input[type="submit"], select, summary';

const TEXT_INPUT_SELECTOR =
  'input[type="text"], input[type="email"], input[type="search"], textarea, [contenteditable="true"]';

export default function CustomCursor() {
  const auraRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const isFinePointer =
      window.matchMedia &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const isTouchCapable =
      'ontouchstart' in window ||
      (navigator && navigator.maxTouchPoints > 0) ||
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

    if (!isFinePointer && !isTouchCapable) return;

    const aura = auraRef.current;
    if (!aura) return;

    // Hide default OS cursor ONLY on desktop fine-pointer devices
    if (isFinePointer) {
      document.body.classList.add('has-custom-cursor');
    }

    let targetX = -200;
    let targetY = -200;
    let auraX = -200;
    let auraY = -200;
    let auraScale = 1;
    let targetScale = 1;
    let auraOpacity = 0;
    let targetOpacity = 0;
    let isVisible = false;
    let isHoveringInteractive = false;
    let isOverTextInput = false;
    let rafId = 0;

    const applyTransform = () => {
      aura.style.opacity = auraOpacity < 0.004 ? '0' : auraOpacity.toFixed(3);
      aura.style.transform = `translate3d(${auraX}px, ${auraY}px, 0) translate(-50%, -50%) scale(${auraScale})`;
    };

    const updateState = (el, isTouch = false) => {
      if (!el || !(el instanceof Element)) {
        isHoveringInteractive = false;
        isOverTextInput = false;
        return;
      }
      isOverTextInput = Boolean(el.closest(TEXT_INPUT_SELECTOR));
      isHoveringInteractive =
        !isOverTextInput && Boolean(el.closest(INTERACTIVE_SELECTOR));

      if (isOverTextInput) {
        targetScale = 0.65;
        targetOpacity = isTouch ? 0 : 0.22;
      } else if (isHoveringInteractive) {
        targetScale = isTouch ? 1.18 : 1.28;
        targetOpacity = isTouch ? 0.85 : 0.96;
      } else {
        targetScale = isTouch ? 0.95 : 1;
        targetOpacity = isTouch ? 0.78 : 0.86;
      }
    };

    const handleMouseMove = (e) => {
      if (e.pointerType === 'touch') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        auraX = targetX;
        auraY = targetY;
      }
      updateState(e.target, false);
    };

    const handleMouseLeave = () => {
      isVisible = false;
      targetOpacity = 0;
    };

    const handleMouseDown = () => {
      targetScale = isHoveringInteractive ? 1.12 : 0.86;
    };

    const handleMouseUp = () => {
      targetScale = isHoveringInteractive ? 1.28 : 1;
    };

    // Mobile & tablet touch interactions (passive — never blocks scrolling/swiping/tapping)
    const handleTouchStart = (e) => {
      const touch = e.touches && e.touches[0];
      if (!touch) return;
      targetX = touch.clientX;
      targetY = touch.clientY;
      auraX = targetX;
      auraY = targetY;
      isVisible = true;
      updateState(e.target, true);
    };

    const handleTouchMove = (e) => {
      const touch = e.touches && e.touches[0];
      if (!touch) return;
      targetX = touch.clientX;
      targetY = touch.clientY;
      if (!isVisible) {
        isVisible = true;
        auraX = targetX;
        auraY = targetY;
      }
      updateState(e.target, true);
    };

    const handleTouchEnd = () => {
      isVisible = false;
      isHoveringInteractive = false;
      targetOpacity = 0;
      targetScale = 0.86;
    };

    const animate = () => {
      rafId = requestAnimationFrame(animate);

      // Skip DOM writes when fully faded out and idle
      if (!isVisible && auraOpacity < 0.004) {
        return;
      }

      // Fast, responsive follow with minimal smoothing (no sluggish lag)
      auraX += (targetX - auraX) * 0.6;
      auraY += (targetY - auraY) * 0.6;

      auraScale += (targetScale - auraScale) * 0.28;
      auraOpacity += (targetOpacity - auraOpacity) * 0.24;

      if (Math.abs(targetX - auraX) < 0.1) auraX = targetX;
      if (Math.abs(targetY - auraY) < 0.1) auraY = targetY;

      applyTransform();
    };

    if (isFinePointer) {
      window.addEventListener('pointermove', handleMouseMove, { passive: true });
      document.addEventListener('mouseleave', handleMouseLeave);
      window.addEventListener('mousedown', handleMouseDown);
      window.addEventListener('mouseup', handleMouseUp);
    }

    if (isTouchCapable) {
      window.addEventListener('touchstart', handleTouchStart, { passive: true });
      window.addEventListener('touchmove', handleTouchMove, { passive: true });
      window.addEventListener('touchend', handleTouchEnd, { passive: true });
      window.addEventListener('touchcancel', handleTouchEnd, { passive: true });
    }

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      if (isFinePointer) {
        document.body.classList.remove('has-custom-cursor');
        window.removeEventListener('pointermove', handleMouseMove);
        document.removeEventListener('mouseleave', handleMouseLeave);
        window.removeEventListener('mousedown', handleMouseDown);
        window.removeEventListener('mouseup', handleMouseUp);
      }
      if (isTouchCapable) {
        window.removeEventListener('touchstart', handleTouchStart);
        window.removeEventListener('touchmove', handleTouchMove);
        window.removeEventListener('touchend', handleTouchEnd);
        window.removeEventListener('touchcancel', handleTouchEnd);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden"
    >
      {/* Single circular cyan-to-purple aura — no separate center dot or duplicate ring */}
      <div
        ref={auraRef}
        data-custom-cursor="aura"
        className="fixed top-0 left-0 w-[44px] h-[44px] rounded-full will-change-transform"
        style={{
          opacity: 0,
          background:
            'radial-gradient(circle, rgba(0, 229, 255, 0.72) 0%, rgba(0, 229, 255, 0.34) 28%, rgba(59, 10, 107, 0.42) 56%, transparent 78%)',
          boxShadow:
            '0 0 18px rgba(0, 229, 255, 0.3), 0 0 28px rgba(59, 10, 107, 0.38)',
          filter: 'blur(2.5px)',
          transform: 'translate3d(-200px, -200px, 0) translate(-50%, -50%)',
        }}
      />
    </div>
  );
}
