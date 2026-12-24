import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Cpu, PenTool, LayoutGrid, Palette, Sparkles } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1];

// Harmonized creative vector icon (Figma-inspired geometry, strictly Amethyst & Electric Cyan)
function FigmaNodeIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M8.5 3.5H12V9.5H8.5C6.84 9.5 5.5 8.16 5.5 6.5C5.5 4.84 6.84 3.5 8.5 3.5Z" fill="#B668FF" />
      <path d="M12 3.5H15.5C17.16 3.5 18.5 4.84 18.5 6.5C18.5 8.16 17.16 9.5 15.5 9.5H12V3.5Z" fill="#00E5FF" />
      <path d="M8.5 9.5H12V15.5H8.5C6.84 15.5 5.5 14.16 5.5 12.5C5.5 10.84 6.84 9.5 8.5 9.5Z" fill="#8B3DFF" />
      <circle cx="15.25" cy="12.5" r="3" fill="#00E5FF" fillOpacity="0.95" />
      <path d="M8.5 15.5H12V18.5C12 20.16 10.66 21.5 9 21.5C7.07 21.5 5.5 19.93 5.5 18C5.5 16.62 6.84 15.5 8.5 15.5Z" fill="#6D4CFF" />
    </svg>
  );
}

const ORBIT_ICONS = [
  {
    id: 'code',
    label: 'Coding',
    pos: 'left-[2%] top-[8%]',
    border: 'border-[#B668FF]/80',
    glow: 'shadow-[0_0_24px_rgba(168,85,247,0.48)]',
    color: 'text-[#DEC2FF]',
    floatY: -9,
    delay: 0,
    tilt: -7,
    render: (c) => <Code2 className={c} strokeWidth={2.2} />,
  },
  {
    id: 'ai',
    label: 'AI Tools',
    pos: 'right-[3%] top-[5%]',
    border: 'border-[#00E5FF]/85',
    glow: 'shadow-[0_0_24px_rgba(0,229,255,0.48)]',
    color: 'text-[#00E5FF]',
    floatY: 8,
    delay: 0.45,
    tilt: 7,
    render: (c) => (
      <div className="relative flex items-center justify-center">
        <Cpu className={c} strokeWidth={2} />
        <span className="absolute text-[0.52rem] font-display font-extrabold text-white bg-[#090714] px-[2px] leading-none rounded-[2px]">
          AI
        </span>
      </div>
    ),
  },
  {
    id: 'figma',
    label: 'Figma & UI',
    pos: 'right-[-1%] sm:right-[0%] top-[44%]',
    border: 'border-[#B668FF]/80',
    glow: 'shadow-[0_0_24px_rgba(168,85,247,0.48)]',
    color: 'text-white',
    floatY: -10,
    delay: 0.9,
    tilt: -5,
    render: (c) => <FigmaNodeIcon className={c} />,
  },
  {
    id: 'pen',
    label: 'UI/UX Pen',
    pos: 'left-[-1%] sm:left-[0%] top-[46%]',
    border: 'border-[#00E5FF]/80',
    glow: 'shadow-[0_0_24px_rgba(0,229,255,0.46)]',
    color: 'text-[#8EF6FF]',
    floatY: 9,
    delay: 1.35,
    tilt: 6,
    render: (c) => <PenTool className={c} strokeWidth={2.1} />,
  },
  {
    id: 'layout',
    label: 'Interfaces',
    pos: 'left-[8%] bottom-[4%]',
    border: 'border-[#A855F7]/75',
    glow: 'shadow-[0_0_22px_rgba(156,77,255,0.42)]',
    color: 'text-[#D8B4FE]',
    floatY: -7,
    delay: 1.75,
    tilt: -4,
    render: (c) => <LayoutGrid className={c} strokeWidth={2.1} />,
  },
  {
    id: 'palette',
    label: 'Creative Design',
    pos: 'right-[6%] bottom-[5%]',
    border: 'border-[#C78CFF]/75',
    glow: 'shadow-[0_0_22px_rgba(182,104,255,0.42)]',
    color: 'text-[#D8B4FE]',
    floatY: 8,
    delay: 2.1,
    tilt: 5,
    render: (c) => <Palette className={c} strokeWidth={2.1} />,
  },
];

// Syntax-styled live code lines shown inside the angled laptop screen
const CODE_LINES = [
  { num: '01', parts: [{ t: 'const ', c: '#C78CFF' }, { t: 'Portfolio', c: '#00E5FF' }, { t: ' = () => {', c: '#E2E8F0' }] },
  { num: '02', parts: [{ t: '  const ', c: '#C78CFF' }, { t: 'stack', c: '#7AF2FF' }, { t: ' = [', c: '#E2E8F0' }, { t: "'AI'", c: '#B668FF' }, { t: ', ', c: '#E2E8F0' }, { t: "'UI'", c: '#00E5FF' }, { t: '];', c: '#E2E8F0' }] },
  { num: '03', parts: [{ t: '  return (', c: '#C78CFF' }] },
  { num: '04', parts: [{ t: '    <Hero ', c: '#00E5FF' }, { t: 'theme', c: '#C78CFF' }, { t: '="', c: '#94A3B8' }, { t: 'amethyst', c: '#B668FF' }, { t: '" />', c: '#00E5FF' }] },
  { num: '05', parts: [{ t: '    <Design ', c: '#00E5FF' }, { t: 'mode', c: '#C78CFF' }, { t: '="', c: '#94A3B8' }, { t: 'future', c: '#7AF2FF' }, { t: '" />', c: '#00E5FF' }] },
  { num: '06', parts: [{ t: '  );', c: '#E2E8F0' }] },
  { num: '07', parts: [{ t: '};', c: '#C78CFF' }] },
];

const SPARK_DOTS = [
  { x: '18%', y: '18%', s: 4, c: '#00E5FF', d: 0 },
  { x: '82%', y: '22%', s: 3.5, c: '#B668FF', d: 0.7 },
  { x: '10%', y: '72%', s: 3.5, c: '#B668FF', d: 1.4 },
  { x: '89%', y: '70%', s: 4, c: '#00E5FF', d: 0.4 },
  { x: '48%', y: '6%', s: 3, c: '#C78CFF', d: 1.8 },
];

export default function LaptopStage({ mouseRef }) {
  const prefersReducedMotion = useReducedMotion();
  const noMotion = !!prefersReducedMotion;
  const tiltRef = useRef(null);

  // Zero-re-render subtle mouse parallax tilt on the angled 3D laptop
  useEffect(() => {
    if (noMotion) return;
    let rafId = null;
    let cx = 0;
    let cy = 0;

    const tick = () => {
      const tx = mouseRef?.current?.x || 0;
      const ty = mouseRef?.current?.y || 0;
      cx += (tx - cx) * 0.055;
      cy += (ty - cy) * 0.055;
      if (tiltRef.current) {
        tiltRef.current.style.transform = `rotateY(${-14 + cx * 7}deg) rotateX(${7 - cy * 5}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [mouseRef, noMotion]);

  return (
    <div
      data-reveal-section
      className="relative w-full max-w-[440px] sm:max-w-[500px] lg:max-w-[475px] xl:max-w-[545px] mx-auto aspect-[5/4.2] flex items-center justify-center select-none"
      style={{ perspective: '1200px' }}
    >
      <div
        data-reveal="media"
        data-reveal-dir="right"
        data-reveal-order="1"
        className="relative w-full h-full flex items-center justify-center"
      >
      {/* Soft ambient purple & cyan studio glow behind the laptop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6%] rounded-full blur-[68px] opacity-80"
        style={{
          background:
            'radial-gradient(circle at 36% 52%, rgba(139, 61, 255, 0.58) 0%, rgba(59, 10, 107, 0.48) 44%, transparent 72%), radial-gradient(circle at 72% 40%, rgba(0, 229, 255, 0.42) 0%, transparent 62%)',
        }}
      />

      {/* Slowly rotating glowing purple & cyan circular neon rings behind the laptop */}
      <motion.svg
        viewBox="0 0 520 520"
        fill="none"
        aria-hidden="true"
        animate={noMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute w-[92%] h-[92%] z-0"
      >
        <defs>
          <linearGradient id="laptop-ring-1" x1="0" y1="260" x2="520" y2="260" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B668FF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#3B0A6B" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.95" />
          </linearGradient>
          <filter id="laptop-ring-glow" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle
          cx="260"
          cy="260"
          r="228"
          stroke="url(#laptop-ring-1)"
          strokeWidth="2.4"
          filter="url(#laptop-ring-glow)"
        />
        <circle
          cx="260"
          cy="260"
          r="242"
          stroke="url(#laptop-ring-1)"
          strokeWidth="1.2"
          strokeDasharray="16 14"
          opacity="0.65"
        />
      </motion.svg>

      {/* Secondary counter-rotating subtle cyan-amethyst arc */}
      <motion.svg
        viewBox="0 0 460 460"
        fill="none"
        aria-hidden="true"
        animate={noMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute w-[78%] h-[78%] z-0 opacity-70"
      >
        <circle
          cx="230"
          cy="230"
          r="212"
          stroke="url(#laptop-ring-1)"
          strokeWidth="1.25"
          strokeDasharray="90 36 24 44"
          strokeLinecap="round"
        />
      </motion.svg>

      {/* Tiny twinkling background sparkles */}
      {SPARK_DOTS.map((p, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full z-10"
          style={{
            left: p.x,
            top: p.y,
            width: p.s,
            height: p.s,
            backgroundColor: p.c,
            boxShadow: `0 0 ${p.s * 3.5}px ${p.c}`,
          }}
          animate={
            noMotion
              ? undefined
              : { opacity: [0.25, 1, 0.25], scale: [0.8, 1.35, 0.8] }
          }
          transition={{ duration: 3.2 + (i % 3) * 0.6, delay: p.d, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Large Stylish Modern Angled 3D Laptop */}
      <motion.div
        animate={noMotion ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-20 w-[86%] sm:w-[84%] flex flex-col items-center"
        style={{ perspective: '1100px' }}
      >
        <div
          ref={tiltRef}
          className="relative w-full"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'rotateY(-14deg) rotateX(7deg)',
          }}
        >
          {/* Laptop Lid / Screen Assembly */}
          <div
            className="relative w-full rounded-t-[16px] sm:rounded-t-[18px] p-[7px] sm:p-[9px] bg-gradient-to-b from-[#2A2438] via-[#12101A] to-[#0A0910]"
            style={{
              border: '1.2px solid rgba(182, 104, 255, 0.42)',
              boxShadow:
                '0 18px 50px rgba(0, 0, 0, 0.78), 0 0 36px rgba(139, 61, 255, 0.28), 0 0 28px rgba(0, 229, 255, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
            }}
          >
            {/* Camera Notch Dot */}
            <div className="mx-auto mb-1 w-1.5 h-1.5 rounded-full bg-[#00E5FF]/55 shadow-[0_0_6px_#00E5FF]" />

            {/* Inner Illuminated Screen Workspace */}
            <div className="relative w-full aspect-[16/10] rounded-[8px] overflow-hidden bg-[#06060D] border border-white/10 flex flex-col">
              {/* Top IDE / Design Studio Tab Bar */}
              <div className="shrink-0 flex items-center justify-between px-2.5 sm:px-3 py-1.5 bg-[#0D0A1A] border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#B668FF]/85" />
                  <span className="w-2 h-2 rounded-full bg-[#6D4CFF]/85" />
                  <span className="w-2 h-2 rounded-full bg-[#00E5FF]/85" />
                  <span className="ml-2 text-[0.52rem] sm:text-[0.6rem] font-display tracking-wide text-white/70">
                    shankari-studio.tsx
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[0.48rem] sm:text-[0.56rem] text-[#00E5FF]/90 font-semibold">
                  <Sparkles className="w-2.5 h-2.5" />
                  <span>AI UI Mode</span>
                </div>
              </div>

              {/* Split Workspace: Animated Code Editor (Left) + UI/UX Design Canvas (Right) */}
              <div className="flex-1 min-h-0 grid grid-cols-12">
                {/* Left Pane: Animated Coding Interface */}
                <div className="col-span-7 p-2 sm:p-2.5 border-r border-white/10 bg-gradient-to-br from-[#0B0718] to-[#05050B] font-mono text-[0.46rem] sm:text-[0.56rem] xl:text-[0.62rem] leading-[1.68] overflow-hidden">
                  {CODE_LINES.map((line, i) => (
                    <motion.div
                      key={line.num}
                      initial={noMotion ? false : { opacity: 0.35, x: -6 }}
                      animate={
                        noMotion
                          ? { opacity: 1, x: 0 }
                          : { opacity: [0.62, 1, 0.78, 1], x: 0 }
                      }
                      transition={{
                        duration: 3.4,
                        delay: i * 0.25,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <span className="text-white/25 select-none">{line.num}</span>
                      <span>
                        {line.parts.map((part, j) => (
                          <span key={j} style={{ color: part.c }}>
                            {part.t}
                          </span>
                        ))}
                      </span>
                    </motion.div>
                  ))}

                  {/* Blinking AI typing line */}
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-white/25">08</span>
                    <div className="h-[5px] w-16 rounded-full bg-gradient-to-r from-[#8B3DFF]/70 to-[#00E5FF]/80 opacity-80" />
                    <motion.span
                      animate={noMotion ? undefined : { opacity: [1, 0, 1] }}
                      transition={{ duration: 0.95, repeat: Infinity }}
                      className="inline-block w-[3px] h-2.5 bg-[#00E5FF] shadow-[0_0_6px_#00E5FF]"
                    />
                  </div>
                </div>

                {/* Right Pane: Animated UI/UX Design Artboard */}
                <div className="col-span-5 p-2 sm:p-2.5 bg-gradient-to-br from-[#0F0822] via-[#070712] to-[#041822] flex flex-col justify-between relative overflow-hidden">
                  {/* Subtle design grid inside artboard */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        'radial-gradient(rgba(0,229,255,0.5) 0.7px, transparent 0.7px)',
                      backgroundSize: '10px 10px',
                    }}
                  />

                  {/* Mini Wireframe Card */}
                  <div className="relative rounded-md p-1.5 border border-[#00E5FF]/45 bg-white/[0.04] shadow-[0_0_16px_rgba(0,229,255,0.16)]">
                    <div className="h-1.5 w-10 rounded-full bg-gradient-to-r from-[#B668FF] to-[#00E5FF] mb-1" />
                    <div className="h-1 w-full rounded-full bg-white/25 mb-1" />
                    <div className="h-1 w-3/4 rounded-full bg-white/15 mb-1.5" />
                    <div className="flex items-center gap-1">
                      <span className="h-2.5 w-8 rounded-full bg-[#8B3DFF]/80" />
                      <span className="h-2.5 w-8 rounded-full border border-[#00E5FF]/70" />
                    </div>
                  </div>

                  {/* Animated Vector Curve & Bezier Handles */}
                  <svg viewBox="0 0 110 40" className="relative w-full h-auto my-0.5" fill="none">
                    <motion.path
                      d="M6 32 C34 4, 72 4, 104 28"
                      stroke="url(#laptop-ring-1)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      animate={noMotion ? undefined : { pathLength: [0.35, 1, 0.35] }}
                      transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <circle cx="6" cy="32" r="2.5" fill="#B668FF" />
                    <circle cx="104" cy="28" r="2.5" fill="#00E5FF" />
                    <circle cx="54" cy="10" r="2" fill="#FFFFFF" />
                  </svg>

                  {/* Theme Color Swatches strictly matching palette */}
                  <div className="relative flex items-center justify-between pt-1 border-t border-white/10">
                    <div className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded-sm bg-[#050505] border border-white/25" />
                      <span className="w-3 h-3 rounded-sm bg-[#3B0A6B] border border-[#B668FF]/50" />
                      <span className="w-3 h-3 rounded-sm bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
                    </div>
                    <span className="text-[0.46rem] font-display tracking-wider text-white/55">
                      UI • UX
                    </span>
                  </div>
                </div>
              </div>

              {/* Subtle Bottom Status Bar */}
              <div className="flex items-center justify-between px-2.5 py-1 bg-[#080612] border-t border-white/10 text-[0.44rem] sm:text-[0.52rem] text-white/50">
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_6px_#00E5FF] animate-pulse" />
                  Live Preview
                </span>
                <span className="text-[#C78CFF]/90">React • Tailwind • AI</span>
              </div>

              {/* Diagonal glass reflection sweep across screen */}
              {!noMotion && (
                <motion.div
                  aria-hidden="true"
                  animate={{ x: ['-120%', '220%'] }}
                  transition={{ duration: 6.5, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-y-0 w-24 opacity-20"
                  style={{
                    background:
                      'linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.7), transparent)',
                    transform: 'skewX(-18deg)',
                  }}
                />
              )}
            </div>
          </div>

          {/* Sleek Hinged Base / Backlit Keyboard Deck */}
          <div
            className="relative -mt-[1px] mx-auto w-[112%] -ml-[6%] h-[22px] sm:h-[26px] rounded-b-[14px] rounded-t-[3px] overflow-hidden"
            style={{
              background:
                'linear-gradient(180deg, #2D2640 0%, #151221 38%, #090810 100%)',
              transform: 'rotateX(62deg)',
              transformOrigin: 'top center',
              borderTop: '1px solid rgba(255, 255, 255, 0.25)',
              borderBottom: '1px solid rgba(0, 229, 255, 0.35)',
              boxShadow:
                '0 18px 40px rgba(0, 0, 0, 0.85), 0 0 32px rgba(139, 61, 255, 0.32)',
            }}
          >
            {/* Subtle backlit keyboard stripe */}
            <div
              className="mx-auto mt-1 w-[78%] h-[4px] rounded-full opacity-55"
              style={{
                background:
                  'repeating-linear-gradient(90deg, rgba(182,104,255,0.5) 0 8px, transparent 8px 11px)',
              }}
            />
            {/* Center trackpad notch highlight */}
            <div className="mx-auto mt-1.5 w-[20%] h-[3px] rounded-full bg-[#00E5FF]/55 shadow-[0_0_8px_#00E5FF]" />
          </div>

          {/* Glowing Horizon Base Shadow Under Laptop */}
          <div
            aria-hidden="true"
            className="pointer-events-none mx-auto -mt-2 w-[92%] h-6 rounded-full blur-[16px] opacity-75"
            style={{
              background:
                'linear-gradient(90deg, rgba(139, 61, 255, 0.55) 0%, rgba(0, 229, 255, 0.5) 100%)',
            }}
          />
        </div>
      </motion.div>

      {/* Floating AI, Coding, Figma & Creative Design Icons orbiting gently around the laptop */}
      {ORBIT_ICONS.map((item, i) => (
        <motion.div
          key={item.id}
          initial={noMotion ? false : { opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.45 + i * 0.08, ease: EASE }}
          className={`absolute ${item.pos} z-30`}
        >
          <motion.div
            animate={
              noMotion
                ? undefined
                : {
                    y: [0, item.floatY, 0],
                    rotate: [item.tilt, item.tilt * -0.4, item.tilt],
                  }
            }
            transition={{
              duration: 4.8 + (i % 3) * 0.85,
              delay: item.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            whileHover={{ scale: 1.15, rotate: 0 }}
            title={item.label}
            aria-label={item.label}
            className={`floating-icon-tile w-10 h-10 sm:w-12 sm:h-12 xl:w-[54px] xl:h-[54px] rounded-xl sm:rounded-2xl border-[1.4px] ${item.border} ${item.glow} flex items-center justify-center cursor-default`}
          >
            {item.render(`w-5 h-5 sm:w-6 sm:h-6 ${item.color}`)}
          </motion.div>
        </motion.div>
      ))}
      </div>
    </div>
  );
}
