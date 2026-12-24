import React, { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [data-project-card], input[type="button"], input[type="submit"], select, summary';

const TEXT_INPUT_SELECTOR =
  'input[type="text"], input[type="email"], input[type="search"], textarea, [contenteditable="true"]';

export default function CustomCursor() {
  const coreRef = useRef(null);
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

    const core = coreRef.current;
    const aura = auraRef.current;
    if (!core || !aura) return;

    // Hide default OS cursor ONLY on desktop fine-pointer devices
    if (isFinePointer) {
      document.body.classList.add('has-custom-cursor');
    }

    let targetX = -200;
    let targetY = -200;
    let coreX = -200;
    let coreY = -200;
    let auraX = -200;
    let auraY = -200;
    let coreScale = 1;
    let auraScale = 1;
    let targetCoreScale = 1;
    let targetAuraScale = 1;
    let coreOpacity = 0;
    let auraOpacity = 0;
    let targetCoreOpacity = 0;
    let targetAuraOpacity = 0;
    let isVisible = false;
    let isHoveringInteractive = false;
    let isOverTextInput = false;
    let rafId = 0;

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
        targetCoreScale = 0.7;
        targetAuraScale = 0.65;
        targetCoreOpacity = isTouch ? 0 : 0.25;
        targetAuraOpacity = isTouch ? 0 : 0.16;
      } else if (isHoveringInteractive) {
        targetCoreScale = isTouch ? 1.18 : 1.32;
        targetAuraScale = isTouch ? 1.2 : 1.35;
        targetCoreOpacity = isTouch ? 0.78 : 0.96;
        targetAuraOpacity = isTouch ? 0.62 : 0.82;
      } else {
        targetCoreScale = isTouch ? 0.95 : 1;
        targetAuraScale = isTouch ? 0.95 : 1;
        targetCoreOpacity = isTouch ? 0.64 : 0.78;
        targetAuraOpacity = isTouch ? 0.48 : 0.56;
      }
    };

    // Desktop mouse movement (preserved verbatim)
    const handleMouseMove = (e) => {
      if (e.pointerType === 'touch') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        coreX = targetX;
        coreY = targetY;
        auraX = targetX;
        auraY = targetY;
      }
      updateState(e.target, false);
    };

    const handleMouseLeave = () => {
      isVisible = false;
      targetCoreOpacity = 0;
      targetAuraOpacity = 0;
    };

    const handleMouseDown = () => {
      targetCoreScale = isHoveringInteractive ? 1.15 : 0.88;
      targetAuraScale = isHoveringInteractive ? 1.18 : 0.9;
    };

    const handleMouseUp = () => {
      targetCoreScale = isHoveringInteractive ? 1.32 : 1;
      targetAuraScale = isHoveringInteractive ? 1.35 : 1;
    };

    // Mobile & tablet touch interactions (passive — never blocks scrolling/swiping/tapping)
    const handleTouchStart = (e) => {
      const touch = e.touches && e.touches[0];
      if (!touch) return;
      targetX = touch.clientX;
      targetY = touch.clientY;
      coreX = targetX;
      coreY = targetY;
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
        coreX = targetX;
        coreY = targetY;
        auraX = targetX;
        auraY = targetY;
      }
      updateState(e.target, true);
    };

    const handleTouchEnd = () => {
      isVisible = false;
      isHoveringInteractive = false;
      targetCoreOpacity = 0;
      targetAuraOpacity = 0;
      targetCoreScale = 0.85;
      targetAuraScale = 0.88;
    };

    const animate = () => {
      rafId = requestAnimationFrame(animate);

      // Skip unnecessary DOM writes when fully faded out and idle
      if (
        !isVisible &&
        coreOpacity < 0.004 &&
        auraOpacity < 0.004
      ) {
        return;
      }

      // Smooth fluid follow: responsive core, gentle trailing diffused aura
      coreX += (targetX - coreX) * 0.36;
      coreY += (targetY - coreY) * 0.36;
      auraX += (targetX - auraX) * 0.13;
      auraY += (targetY - auraY) * 0.13;

      coreScale += (targetCoreScale - coreScale) * 0.14;
      auraScale += (targetAuraScale - auraScale) * 0.1;
      coreOpacity += (targetCoreOpacity - coreOpacity) * 0.14;
      auraOpacity += (targetAuraOpacity - auraOpacity) * 0.12;

      core.style.opacity = coreOpacity < 0.004 ? '0' : coreOpacity.toFixed(3);
      aura.style.opacity = auraOpacity < 0.004 ? '0' : auraOpacity.toFixed(3);

      core.style.transform = `translate3d(${coreX}px, ${coreY}px, 0) translate(-50%, -50%) scale(${coreScale})`;
      aura.style.transform = `translate3d(${auraX}px, ${auraY}px, 0) translate(-50%, -50%) scale(${auraScale})`;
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
      {/* Large diffused circular purple-and-cyan aura (no hard edges or borders) */}
      <div
        ref={auraRef}
        data-custom-cursor="aura"
        className="fixed top-0 left-0 w-[164px] h-[164px] rounded-full will-change-transform mix-blend-screen"
        style={{
          opacity: 0,
          background:
            'radial-gradient(circle, rgba(0, 229, 255, 0.36) 0%, rgba(59, 10, 107, 0.42) 44%, rgba(59, 10, 107, 0.14) 68%, transparent 100%)',
          filter: 'blur(18px)',
          transform: 'translate3d(-200px, -200px, 0) translate(-50%, -50%)',
        }}
      />

      {/* Small soft bright center glow (feathered radial gradient, zero solid shape) */}
      <div
        ref={coreRef}
        data-custom-cursor="core"
        className="fixed top-0 left-0 w-[26px] h-[26px] rounded-full will-change-transform mix-blend-screen"
        style={{
          opacity: 0,
          background:
            'radial-gradient(circle, rgba(0, 229, 255, 0.85) 0%, rgba(0, 229, 255, 0.38) 38%, rgba(59, 10, 107, 0.25) 68%, transparent 100%)',
          filter: 'blur(3px)',
          transform: 'translate3d(-200px, -200px, 0) translate(-50%, -50%)',
        }}
      />
    </div>
  );
}
