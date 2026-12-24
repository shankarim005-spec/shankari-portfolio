import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

export default function LeftPortraitCard() {
  const prefersReducedMotion = useReducedMotion();
  const noMotion = !!prefersReducedMotion;

  return (
    <div
      data-reveal-section
      className="relative flex items-center justify-center shrink-0 select-none w-[235px] sm:w-[270px] lg:w-[238px] xl:w-[288px]"
    >
      <div data-reveal="media" data-reveal-dir="left" data-reveal-order="0" className="relative w-full">
      {/* Subtle Royal Amethyst & Electric Cyan ambient halo behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full blur-[48px] opacity-80"
        style={{
          background:
            'radial-gradient(circle at 42% 48%, rgba(139, 61, 255, 0.62) 0%, rgba(59, 10, 107, 0.52) 45%, rgba(0, 229, 255, 0.16) 72%, transparent 82%)',
        }}
      />

      {/* Outer slowly rotating purple & cyan circular neon ring */}
      <motion.svg
        viewBox="0 0 340 340"
        fill="none"
        aria-hidden="true"
        animate={noMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -inset-4 sm:-inset-5 w-[calc(100%+2rem)] sm:w-[calc(100%+2.5rem)] h-[calc(100%+2rem)] sm:h-[calc(100%+2.5rem)]"
      >
        <defs>
          <linearGradient id="left-ring-grad" x1="0" y1="340" x2="340" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B668FF" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#3B0A6B" stopOpacity="0.2" />
            <stop offset="80%" stopColor="#00E5FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#B668FF" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <circle
          cx="170"
          cy="170"
          r="160"
          stroke="url(#left-ring-grad)"
          strokeWidth="1.6"
          strokeDasharray="110 38 40 30"
          strokeLinecap="round"
        />
        <circle cx="170" cy="10" r="4" fill="#00E5FF" style={{ filter: 'drop-shadow(0 0 8px #00E5FF)' }} />
        <circle cx="170" cy="330" r="3.5" fill="#B668FF" style={{ filter: 'drop-shadow(0 0 8px #B668FF)' }} />
      </motion.svg>

      {/* Secondary counter-rotating delicate inner arc */}
      <motion.svg
        viewBox="0 0 320 320"
        fill="none"
        aria-hidden="true"
        animate={noMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -inset-2 w-[calc(100%+1rem)] h-[calc(100%+1rem)] opacity-75"
      >
        <defs>
          <linearGradient id="left-ring-inner" x1="0" y1="0" x2="320" y2="320" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#3B0A6B" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#9C4DFF" stopOpacity="0.65" />
          </linearGradient>
        </defs>
        <circle
          cx="160"
          cy="160"
          r="152"
          stroke="url(#left-ring-inner)"
          strokeWidth="1.15"
          strokeDasharray="8 10"
        />
      </motion.svg>

      {/* Gentle vertical floating cinematic portrait frame (exact 1:1 ratio matching 739x744 photo) */}
      <motion.div
        animate={noMotion ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-full aspect-square rounded-full p-[3px]"
        style={{
          background:
            'linear-gradient(135deg, #B668FF 0%, #5B1A9E 38%, #00E5FF 82%, #9CF5FF 100%)',
          boxShadow:
            '-14px 8px 42px rgba(139, 61, 255, 0.42), 14px -4px 36px rgba(0, 229, 255, 0.24), 0 18px 48px rgba(0, 0, 0, 0.72)',
        }}
      >
        <div className="relative w-full h-full rounded-full overflow-hidden bg-[#0A0712]">
          {/* Newly uploaded original professional portrait — zero AI alteration, zero distortion */}
          <img
            src="/images/home-portrait.jpg"
            alt="Shankari — AI & Data Science Student and Creative Web Developer"
            draggable={false}
            className="w-full h-full object-cover object-top"
          />

          {/* Very delicate rim vignette strictly around outer bottom border (face stays 100% natural) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, transparent 56%, rgba(59, 10, 107, 0.28) 84%, rgba(5, 5, 10, 0.62) 100%)',
              boxShadow: 'inset 0 0 28px rgba(59, 10, 107, 0.42)',
            }}
          />
        </div>

        {/* Crisp tiny orbiting specular accents */}
        <span
          aria-hidden="true"
          className="absolute -top-1 right-[20%] w-2.5 h-2.5 rounded-full bg-[#00E5FF] shadow-[0_0_12px_#00E5FF]"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-[10%] -left-1 w-2 h-2 rounded-full bg-[#C78CFF] shadow-[0_0_12px_#B668FF]"
        />
      </motion.div>
      </div>
    </div>
  );
}
