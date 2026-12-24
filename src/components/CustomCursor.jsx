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

    const isFinePointer =
      window.matchMedia &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Disable completely on touch devices and reduced-motion users
    if (!isFinePointer || prefersReduced) return;

    const core = coreRef.current;
    const aura = auraRef.current;
    if (!core || !aura) return;

    document.body.classList.add('has-custom-cursor');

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

    const updateState = (el) => {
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
        targetCoreOpacity = 0.25;
        targetAuraOpacity = 0.16;
      } else if (isHoveringInteractive) {
        targetCoreScale = 1.32;
        targetAuraScale = 1.35;
        targetCoreOpacity = 0.96;
        targetAuraOpacity = 0.82;
      } else {
        targetCoreScale = 1;
        targetAuraScale = 1;
        targetCoreOpacity = 0.78;
        targetAuraOpacity = 0.56;
      }
    };

    const handleMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        coreX = targetX;
        coreY = targetY;
        auraX = targetX;
        auraY = targetY;
      }
      updateState(e.target);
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

    const animate = () => {
      rafId = requestAnimationFrame(animate);

      // Smooth fluid follow: responsive core, gentle trailing diffused aura
      coreX += (targetX - coreX) * 0.36;
      coreY += (targetY - coreY) * 0.36;
      auraX += (targetX - auraX) * 0.13;
      auraY += (targetY - auraY) * 0.13;

      coreScale += (targetCoreScale - coreScale) * 0.14;
      auraScale += (targetAuraScale - auraScale) * 0.1;
      coreOpacity += (targetCoreOpacity - coreOpacity) * 0.12;
      auraOpacity += (targetAuraOpacity - auraOpacity) * 0.1;

      core.style.opacity = coreOpacity.toFixed(3);
      aura.style.opacity = auraOpacity.toFixed(3);

      core.style.transform = `translate3d(${coreX}px, ${coreY}px, 0) translate(-50%, -50%) scale(${coreScale})`;
      aura.style.transform = `translate3d(${auraX}px, ${auraY}px, 0) translate(-50%, -50%) scale(${auraScale})`;
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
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
