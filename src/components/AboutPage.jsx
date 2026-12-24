import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  GraduationCap,
  Code2,
  MonitorCheck,
  Palette,
  Zap,
  BookOpen,
  Layers,
} from 'lucide-react';

const LOVE_CARDS = [
  {
    id: 'web-dev',
    title: 'Web Development',
    description: 'Building modern and responsive websites.',
    icon: Code2,
    border: 'rgba(182, 104, 255, 0.72)',
    glow: '0 0 28px rgba(139, 61, 255, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
    hoverGlow: '0 14px 40px rgba(0, 0, 0, 0.6), 0 0 36px rgba(139, 61, 255, 0.48)',
    iconColor: '#C78CFF',
    tint: 'linear-gradient(135deg, rgba(46, 10, 84, 0.56) 0%, rgba(12, 8, 22, 0.84) 100%)',
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    description: 'Creating intuitive and user-friendly interfaces.',
    icon: MonitorCheck,
    border: 'rgba(0, 229, 255, 0.75)',
    glow: '0 0 30px rgba(0, 229, 255, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
    hoverGlow: '0 14px 40px rgba(0, 0, 0, 0.6), 0 0 38px rgba(0, 229, 255, 0.44)',
    iconColor: '#00E5FF',
    tint: 'linear-gradient(135deg, rgba(0, 62, 82, 0.48) 0%, rgba(8, 11, 22, 0.86) 100%)',
  },
  {
    id: 'creative',
    title: 'Creative Designing',
    description: 'Exploring creative concepts and digital aesthetics.',
    icon: Palette,
    border: 'rgba(182, 104, 255, 0.72)',
    glow: '0 0 28px rgba(139, 61, 255, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
    hoverGlow: '0 14px 40px rgba(0, 0, 0, 0.6), 0 0 36px rgba(139, 61, 255, 0.48)',
    iconColor: '#C78CFF',
    tint: 'linear-gradient(135deg, rgba(46, 10, 84, 0.54) 0%, rgba(12, 8, 22, 0.84) 100%)',
  },
];

const APPROACH_ITEMS = [
  {
    id: 'creativity',
    title: 'Creativity',
    description: 'Thinking beyond ordinary designs.',
    icon: Zap,
    accent: '#00E5FF',
    ringBg: 'rgba(0, 229, 255, 0.12)',
    ringBorder: 'rgba(0, 229, 255, 0.36)',
  },
  {
    id: 'learning',
    title: 'Learning',
    description: 'Exploring new technologies and tools.',
    icon: BookOpen,
    accent: '#C78CFF',
    ringBg: 'rgba(156, 77, 255, 0.15)',
    ringBorder: 'rgba(182, 104, 255, 0.38)',
  },
  {
    id: 'innovation',
    title: 'Innovation',
    description: 'Turning ideas into meaningful experiences.',
    icon: Layers,
    accent: '#00E5FF',
    ringBg: 'rgba(0, 229, 255, 0.12)',
    ringBorder: 'rgba(0, 229, 255, 0.36)',
  },
];

export default function AboutPage() {
  const prefersReducedMotion = useReducedMotion();
  const noMotion = !!prefersReducedMotion;

  return (
    <section
      id="about"
      aria-label="About Me"
      className="relative lg:min-h-screen w-full overflow-hidden bg-[#050505] text-white flex flex-col"
    >
      {/* Stationary Full-Section Seated Portrait Background (scoped inside #about, zero mouse/particle effects) */}
      <div
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#050505]"
        aria-hidden="true"
      >
        {/* Ambient cover layer inheriting the studio room tone */}
        <div
          className="absolute inset-0 bg-no-repeat md:opacity-[0.16] opacity-[0.14]"
          style={{
            backgroundImage: "url('/images/about-seated.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center right',
            filter: 'blur(18px) saturate(1.1)',
          }}
        />

        {/* Complete uncropped seated portrait on desktop/tablet — unchanged opacity, completely stationary */}
        <div
          className="hidden md:block absolute inset-x-0 bottom-0 top-[6%] bg-no-repeat"
          style={{
            backgroundImage: "url('/images/about-seated.jpg')",
            backgroundSize: 'contain',
            backgroundPosition: 'center right',
            opacity: 0.34,
            filter: 'brightness(0.95) contrast(1.05) saturate(0.92)',
            maskImage:
              'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.94) 48%, rgba(0,0,0,0.35) 78%, transparent 98%)',
            WebkitMaskImage:
              'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.94) 48%, rgba(0,0,0,0.35) 78%, transparent 98%)',
          }}
        />

        {/* Mobile portrait cover framing — enhanced visibility, completely stationary */}
        <div
          className="md:hidden absolute inset-0 bg-no-repeat"
          style={{
            backgroundImage: "url('/images/about-seated.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: '54% 18%',
            opacity: 0.56,
            filter: 'brightness(0.95) contrast(1.06) saturate(0.96)',
          }}
        />

        {/* Jet Black (#050505) overlay — desktop/tablet unchanged */}
        <div
          className="hidden md:block absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(5, 5, 5, 0.92) 0%, rgba(5, 5, 5, 0.78) 44%, rgba(5, 5, 5, 0.42) 72%, rgba(5, 5, 5, 0.30) 100%)',
          }}
        />
        {/* Lighter balanced mobile overlay so portrait stays clearly visible while keeping text/cards readable */}
        <div
          className="md:hidden absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(5, 5, 5, 0.58) 0%, rgba(5, 5, 5, 0.36) 28%, rgba(5, 5, 5, 0.52) 64%, rgba(5, 5, 5, 0.86) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(5, 5, 5, 0.96) 0%, rgba(5, 5, 5, 0.25) 14%, rgba(5, 5, 5, 0.08) 78%, rgba(5, 5, 5, 0.85) 100%)',
          }}
        />

        {/* Subtle Royal Amethyst (#3B0A6B) ambient lighting */}
        <div
          className="absolute -top-28 -left-24 w-[640px] h-[640px] rounded-full opacity-55 blur-[130px]"
          style={{
            background:
              'radial-gradient(circle, rgba(59, 10, 107, 0.85) 0%, rgba(91, 26, 158, 0.35) 50%, transparent 78%)',
          }}
        />
        <div
          className="absolute top-[10%] right-[-4%] w-[640px] h-[640px] rounded-full opacity-40 blur-[140px]"
          style={{
            background:
              'radial-gradient(circle, rgba(59, 10, 107, 0.78) 0%, rgba(139, 61, 255, 0.25) 56%, transparent 80%)',
          }}
        />

        {/* Very subtle Electric Cyan (#00E5FF) ambient highlights */}
        <div
          className="absolute bottom-[8%] right-[8%] w-[480px] h-[340px] rounded-full opacity-22 blur-[125px]"
          style={{
            background:
              'radial-gradient(ellipse, rgba(0, 229, 255, 0.38) 0%, rgba(59, 10, 107, 0.18) 55%, transparent 80%)',
          }}
        />
        <div
          className="absolute -bottom-24 left-[30%] w-[780px] h-[320px] rounded-full opacity-30 blur-[120px]"
          style={{
            background:
              'radial-gradient(ellipse, rgba(59, 10, 107, 0.75) 0%, rgba(0, 229, 255, 0.18) 60%, transparent 82%)',
          }}
        />

        {/* Subtle grid texture */}
        <div className="absolute inset-0 futuristic-grid opacity-22" />
      </div>

      {/* Main Content Layer */}
      <div className="relative z-20 flex-1 w-full flex flex-col justify-between pt-16 sm:pt-20 lg:pt-[92px] xl:pt-[108px] pb-12 sm:pb-14 lg:pb-16 xl:pb-20 px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="w-full max-w-[1340px] mx-auto lg:my-auto flex flex-col">
          {/* Band 1: Top Heading + Intro + Education (repeatable directional scroll reveal) */}
          <div data-reveal-section>
            <div className="max-w-[760px]">
              {/* Eyebrow */}
              <div
                data-reveal="heading"
                data-reveal-order="0"
                className="inline-flex items-center gap-2.5 mb-2.5 sm:mb-3"
              >
                <span
                  className="w-[4px] h-4 rounded-full shrink-0"
                  style={{
                    background: 'linear-gradient(180deg, #00E5FF 0%, #9C4DFF 100%)',
                    boxShadow: '0 0 12px rgba(0, 229, 255, 0.75)',
                  }}
                />
                <span className="font-display text-[0.72rem] sm:text-[0.8rem] font-semibold tracking-[0.26em] uppercase text-white/90">
                  About Me
                </span>
              </div>

              {/* Large Glossy Gradient Heading */}
              <h2 className="font-display font-extrabold leading-[1.05] tracking-tight">
                <span
                  data-reveal="heading"
                  data-reveal-order="1"
                  className="block italic text-white text-[2.15rem] sm:text-[3rem] lg:text-[2.95rem] xl:text-[3.85rem] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]"
                >
                  Beyond the Code,
                </span>
                <span
                  data-reveal="heading"
                  data-reveal-order="2"
                  className="relative inline-block max-w-full mt-0.5"
                >
                  <span
                    className="block italic text-[2.25rem] sm:text-[3.15rem] lg:text-[3.1rem] xl:text-[4.05rem] pr-3 sm:pr-4"
                    style={{
                      backgroundImage:
                        'linear-gradient(100deg, #B668FF 0%, #8D46FF 32%, #4BA3FF 64%, #00E5FF 100%)',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      color: 'transparent',
                      WebkitTextStroke: '0.45px rgba(255,255,255,0.16)',
                      filter:
                        'drop-shadow(0 0 24px rgba(139, 61, 255, 0.36)) drop-shadow(0 0 18px rgba(0, 229, 255, 0.22))',
                    }}
                  >
                    There&apos;s Creativity.
                  </span>
                  {/* Soft cyan underline swash */}
                  <svg
                    viewBox="0 0 380 18"
                    fill="none"
                    className="w-[54%] max-w-[260px] h-auto -mt-1 ml-[42%]"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="about-swash" x1="0" y1="9" x2="380" y2="9" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#8B3DFF" stopOpacity="0.2" />
                        <stop offset="45%" stopColor="#6D4CFF" />
                        <stop offset="100%" stopColor="#00E5FF" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M8 12C110 3.5 250 3 372 9"
                      stroke="url(#about-swash)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      style={{ filter: 'drop-shadow(0 0 10px rgba(0, 229, 255, 0.72))' }}
                    />
                  </svg>
                </span>
              </h2>

              {/* Short Introduction */}
              <p
                data-reveal="text"
                data-reveal-order="3"
                className="mt-3 sm:mt-4 text-[0.9rem] sm:text-[0.98rem] xl:text-[1.06rem] leading-[1.64] xl:leading-[1.7] text-white/85 max-w-[660px]"
              >
                I&apos;m Shankari, a B.Tech{' '}
                <span className="text-[#66EFFF] font-semibold">
                  AI &amp; Data Science
                </span>{' '}
                student with a passion for technology and creative design. I enjoy
                developing websites with{' '}
                <span className="text-[#C78CFF] font-semibold">AI-powered</span>{' '}
                tools, exploring{' '}
                <span className="text-[#00E5FF] font-semibold">UI/UX design</span>,
                and turning ideas into engaging digital experiences.
              </p>
            </div>

            {/* Education Glass Card */}
            <div data-reveal="card" data-reveal-order="4" className="mt-5 sm:mt-6 max-w-[760px]">
              <motion.div
                whileHover={{ y: -2 }}
                className="p-[1.5px] rounded-2xl transition-shadow duration-300"
                style={{
                  background:
                    'linear-gradient(95deg, rgba(182, 104, 255, 0.92) 0%, rgba(139, 61, 255, 0.42) 45%, rgba(0, 229, 255, 0.92) 100%)',
                  boxShadow:
                    '0 14px 42px rgba(0, 0, 0, 0.65), 0 0 28px rgba(139, 61, 255, 0.24), 0 0 24px rgba(0, 229, 255, 0.16)',
                }}
              >
                <div
                  className="rounded-[14.5px] px-5 sm:px-7 py-3.5 sm:py-4 xl:py-4.5 backdrop-blur-xl"
                  style={{
                    background:
                      'linear-gradient(100deg, rgba(22, 8, 42, 0.92) 0%, rgba(8, 7, 18, 0.94) 55%, rgba(5, 28, 38, 0.91) 100%)',
                    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.14)',
                  }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                    <div className="flex items-center gap-3.5 shrink-0">
                      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center bg-[#00E5FF]/12 border border-[#00E5FF]/35 shadow-[0_0_18px_rgba(0,229,255,0.25)]">
                        <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-[#00E5FF]" strokeWidth={2} />
                      </div>
                      <span className="font-display text-[1.02rem] sm:text-[1.1rem] font-bold text-white tracking-wide">
                        Education
                      </span>
                    </div>

                    <span className="hidden sm:block w-px h-9 bg-white/18 shrink-0" />

                    <div className="min-w-0">
                      <h3 className="font-display text-[0.95rem] sm:text-[1.05rem] font-bold text-white leading-snug">
                        B.Tech – Artificial Intelligence &amp; Data Science
                      </h3>
                      <p className="mt-0.5 text-[0.8rem] sm:text-[0.86rem] text-white/75">
                        DMI College <span className="mx-1.5 text-[#00E5FF]">•</span> Bachelor of Technology
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Band 2: WHAT I LOVE DOING Section */}
          <div data-reveal-section className="mt-6 sm:mt-6 lg:mt-5 xl:mt-7">
            <div
              data-reveal="heading"
              data-reveal-order="0"
              className="inline-flex items-center gap-2.5 mb-3"
            >
              <span
                className="w-[4px] h-4 rounded-full shrink-0"
                style={{
                  background: 'linear-gradient(180deg, #00E5FF 0%, #9C4DFF 100%)',
                  boxShadow: '0 0 10px rgba(0, 229, 255, 0.7)',
                }}
              />
              <h3 className="font-display text-[0.72rem] sm:text-[0.8rem] font-semibold tracking-[0.26em] uppercase text-white/90">
                What I Love Doing
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 xl:gap-5 max-w-[1160px]">
              {LOVE_CARDS.map((card, i) => {
                const Icon = card.icon;
                const revealDir = i === 0 ? 'left' : i === 1 ? 'center' : 'right';
                return (
                  <div
                    key={card.id}
                    data-reveal="card"
                    data-reveal-dir={revealDir}
                    data-reveal-order={1 + i}
                  >
                    <motion.div
                      whileHover={{ y: -5, boxShadow: card.hoverGlow }}
                      className="group relative h-full rounded-2xl px-4 sm:px-5 xl:px-6 py-3.5 sm:py-4 xl:py-5 backdrop-blur-xl transition-shadow duration-300 flex items-center gap-3.5 sm:gap-4 xl:gap-5"
                      style={{
                        background: card.tint,
                        border: `1.35px solid ${card.border}`,
                        boxShadow: card.glow,
                      }}
                    >
                      <div className="shrink-0 w-11 h-11 xl:w-12 xl:h-12 flex items-center justify-center rounded-xl bg-black/25 border border-white/10 group-hover:scale-110 transition-transform duration-300">
                        <Icon
                          className="w-6 h-6 xl:w-7 xl:h-7"
                          style={{
                            color: card.iconColor,
                            filter: `drop-shadow(0 0 10px ${card.iconColor}80)`,
                          }}
                          strokeWidth={2}
                        />
                      </div>

                      <span className="w-px h-10 xl:h-12 bg-white/16 shrink-0" />

                      <div className="min-w-0">
                        <h4 className="font-display text-[0.96rem] sm:text-[1rem] xl:text-[1.06rem] font-bold text-white leading-tight group-hover:text-[#00E5FF] transition-colors duration-300">
                          {card.title}
                        </h4>
                        <p className="mt-1 text-[0.76rem] sm:text-[0.8rem] xl:text-[0.83rem] text-white/75 leading-snug">
                          {card.description}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Band 3: MY APPROACH Section */}
          <div data-reveal-section className="mt-6 sm:mt-6 lg:mt-5 xl:mt-7">
            <div
              data-reveal="heading"
              data-reveal-order="0"
              className="inline-flex items-center gap-2.5 mb-3"
            >
              <span
                className="w-[4px] h-4 rounded-full shrink-0"
                style={{
                  background: 'linear-gradient(180deg, #00E5FF 0%, #9C4DFF 100%)',
                  boxShadow: '0 0 10px rgba(0, 229, 255, 0.7)',
                }}
              />
              <h3 className="font-display text-[0.72rem] sm:text-[0.8rem] font-semibold tracking-[0.26em] uppercase text-white/90">
                My Approach
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 md:gap-0 max-w-[1160px] md:divide-x divide-white/16">
              {APPROACH_ITEMS.map((item, i) => {
                const Icon = item.icon;
                const revealDir = i === 0 ? 'left' : i === 1 ? 'center' : 'right';
                return (
                  <div
                    key={item.id}
                    data-reveal="card"
                    data-reveal-dir={revealDir}
                    data-reveal-order={1 + i}
                    className={`group flex items-center gap-3 sm:gap-3.5 ${
                      i === 0 ? 'md:pr-5' : i === 1 ? 'md:px-5' : 'md:pl-5'
                    }`}
                  >
                    <div
                      className="shrink-0 w-10 h-10 xl:w-12 xl:h-12 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: item.ringBg,
                        border: `1.25px solid ${item.ringBorder}`,
                        boxShadow: `0 0 22px ${item.accent}35`,
                      }}
                    >
                      <Icon
                        className="w-5 h-5 xl:w-[22px] xl:h-[22px]"
                        style={{ color: item.accent }}
                        strokeWidth={2.2}
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-display text-[0.94rem] sm:text-[1rem] xl:text-[1.04rem] font-bold text-white leading-tight group-hover:text-[#00E5FF] transition-colors duration-300">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-[0.76rem] sm:text-[0.8rem] xl:text-[0.83rem] text-white/75 leading-snug">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Animated Purple-Cyan Light Wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-[12] h-[72px] sm:h-[88px] lg:h-[80px] xl:h-[108px] overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 160"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="about-wave-grad" x1="0" y1="80" x2="1440" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C78CFF" />
              <stop offset="32%" stopColor="#8B3DFF" />
              <stop offset="68%" stopColor="#4672FF" />
              <stop offset="100%" stopColor="#00E5FF" />
            </linearGradient>
            <linearGradient id="about-wave-fill" x1="720" y1="45" x2="720" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8B3DFF" stopOpacity="0.22" />
              <stop offset="55%" stopColor="#00E5FF" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </linearGradient>
            <filter id="about-wave-glow" x="-10%" y="-60%" width="120%" height="220%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <motion.path
            d="M0 78 C210 150, 390 120, 650 96 C920 72, 1140 135, 1440 62 L1440 160 L0 160 Z"
            initial={{ d: 'M0 78 C210 150, 390 120, 650 96 C920 72, 1140 135, 1440 62 L1440 160 L0 160 Z' }}
            fill="url(#about-wave-fill)"
            animate={
              noMotion
                ? undefined
                : {
                    d: [
                      'M0 78 C210 150, 390 120, 650 96 C920 72, 1140 135, 1440 62 L1440 160 L0 160 Z',
                      'M0 92 C230 124, 420 148, 690 88 C950 38, 1160 122, 1440 78 L1440 160 L0 160 Z',
                      'M0 78 C210 150, 390 120, 650 96 C920 72, 1140 135, 1440 62 L1440 160 L0 160 Z',
                    ],
                  }
            }
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.path
            d="M-20 78 C210 150, 390 120, 650 96 C920 72, 1140 135, 1460 62"
            initial={{ d: 'M-20 78 C210 150, 390 120, 650 96 C920 72, 1140 135, 1460 62' }}
            stroke="url(#about-wave-grad)"
            strokeWidth="3.4"
            strokeLinecap="round"
            filter="url(#about-wave-glow)"
            animate={
              noMotion
                ? undefined
                : {
                    d: [
                      'M-20 78 C210 150, 390 120, 650 96 C920 72, 1140 135, 1460 62',
                      'M-20 92 C230 124, 420 148, 690 88 C950 38, 1160 122, 1460 78',
                      'M-20 78 C210 150, 390 120, 650 96 C920 72, 1140 135, 1460 62',
                    ],
                  }
            }
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.path
            d="M-20 88 C250 132, 460 105, 760 112 C1060 118, 1240 80, 1460 72"
            stroke="url(#about-wave-grad)"
            strokeWidth="1.6"
            opacity="0.7"
            className="orbit-dash"
            style={{ filter: 'drop-shadow(0 0 8px #00E5FF)' }}
          />
        </svg>
      </div>
    </section>
  );
}
