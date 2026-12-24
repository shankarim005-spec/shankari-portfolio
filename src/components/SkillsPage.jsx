import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, MonitorCheck, Server, Database, Palette } from 'lucide-react';
import {
  PythonIcon,
  HtmlIcon,
  CssIcon,
  ReactIcon,
  DjangoIcon,
  NodeIcon,
  SqlIcon,
  MongoIcon,
  SupabaseIcon,
  GithubIcon,
  FigmaIcon,
  UiUxBadgeIcon,
  ExcelIcon,
  PandasIcon,
  MatplotlibIcon,
  AntigravityIcon,
  LovableIcon,
  VsCodeIcon,
} from './SkillIcons';

// Strictly matches the user's exact skill inventory (NO JavaScript added, NO extra invented skills)
const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    icon: Code2,
    theme: 'purple',
    revealDir: 'left',
    skills: [{ name: 'Python', icon: PythonIcon }],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: MonitorCheck,
    theme: 'cyan',
    revealDir: 'left',
    skills: [
      { name: 'HTML', icon: HtmlIcon },
      { name: 'CSS', icon: CssIcon },
      { name: 'React.js', icon: ReactIcon },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: Server,
    theme: 'purple',
    revealDir: 'center',
    skills: [
      { name: 'Django', icon: DjangoIcon },
      { name: 'Node.js', icon: NodeIcon },
    ],
  },
  {
    id: 'database',
    title: 'Database & Version Control',
    icon: Database,
    theme: 'cyan',
    revealDir: 'right',
    skills: [
      { name: 'SQL', icon: SqlIcon },
      { name: 'MongoDB', icon: MongoIcon },
      { name: 'Supabase', icon: SupabaseIcon },
      { name: 'Git & GitHub', icon: GithubIcon, iconClass: 'w-5 h-5 text-white' },
    ],
  },
  {
    id: 'design-analytics',
    title: 'Design & Data Analytics',
    icon: Palette,
    theme: 'purple',
    revealDir: 'right',
    skills: [
      { name: 'Figma', icon: FigmaIcon },
      { name: 'UI/UX Design', icon: UiUxBadgeIcon },
      { name: 'Excel', icon: ExcelIcon },
      { name: 'Pandas', icon: PandasIcon },
      { name: 'Matplotlib', icon: MatplotlibIcon },
    ],
  },
];

const TOOLKIT = [
  { id: 'antigravity', name: 'Antigravity', icon: AntigravityIcon, theme: 'purple', dir: 'left' },
  { id: 'lovable', name: 'Lovable', icon: LovableIcon, theme: 'purple', dir: 'left' },
  { id: 'figma', name: 'Figma', icon: FigmaIcon, theme: 'cyan', dir: 'center' },
  { id: 'vscode', name: 'VS Code', icon: VsCodeIcon, theme: 'purple', dir: 'right' },
  { id: 'github', name: 'GitHub', icon: GithubIcon, theme: 'purple', dir: 'right', iconClass: 'w-9 h-9 text-white' },
];

export default function SkillsPage() {
  const prefersReducedMotion = useReducedMotion();
  const noMotion = !!prefersReducedMotion;

  return (
    <section
      id="skills"
      aria-label="Skills"
      className="relative lg:min-h-screen w-full overflow-hidden bg-[#050505] text-white flex flex-col justify-between pt-14 sm:pt-16 lg:pt-[86px] xl:pt-[96px] pb-10 sm:pb-12 lg:pb-10 xl:pb-12 px-4 sm:px-6 lg:px-8 xl:px-14"
    >
      {/* Background: Jet Black + Royal Amethyst & Electric Cyan ambient lighting + subtle grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none bg-[#050505]"
      >
        <div
          className="absolute -top-24 left-[8%] w-[560px] h-[560px] rounded-full opacity-45 blur-[135px]"
          style={{
            background:
              'radial-gradient(circle, rgba(59, 10, 107, 0.85) 0%, rgba(139, 61, 255, 0.28) 48%, transparent 78%)',
          }}
        />
        <div
          className="absolute top-[16%] right-[4%] w-[560px] h-[560px] rounded-full opacity-40 blur-[140px]"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 229, 255, 0.26) 0%, rgba(59, 10, 107, 0.36) 52%, transparent 80%)',
          }}
        />
        <div
          className="absolute bottom-[-8%] left-[30%] w-[760px] h-[340px] rounded-full opacity-35 blur-[125px]"
          style={{
            background:
              'radial-gradient(ellipse, rgba(59, 10, 107, 0.82) 0%, rgba(0, 229, 255, 0.18) 58%, transparent 80%)',
          }}
        />
        {/* Seamless dark fade from About above */}
        <div
          className="absolute inset-x-0 top-0 h-28"
          style={{
            background: 'linear-gradient(180deg, #050505 0%, transparent 100%)',
          }}
        />
        <div className="absolute inset-0 futuristic-grid opacity-22" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1380px] mx-auto lg:my-auto flex flex-col items-center">
        {/* Centered Skills Hero Heading */}
        <div data-reveal-section className="text-center max-w-[760px] mx-auto">
          <div
            data-reveal="heading"
            data-reveal-dir="center"
            data-reveal-order="0"
            className="inline-flex items-center justify-center gap-3 mb-2"
          >
            <span
              className="w-8 sm:w-12 h-[1.5px] rounded-full"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, #B668FF 100%)',
              }}
            />
            <span className="font-display text-[0.75rem] sm:text-[0.82rem] font-semibold tracking-[0.34em] uppercase text-white/90">
              SKILLS
            </span>
            <span
              className="w-8 sm:w-12 h-[1.5px] rounded-full"
              style={{
                background: 'linear-gradient(90deg, #00E5FF 0%, transparent 100%)',
              }}
            />
          </div>

          <h2
            data-reveal="heading"
            data-reveal-dir="center"
            data-reveal-order="1"
            className="font-display font-extrabold italic text-[2.1rem] sm:text-[3.1rem] lg:text-[3.3rem] xl:text-[3.75rem] leading-[1.08] tracking-tight"
          >
            <span className="text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
              My Technical{' '}
            </span>
            <span
              className="pr-1.5"
              style={{
                backgroundImage:
                  'linear-gradient(100deg, #B668FF 0%, #8B3DFF 34%, #4BA3FF 68%, #00E5FF 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                filter:
                  'drop-shadow(0 0 24px rgba(139, 61, 255, 0.36)) drop-shadow(0 0 18px rgba(0, 229, 255, 0.24))',
              }}
            >
              Arsenal
            </span>
          </h2>

          <p
            data-reveal="text"
            data-reveal-dir="center"
            data-reveal-order="2"
            className="mt-2 sm:mt-2.5 text-[0.9rem] sm:text-[1.02rem] text-white/75 tracking-wide"
          >
            Turning Ideas into Digital Experiences.
          </p>
        </div>

        {/* Five Technical Skills Glassmorphism Cards */}
        <div
          data-reveal-section
          className="mt-6 sm:mt-7 w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 xl:gap-5 items-stretch"
        >
          {SKILL_CATEGORIES.map((category, idx) => {
            const CategoryIcon = category.icon;
            const isCyan = category.theme === 'cyan';
            const borderColor = isCyan
              ? 'rgba(0, 229, 255, 0.65)'
              : 'rgba(182, 104, 255, 0.65)';
            const topBarGrad = isCyan
              ? 'linear-gradient(90deg, transparent 5%, #00E5FF 50%, transparent 95%)'
              : 'linear-gradient(90deg, transparent 5%, #B668FF 50%, transparent 95%)';
            const cardBg = isCyan
              ? 'linear-gradient(165deg, rgba(0, 74, 96, 0.34) 0%, rgba(10, 10, 20, 0.86) 46%, rgba(8, 12, 22, 0.9) 100%)'
              : 'linear-gradient(165deg, rgba(59, 10, 107, 0.44) 0%, rgba(12, 8, 24, 0.86) 46%, rgba(10, 8, 20, 0.9) 100%)';
            const glowShadow = isCyan
              ? '0 14px 40px rgba(0,0,0,0.6), 0 0 28px rgba(0, 229, 255, 0.16), inset 0 1px 0 rgba(255,255,255,0.14)'
              : '0 14px 40px rgba(0,0,0,0.6), 0 0 28px rgba(139, 61, 255, 0.2), inset 0 1px 0 rgba(255,255,255,0.14)';
            const hoverShadow = isCyan
              ? '0 18px 46px rgba(0,0,0,0.7), 0 0 38px rgba(0, 229, 255, 0.4)'
              : '0 18px 46px rgba(0,0,0,0.7), 0 0 38px rgba(139, 61, 255, 0.44)';

            return (
              <div
                key={category.id}
                data-reveal="card"
                data-reveal-dir={category.revealDir}
                data-reveal-order={idx}
                className="flex"
              >
                <motion.article
                  whileHover={{ y: -6, boxShadow: hoverShadow }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="group relative w-full rounded-2xl p-4 sm:p-4.5 xl:p-5 backdrop-blur-xl flex flex-col overflow-hidden transition-shadow duration-300"
                  style={{
                    background: cardBg,
                    border: `1.3px solid ${borderColor}`,
                    boxShadow: glowShadow,
                  }}
                >
                  {/* Luminous top edge highlight */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-0 h-[2px] opacity-90"
                    style={{ background: topBarGrad }}
                  />

                  {/* Category Icon */}
                  <div className="mb-2.5">
                    <CategoryIcon
                      className="w-7 h-7 xl:w-8 xl:h-8 transition-transform duration-300 group-hover:scale-110"
                      style={{
                        color: isCyan ? '#00E5FF' : '#C78CFF',
                        filter: isCyan
                          ? 'drop-shadow(0 0 12px rgba(0, 229, 255, 0.6))'
                          : 'drop-shadow(0 0 12px rgba(182, 104, 255, 0.6))',
                      }}
                      strokeWidth={1.9}
                    />
                  </div>

                  {/* Category Title */}
                  <h3 className="font-display text-[1.02rem] xl:text-[1.08rem] font-bold text-white leading-snug min-h-[2.6rem]">
                    {category.title}
                  </h3>

                  {/* Accent Short Divider */}
                  <span
                    className="mt-2 mb-3 h-[2.5px] w-9 rounded-full"
                    style={{
                      background: isCyan ? '#00E5FF' : '#B668FF',
                      boxShadow: isCyan
                        ? '0 0 10px rgba(0, 229, 255, 0.7)'
                        : '0 0 10px rgba(182, 104, 255, 0.7)',
                    }}
                  />

                  {/* Individual Skill Pills */}
                  <ul className="flex flex-col gap-2 mt-auto sm:mt-0">
                    {category.skills.map((skill) => {
                      const SkillIcon = skill.icon;
                      return (
                        <li
                          key={skill.name}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-full bg-white/[0.045] border border-white/10 hover:border-white/25 hover:bg-white/[0.08] transition-colors duration-200"
                        >
                          <span className="shrink-0 w-6 h-6 flex items-center justify-center">
                            <SkillIcon className={skill.iconClass || 'w-5 h-5'} />
                          </span>
                          <span className="text-[0.86rem] font-medium text-white/90 truncate">
                            {skill.name}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </motion.article>
              </div>
            );
          })}
        </div>

        {/* MY CREATIVE TOOLKIT Section */}
        <div data-reveal-section className="mt-7 sm:mt-8 w-full flex flex-col items-center">
          <div
            data-reveal="heading"
            data-reveal-dir="center"
            data-reveal-order="0"
            className="inline-flex items-center justify-center gap-3 mb-4"
          >
            <span
              className="w-10 sm:w-16 h-[1.5px] rounded-full"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, #B668FF 100%)',
              }}
            />
            <h3 className="font-display text-[0.76rem] sm:text-[0.84rem] font-semibold tracking-[0.28em] uppercase text-white/90 whitespace-nowrap">
              MY CREATIVE TOOLKIT
            </h3>
            <span
              className="w-10 sm:w-16 h-[1.5px] rounded-full"
              style={{
                background: 'linear-gradient(90deg, #00E5FF 0%, transparent 100%)',
              }}
            />
          </div>

          <div className="w-full max-w-[920px] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {TOOLKIT.map((tool, i) => {
              const ToolIcon = tool.icon;
              const isCyan = tool.theme === 'cyan';
              return (
                <div
                  key={tool.id}
                  data-reveal="card"
                  data-reveal-dir={tool.dir}
                  data-reveal-order={1 + i}
                >
                  <motion.div
                    whileHover={{
                      y: -5,
                      boxShadow: isCyan
                        ? '0 14px 36px rgba(0,0,0,0.65), 0 0 32px rgba(0,229,255,0.38)'
                        : '0 14px 36px rgba(0,0,0,0.65), 0 0 32px rgba(139,61,255,0.4)',
                    }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="group h-full rounded-2xl px-4 py-3.5 sm:py-4 backdrop-blur-xl flex flex-col items-center justify-center gap-2 text-center transition-shadow duration-300"
                    style={{
                      background: isCyan
                        ? 'linear-gradient(155deg, rgba(0, 68, 88, 0.36) 0%, rgba(10, 10, 22, 0.86) 100%)'
                        : 'linear-gradient(155deg, rgba(59, 10, 107, 0.34) 0%, rgba(12, 8, 22, 0.86) 100%)',
                      border: isCyan
                        ? '1.3px solid rgba(0, 229, 255, 0.6)'
                        : '1.3px solid rgba(182, 104, 255, 0.48)',
                      boxShadow: isCyan
                        ? '0 10px 28px rgba(0,0,0,0.55), 0 0 22px rgba(0,229,255,0.16), inset 0 1px 0 rgba(255,255,255,0.12)'
                        : '0 10px 28px rgba(0,0,0,0.55), 0 0 20px rgba(139,61,255,0.16), inset 0 1px 0 rgba(255,255,255,0.1)',
                    }}
                  >
                    <div className="transition-transform duration-300 group-hover:scale-110">
                      <ToolIcon className={tool.iconClass || 'w-9 h-9'} />
                    </div>
                    <span className="font-display text-[0.9rem] sm:text-[0.94rem] font-semibold text-white/92 group-hover:text-[#00E5FF] transition-colors duration-200">
                      {tool.name}
                    </span>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Sweeping Purple & Cyan Light Ribbons */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-[1] h-[110px] sm:h-[130px] overflow-hidden opacity-85"
      >
        <svg viewBox="0 0 1440 160" fill="none" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id="skills-wave-l" x1="0" y1="80" x2="720" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B668FF" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#3B0A6B" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="skills-wave-r" x1="1440" y1="80" x2="720" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#3B0A6B" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#B668FF" stopOpacity="0" />
            </linearGradient>
            <filter id="skills-ribbon-glow" x="-10%" y="-60%" width="120%" height="220%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <motion.path
            d="M-40 48 C200 130, 420 96, 700 165"
            initial={{ d: 'M-40 48 C200 130, 420 96, 700 165' }}
            stroke="url(#skills-wave-l)"
            strokeWidth="3.2"
            filter="url(#skills-ribbon-glow)"
            animate={
              noMotion
                ? undefined
                : {
                    d: [
                      'M-40 48 C200 130, 420 96, 700 165',
                      'M-40 72 C220 95, 440 135, 700 165',
                      'M-40 48 C200 130, 420 96, 700 165',
                    ],
                  }
            }
            transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M-40 84 C180 62, 380 148, 660 165"
            initial={{ d: 'M-40 84 C180 62, 380 148, 660 165' }}
            stroke="url(#skills-wave-l)"
            strokeWidth="1.6"
            opacity="0.7"
            animate={
              noMotion
                ? undefined
                : {
                    d: [
                      'M-40 84 C180 62, 380 148, 660 165',
                      'M-40 60 C210 110, 400 120, 660 165',
                      'M-40 84 C180 62, 380 148, 660 165',
                    ],
                  }
            }
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M1480 48 C1240 130, 1020 96, 740 165"
            initial={{ d: 'M1480 48 C1240 130, 1020 96, 740 165' }}
            stroke="url(#skills-wave-r)"
            strokeWidth="3.2"
            filter="url(#skills-ribbon-glow)"
            animate={
              noMotion
                ? undefined
                : {
                    d: [
                      'M1480 48 C1240 130, 1020 96, 740 165',
                      'M1480 72 C1220 95, 1000 135, 740 165',
                      'M1480 48 C1240 130, 1020 96, 740 165',
                    ],
                  }
            }
            transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M1480 84 C1260 62, 1060 148, 780 165"
            initial={{ d: 'M1480 84 C1260 62, 1060 148, 780 165' }}
            stroke="url(#skills-wave-r)"
            strokeWidth="1.6"
            opacity="0.7"
            animate={
              noMotion
                ? undefined
                : {
                    d: [
                      'M1480 84 C1260 62, 1060 148, 780 165',
                      'M1480 60 C1230 110, 1040 120, 780 165',
                      'M1480 84 C1260 62, 1060 148, 780 165',
                    ],
                  }
            }
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      </div>
    </section>
  );
}
