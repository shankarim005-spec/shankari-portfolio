import React from 'react';
import { motion } from 'framer-motion';
import { Play, Download } from 'lucide-react';

export default function HeroIntro({ onExplore, onDownloadResume }) {
  return (
    <div
      data-reveal-section
      className="relative z-20 w-full min-w-0 flex flex-col justify-center items-center sm:items-start text-center sm:text-left max-w-[540px] lg:max-w-[445px] xl:max-w-[510px]"
    >
      {/* 1. Welcome Eyebrow */}
      <div
        data-reveal="heading"
        data-reveal-order="0"
        className="inline-flex items-center gap-2.5 mb-3 sm:mb-3.5"
      >
        <span
          className="w-[3px] h-4 rounded-full shrink-0"
          style={{
            background: 'linear-gradient(180deg, #B16EFF 0%, #00E5FF 100%)',
            boxShadow: '0 0 12px rgba(0, 229, 255, 0.65)',
          }}
        />
        <span className="font-display text-[0.66rem] sm:text-[0.74rem] lg:text-[0.65rem] xl:text-[0.78rem] font-semibold tracking-[0.2em] lg:tracking-[0.18em] xl:tracking-[0.26em] uppercase text-white/88 whitespace-nowrap">
          WELCOME TO MY DIGITAL SPACE
        </span>
      </div>

      {/* Main Heading */}
      <h1 className="w-full font-display font-extrabold leading-[1.03] tracking-tight">
        {/* 2. "Hi, I'm" */}
        <span
          data-reveal="heading"
          data-reveal-order="1"
          className="block italic text-white text-[1.95rem] sm:text-[2.45rem] lg:text-[2.25rem] xl:text-[2.75rem] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]"
        >
          Hi, I&apos;m
        </span>

        {/* 3. "SHANKARI" — single unified wordmark (never splits, never drops letters) */}
        <span
          data-reveal="heading"
          data-reveal-order="2"
          className="relative inline-flex flex-col items-end max-w-full mt-0.5 mx-auto sm:mx-0"
        >
          {/* Soft ambient glass halo behind complete wordmark */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-5 -inset-y-2.5 rounded-full blur-[34px] opacity-60 -z-10"
            style={{
              background:
                'radial-gradient(ellipse 62% 72% at 28% 55%, rgba(139, 61, 255, 0.56) 0%, transparent 72%), radial-gradient(ellipse 52% 66% at 78% 48%, rgba(0, 229, 255, 0.44) 0%, transparent 72%)',
            }}
          />

          <span
            className="block italic uppercase whitespace-nowrap text-[2.55rem] sm:text-[3.55rem] lg:text-[3.1rem] xl:text-[3.8rem] tracking-[0.02em] leading-[1.04] pl-1 pr-3 sm:pr-4"
            style={{
              backgroundImage:
                'linear-gradient(100deg, #B668FF 0%, #8B3DFF 28%, #5496FF 62%, #00E5FF 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              WebkitTextStroke: '0.5px rgba(255, 255, 255, 0.2)',
              filter:
                'drop-shadow(0 0 24px rgba(139, 61, 255, 0.36)) drop-shadow(0 0 18px rgba(0, 229, 255, 0.24)) drop-shadow(0 6px 14px rgba(0, 0, 0, 0.48))',
            }}
          >
            SHANKARI
          </span>

          {/* Dynamic Cyan Underline Swash */}
          <svg
            viewBox="0 0 360 18"
            fill="none"
            className="w-[80%] max-w-[320px] h-auto -mt-1 mr-2"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="swash-grad"
                x1="0"
                y1="9"
                x2="360"
                y2="9"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#3B0A6B" stopOpacity="0.4" />
                <stop offset="32%" stopColor="#8B3DFF" />
                <stop offset="100%" stopColor="#00E5FF" />
              </linearGradient>
            </defs>
            <path
              d="M6 12C96 3.5 225 2.5 354 7.5"
              stroke="url(#swash-grad)"
              strokeWidth="4.2"
              strokeLinecap="round"
              style={{
                filter: 'drop-shadow(0 0 10px rgba(0, 229, 255, 0.72))',
              }}
            />
          </svg>
        </span>
      </h1>

      {/* 4. Role */}
      <p
        data-reveal="text"
        data-reveal-order="3"
        className="mt-3 sm:mt-3.5 text-[0.82rem] sm:text-[0.94rem] xl:text-[1rem] font-medium tracking-[0.015em] text-white/92 leading-relaxed max-w-full"
      >
        <span>AI &amp; Data Science Student</span>
        <span className="mx-1.5 sm:mx-2 text-[#00E5FF]/90">|</span>
        <span>AI-Assisted Web Developer</span>
        <span className="mx-1.5 sm:mx-2 text-[#00E5FF]/90">|</span>
        <span>UI/UX Enthusiast</span>
      </p>

      {/* 5. Tagline */}
      <blockquote
        data-reveal="text"
        data-reveal-order="4"
        className="mt-4 sm:mt-5 pl-3.5 sm:pl-4 relative max-w-full"
      >
        <span
          className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full"
          style={{
            background: 'linear-gradient(180deg, #B16EFF 0%, #00E5FF 100%)',
            boxShadow: '0 0 12px rgba(139, 61, 255, 0.72)',
          }}
        />
        <p className="italic font-semibold text-[1.04rem] sm:text-[1.18rem] xl:text-[1.3rem] leading-snug text-white">
          &ldquo;Where{' '}
          <span className="text-[#00E5FF] font-bold drop-shadow-[0_0_14px_rgba(0,229,255,0.4)]">
            Creativity
          </span>{' '}
          Meets{' '}
          <span className="text-[#C78CFF] font-bold drop-shadow-[0_0_14px_rgba(139,61,255,0.48)]">
            Technology
          </span>
          .&rdquo;
        </p>
      </blockquote>

      {/* 6. Concise Introduction */}
      <p
        data-reveal="text"
        data-reveal-order="5"
        className="mt-4 sm:mt-4.5 text-[0.9rem] sm:text-[0.96rem] xl:text-[1.02rem] leading-[1.68] text-white/80 max-w-[520px]"
      >
        I love building modern websites using{' '}
        <span className="text-[#D2A1FF] font-semibold">AI tools</span> and
        creating beautiful, user-friendly digital experiences through{' '}
        <span className="text-[#00E5FF] font-semibold">UI/UX</span> and creative
        design.
      </p>

      {/* 7. CTA Buttons — outer div handled by GSAP ScrollTrigger; hover handled by Framer Motion */}
      <div
        data-reveal="button"
        data-reveal-order="6"
        className="mt-5 lg:mt-4 xl:mt-6 flex flex-wrap lg:flex-nowrap items-center justify-center sm:justify-start gap-3 lg:gap-2.5 xl:gap-3.5 w-full sm:w-auto"
      >
        <motion.button
          type="button"
          onClick={onExplore}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="relative inline-flex items-center justify-center gap-2 px-5 lg:px-4.5 xl:px-6.5 py-2.5 lg:py-2.5 xl:py-3 rounded-full text-[0.86rem] lg:text-[0.82rem] xl:text-[0.94rem] font-semibold text-white whitespace-nowrap overflow-hidden btn-shimmer shadow-[0_0_28px_rgba(139,61,255,0.5)] hover:shadow-[0_0_38px_rgba(139,61,255,0.75),0_0_18px_rgba(0,229,255,0.35)] transition-shadow duration-300"
          style={{
            background:
              'linear-gradient(110deg, #3B0A6B 0%, #8B3DFF 55%, #00A8CC 100%)',
          }}
        >
          <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white text-white shrink-0" />
          <span>Explore My Work</span>
        </motion.button>

        <motion.a
          href="/Shankari_M_Resume.docx"
          download="Shankari_M_Resume.docx"
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="relative inline-flex items-center justify-center gap-2 px-5 lg:px-4.5 xl:px-6.5 py-2.5 lg:py-2.5 xl:py-3 rounded-full text-[0.86rem] lg:text-[0.82rem] xl:text-[0.94rem] font-semibold text-white whitespace-nowrap bg-[#050505]/75 border border-[#00E5FF]/65 hover:border-[#00E5FF] shadow-[0_0_22px_rgba(0,229,255,0.18)] hover:shadow-[0_0_30px_rgba(0,229,255,0.42)] transition-[border-color,box-shadow] duration-300 overflow-hidden btn-shimmer"
        >
          <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00E5FF] shrink-0" strokeWidth={2.2} />
          <span>Download Resume</span>
        </motion.a>
      </div>
    </div>
  );
}
