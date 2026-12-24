import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  PenTool,
  LayoutGrid,
  Cpu,
  Palette,
  Sparkles,
} from 'lucide-react';

// Harmonized Creative Vector Icon (inspired by Figma geometry, strictly Amethyst & Electric Cyan)
function VectorNodeIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M8.5 3.5H12V9.5H8.5C6.84 9.5 5.5 8.16 5.5 6.5C5.5 4.84 6.84 3.5 8.5 3.5Z" fill="#B668FF" />
      <path d="M12 3.5H15.5C17.16 3.5 18.5 4.84 18.5 6.5C18.5 8.16 17.16 9.5 15.5 9.5H12V3.5Z" fill="#00E5FF" />
      <path d="M8.5 9.5H12V15.5H8.5C6.84 15.5 5.5 14.16 5.5 12.5C5.5 10.84 6.84 9.5 8.5 9.5Z" fill="#8B3DFF" />
      <circle cx="15.25" cy="12.5" r="3" fill="#00E5FF" fillOpacity="0.95" />
      <path d="M8.5 15.5H12V18.5C12 20.16 10.66 21.5 9 21.5C7.07 21.5 5.5 19.93 5.5 18C5.5 16.62 6.84 15.5 8.5 15.5Z" fill="#6D4CFF" />
    </svg>
  );
}

const FLOATING_BADGES = [
  {
    id: 'code',
    label: 'Code',
    pos: 'left-[2%] sm:left-[1%] top-[21%] sm:top-[20%]',
    border: 'border-[#B668FF]/85',
    glow: 'shadow-[0_0_26px_rgba(168,85,247,0.55)]',
    iconColor: 'text-[#E3C8FF]',
    depth: 34,
    floatDelay: 0,
    floatY: -9,
    tilt: -8,
    render: (cls) => <Code2 className={cls} strokeWidth={2.2} />,
  },
  {
    id: 'pen',
    label: 'UI Design',
    pos: 'left-[0%] sm:left-[-1%] top-[47%] sm:top-[46%]',
    border: 'border-[#00E5FF]/85',
    glow: 'shadow-[0_0_26px_rgba(0,229,255,0.52)]',
    iconColor: 'text-[#8EF6FF]',
    depth: 48,
    floatDelay: 0.9,
    floatY: 10,
    tilt: 6,
    render: (cls) => <PenTool className={cls} strokeWidth={2.1} />,
  },
  {
    id: 'layout',
    label: 'Wireframe',
    pos: 'left-[3%] sm:left-[3%] top-[73%] sm:top-[72%]',
    border: 'border-[#A855F7]/80',
    glow: 'shadow-[0_0_24px_rgba(156,77,255,0.48)]',
    iconColor: 'text-[#D8B4FE]',
    depth: 26,
    floatDelay: 1.6,
    floatY: -8,
    tilt: -5,
    render: (cls) => <LayoutGrid className={cls} strokeWidth={2.1} />,
  },
  {
    id: 'ai',
    label: 'AI',
    pos: 'right-[2%] sm:right-[2%] top-[14%] sm:top-[13%]',
    border: 'border-[#00E5FF]/85',
    glow: 'shadow-[0_0_26px_rgba(0,229,255,0.52)]',
    iconColor: 'text-[#00E5FF]',
    depth: 40,
    floatDelay: 0.5,
    floatY: 9,
    tilt: 8,
    render: (cls) => (
      <div className="relative flex items-center justify-center">
        <Cpu className={cls} strokeWidth={2} />
        <span className="absolute text-[0.58rem] font-display font-extrabold tracking-tight text-white bg-[#090714] px-[2px] leading-none rounded-[2px]">
          AI
        </span>
      </div>
    ),
  },
  {
    id: 'vector',
    label: 'Prototype',
    pos: 'right-[0%] sm:right-[-1%] top-[42%] sm:top-[41%]',
    border: 'border-[#B668FF]/85',
    glow: 'shadow-[0_0_26px_rgba(168,85,247,0.52)]',
    iconColor: 'text-white',
    depth: 52,
    floatDelay: 1.2,
    floatY: -10,
    tilt: -7,
    render: (cls) => <VectorNodeIcon className={cls} />,
  },
  {
    id: 'palette',
    label: 'Creativity',
    pos: 'right-[3%] sm:right-[3%] top-[69%] sm:top-[68%]',
    border: 'border-[#C78CFF]/80',
    glow: 'shadow-[0_0_24px_rgba(182,104,255,0.48)]',
    iconColor: 'text-[#D8B4FE]',
    depth: 28,
    floatDelay: 1.9,
    floatY: 8,
    tilt: 5,
    render: (cls) => <Palette className={cls} strokeWidth={2.1} />,
  },
];

// Decorative twinkling light particles around the portrait
const SPARK_PARTICLES = [
  { x: '12%', y: '12%', s: 4, c: '#B668FF', d: 0 },
  { x: '84%', y: '8%', s: 5, c: '#00E5FF', d: 0.6 },
  { x: '21%', y: '36%', s: 3, c: '#00E5FF', d: 1.2 },
  { x: '79%', y: '31%', s: 3.5, c: '#C78CFF', d: 1.8 },
  { x: '9%', y: '61%', s: 4, c: '#00E5FF', d: 0.4 },
  { x: '90%', y: '56%', s: 4.5, c: '#B668FF', d: 1.1 },
  { x: '16%', y: '84%', s: 3, c: '#B668FF', d: 2.1 },
  { x: '86%', y: '81%', s: 3.5, c: '#00E5FF', d: 0.9 },
];

export default function PortraitStage({ mouseRef }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [imgSrc, setImgSrc] = useState('/images/shankari-cutout.png');

  // Smooth RAF mouse parallax for cinematic 2.5D depth
  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = null;
    let curX = 0;
    let curY = 0;

    const tick = () => {
      const targetX = mouseRef?.current?.x || 0;
      const targetY = mouseRef?.current?.y || 0;
      curX += (targetX - curX) * 0.065;
      curY += (targetY - curY) * 0.065;
      setTilt({ x: curX, y: curY });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [mouseRef]);

  return (
    <div
      className="relative w-full max-w-[340px] sm:max-w-[450px] lg:max-w-[440px] xl:max-w-[540px] mx-auto flex items-end justify-center select-none overflow-visible"
      style={{ perspective: '1200px' }}
    >
      {/* 3D Aspect Stage */}
      <motion.div
        initial={{ opacity: 0.01, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full aspect-[4/4.05] sm:aspect-[4/3.9] lg:aspect-[4/3.7] xl:aspect-[4/3.85]"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateY(${tilt.x * 6}deg) rotateX(${-tilt.y * 4.5}deg)`,
        }}
      >
        {/* Ambient Aura Glow strictly matching Royal Amethyst (left) & Electric Cyan (right) */}
        <div
          className="absolute inset-[6%] rounded-full blur-[68px] opacity-80 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 26% 52%, rgba(139, 61, 255, 0.68) 0%, transparent 56%), radial-gradient(circle at 78% 42%, rgba(0, 229, 255, 0.48) 0%, transparent 54%)',
            transform: `translate3d(${tilt.x * -12}px, ${tilt.y * -8}px, -40px)`,
          }}
        />

        {/* Twinkling ambient micro particles */}
        {SPARK_PARTICLES.map((p, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full pointer-events-none z-10"
            style={{
              left: p.x,
              top: p.y,
              width: p.s,
              height: p.s,
              backgroundColor: p.c,
              boxShadow: `0 0 ${p.s * 3.5}px ${p.c}`,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [0.85, 1.35, 0.85],
            }}
            transition={{
              duration: 3.4 + (i % 3) * 0.7,
              delay: p.d,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Layer 1 (Back): Crisp SVG Tilted Futuristic Glowing Portal Frame (zero mask bugs!) */}
        <svg
          viewBox="0 0 560 520"
          fill="none"
          className="absolute inset-0 w-full h-full z-[5] pointer-events-none overflow-visible"
          style={{
            transform: `translate3d(${tilt.x * -9}px, ${tilt.y * -7}px, -18px)`,
          }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="portal-stroke-grad" x1="115" y1="420" x2="460" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B668FF" />
              <stop offset="38%" stopColor="#8B3DFF" />
              <stop offset="72%" stopColor="#00C8FF" />
              <stop offset="100%" stopColor="#00E5FF" />
            </linearGradient>
            <linearGradient id="portal-fill-grad" x1="115" y1="100" x2="450" y2="450" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B0A6B" stopOpacity="0.48" />
              <stop offset="48%" stopColor="#0E081D" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#004C66" stopOpacity="0.34" />
            </linearGradient>
            <filter id="portal-neon-bloom" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="11" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="portal-crisp-glow" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <pattern id="portal-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(0,229,255,0.14)" strokeWidth="0.7" />
            </pattern>
            <clipPath id="portal-clip">
              <rect x="130" y="76" width="318" height="392" rx="34" transform="rotate(-7 289 272)" />
            </clipPath>
          </defs>

          {/* Soft outer neon bloom */}
          <rect
            x="130"
            y="76"
            width="318"
            height="392"
            rx="34"
            transform="rotate(-7 289 272)"
            stroke="url(#portal-stroke-grad)"
            strokeWidth="4.5"
            opacity="0.55"
            filter="url(#portal-neon-bloom)"
          />

          {/* Glass fill + inner holographic grid */}
          <g clipPath="url(#portal-clip)">
            <rect
              x="130"
              y="76"
              width="318"
              height="392"
              rx="34"
              transform="rotate(-7 289 272)"
              fill="url(#portal-fill-grad)"
            />
            <rect
              x="80"
              y="40"
              width="420"
              height="480"
              fill="url(#portal-grid)"
              opacity="0.65"
            />
          </g>

          {/* Crisp glowing tilted frame outline */}
          <rect
            x="130"
            y="76"
            width="318"
            height="392"
            rx="34"
            transform="rotate(-7 289 272)"
            stroke="url(#portal-stroke-grad)"
            strokeWidth="3.2"
            filter="url(#portal-crisp-glow)"
          />
          {/* Subtle inner accent hairline */}
          <rect
            x="144"
            y="90"
            width="290"
            height="364"
            rx="24"
            transform="rotate(-7 289 272)"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
        </svg>

        {/* Layer 2 (Back Orbit Rings - BEHIND Portrait) */}
        <svg
          viewBox="0 0 560 520"
          fill="none"
          className="absolute inset-0 w-full h-full z-10 pointer-events-none"
          style={{
            transform: `translate3d(${tilt.x * -4}px, ${tilt.y * -4}px, -6px)`,
          }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="orbit-back-1" x1="40" y1="300" x2="520" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B668FF" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#3B0A6B" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <ellipse
            cx="285"
            cy="275"
            rx="214"
            ry="66"
            transform="rotate(-17 285 275)"
            stroke="url(#orbit-back-1)"
            strokeWidth="1.6"
            strokeDasharray="10 8"
            opacity="0.6"
          />
        </svg>

        {/* Layer 3 (Hero Subject): Original Shankari Portrait Cutout — ZERO facial modification */}
        <motion.div
          initial={{ opacity: 0.01, y: 26, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.78, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-[10%] sm:inset-x-[11%] top-[2%] bottom-[2%] z-20 flex items-end justify-center pointer-events-none"
          style={{
            transform: `translate3d(${tilt.x * 8}px, ${tilt.y * 5}px, 16px)`,
          }}
        >
          <motion.div
            animate={{ y: [0, -6, 0], scale: [1, 1.01, 1] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full h-full flex items-end justify-center"
          >
            {/* Soft directional rim light BEHIND silhouette (never touches face/skin pixels!) */}
            <div
              className="absolute inset-x-[6%] top-[12%] bottom-[10%] rounded-full blur-[34px] opacity-60 -z-10"
              style={{
                background:
                  'radial-gradient(circle at 22% 48%, rgba(168, 85, 247, 0.72), transparent 52%), radial-gradient(circle at 80% 42%, rgba(0, 229, 255, 0.56), transparent 50%)',
              }}
            />

            <img
              src={imgSrc}
              alt="Portrait of Shankari, AI & Data Science Student and Creative Web Developer"
              onError={() => {
                if (imgSrc !== '/images/shankari.jpg') {
                  setImgSrc('/images/shankari.jpg');
                }
              }}
              draggable={false}
              className="w-auto h-[97%] max-w-full object-contain object-bottom"
              style={{
                filter:
                  'drop-shadow(-10px 8px 26px rgba(139, 61, 255, 0.38)) drop-shadow(10px 4px 26px rgba(0, 229, 255, 0.28))',
                maskImage:
                  'linear-gradient(to bottom, #000 0%, #000 84%, rgba(0,0,0,0.4) 94%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, #000 0%, #000 84%, rgba(0,0,0,0.4) 94%, transparent 100%)',
              }}
            />
          </motion.div>
        </motion.div>

        {/* Layer 4 (Front Orbit Ring - Sweeps IN FRONT of lower blazer for 3D immersion) */}
        <svg
          viewBox="0 0 560 520"
          fill="none"
          className="absolute inset-0 w-full h-full z-30 pointer-events-none"
          style={{
            transform: `translate3d(${tilt.x * 14}px, ${tilt.y * 7}px, 32px)`,
          }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="front-orbit-grad" x1="50" y1="365" x2="515" y2="325" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B668FF" stopOpacity="0" />
              <stop offset="22%" stopColor="#D2A1FF" stopOpacity="1" />
              <stop offset="52%" stopColor="#8B3DFF" stopOpacity="0.82" />
              <stop offset="82%" stopColor="#00E5FF" stopOpacity="1" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
            </linearGradient>
            <filter id="orbit-front-glow" x="-20%" y="-40%" width="140%" height="180%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M42 338 C64 434, 478 444, 522 330"
            stroke="url(#front-orbit-grad)"
            strokeWidth="3.6"
            strokeLinecap="round"
            filter="url(#orbit-front-glow)"
          />
          <path
            d="M66 355 C115 416, 440 424, 496 342"
            stroke="url(#front-orbit-grad)"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.8"
          />
          <path
            d="M42 338 C64 434, 478 444, 522 330"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.85"
            className="orbit-dash"
            style={{ filter: 'drop-shadow(0 0 8px #00E5FF)' }}
          />
        </svg>

        {/* Layer 5: Floating AI, Coding, UI Design & Creativity Icons */}
        {FLOATING_BADGES.map((badge, index) => (
          <motion.div
            key={badge.id}
            initial={{ opacity: 0.01, scale: 0.72 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.5,
              delay: 0.2 + index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`absolute ${badge.pos} z-40 pointer-events-auto`}
            style={{
              transform: `translate3d(${tilt.x * (badge.depth * 0.38)}px, ${tilt.y * (badge.depth * 0.28)}px, ${badge.depth}px)`,
            }}
          >
            <motion.div
              animate={{
                y: [0, badge.floatY, 0],
                rotate: [badge.tilt, badge.tilt * -0.45, badge.tilt],
              }}
              transition={{
                duration: 4.8 + (index % 3) * 0.85,
                delay: badge.floatDelay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              whileHover={{ scale: 1.15, rotate: 0 }}
              title={badge.label}
              aria-label={badge.label}
              className={`floating-icon-tile w-10 h-10 sm:w-[54px] sm:h-[54px] xl:w-[60px] xl:h-[60px] rounded-xl sm:rounded-2xl border-[1.5px] ${badge.border} ${badge.glow} flex items-center justify-center cursor-default transition-shadow duration-300`}
            >
              {badge.render(`w-5 h-5 sm:w-[26px] sm:h-[26px] xl:w-7 xl:h-7 ${badge.iconColor}`)}
            </motion.div>
          </motion.div>
        ))}

        {/* Layer 6: Animated Speech Bubble (clear of hair & icons!) */}
        <motion.div
          initial={{ opacity: 0.01, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.52, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -top-6 sm:-top-5 lg:-top-4 left-[1%] sm:-left-[2%] lg:-left-[3%] z-50 max-w-[198px] sm:max-w-[235px]"
          style={{
            transform: `translate3d(${tilt.x * 16}px, ${tilt.y * 10}px, 56px)`,
          }}
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative px-3 sm:px-3.5 py-2 rounded-2xl rounded-br-sm glass-nav border border-[#00E5FF]/55 shadow-[0_10px_28px_rgba(0,0,0,0.65),0_0_22px_rgba(0,229,255,0.24)]"
          >
            <div className="flex items-start gap-2">
              <span className="mt-1 shrink-0 w-2 h-2 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF] animate-pulse" />
              <p className="text-[0.68rem] sm:text-[0.75rem] font-medium leading-snug text-white/95">
                Hey there! Welcome to my digital space.
              </p>
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 text-[#B668FF] mt-0.5" />
            </div>
            {/* Bubble tail pointing cleanly down-right toward portrait */}
            <span
              className="absolute -bottom-[6px] right-6 w-3 h-3 rotate-45 bg-[#0D0919]/92 border-r border-b border-[#00E5FF]/55"
              aria-hidden="true"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
