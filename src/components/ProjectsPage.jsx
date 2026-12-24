import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Hourglass,
  ExternalLink,
  Home,
  Sprout,
  Bus,
  BarChart3,
} from 'lucide-react';
import {
  ReactIcon,
  TailwindIcon,
  SupabaseIcon,
  NodeIcon,
  PythonIcon,
  PandasIcon,
  MatplotlibIcon,
  GithubIcon,
} from './SkillIcons';

/**
 * Exact fixed project order (01 -> 04).
 * Cards remain strictly in their original stack positions and z-index order.
 * Only clicking a card's header expands/collapses it upward from its position.
 */
const PROJECTS = [
  {
    id: 'credit-card-fraud-detection',
    number: '01',
    title: 'Credit Card Fraud Detection',
    category: 'Data Analytics | Internship Project',
    description:
      'Analyzed credit card transaction data to identify fraudulent transactions, explore transaction patterns, and visualize insights using Python.',
    status: 'Completed',
    statusVariant: 'completed',
    icon: BarChart3,
    iconColor: '#C78CFF',
    floatDuration: 6.2,
    floatDelay: 0,
    layerBg:
      'linear-gradient(105deg, rgba(64, 16, 112, 0.94) 0%, rgba(22, 10, 44, 0.96) 56%, rgba(8, 16, 36, 0.97) 100%)',
    expandedBg:
      'linear-gradient(135deg, rgba(36, 12, 66, 0.96) 0%, rgba(10, 8, 22, 0.98) 52%, rgba(6, 28, 42, 0.96) 100%)',
    borderIdle: 'rgba(182, 104, 255, 0.42)',
    hoverBorderClass: 'hover:border-[#C084FC]/85 hover:shadow-[0_0_26px_rgba(182,104,255,0.28)]',
    previewLabel: 'Data Analytics | Internship Project',
    previewSrc: '/images/projects/credit-card-fraud-detection.png',
    previewType: 'landscape',
    techStack: [
      { name: 'Python', icon: PythonIcon },
      { name: 'Pandas', icon: PandasIcon },
      { name: 'Matplotlib', icon: MatplotlibIcon },
    ],
    liveUrl: '',
    githubUrl: 'https://github.com/shankarim005-spec/credit-card-fraud-detection',
    isWip: false,
  },
  {
    id: 'crowdway',
    number: '02',
    title: 'CrowdWay',
    description:
      'A bus crowd prediction and live bus tracking concept designed to help commuters identify less crowded buses for a better travel experience.',
    status: 'Work in Progress',
    statusVariant: 'wip',
    icon: Bus,
    iconColor: '#00E5FF',
    floatDuration: 6.9,
    floatDelay: 0.6,
    layerBg:
      'linear-gradient(105deg, rgba(52, 12, 82, 0.94) 0%, rgba(24, 10, 40, 0.96) 56%, rgba(8, 26, 40, 0.97) 100%)',
    expandedBg:
      'linear-gradient(135deg, rgba(28, 10, 56, 0.96) 0%, rgba(9, 10, 24, 0.98) 50%, rgba(0, 44, 60, 0.95) 100%)',
    borderIdle: 'rgba(168, 85, 247, 0.4)',
    hoverBorderClass: 'hover:border-[#00E5FF]/80 hover:shadow-[0_0_26px_rgba(0,229,255,0.24)]',
    previewLabel: 'Smart Transit Concept',
    previewSrc: '/images/projects/crowdway.webp',
    previewType: 'portrait',
    techStack: [
      { name: 'React', icon: ReactIcon },
      { name: 'Node.js', icon: NodeIcon },
    ],
    // Work in Progress: Live Demo intentionally disallowed
    liveUrl: '',
    githubUrl: 'https://github.com/shankarim005-spec/crowdway-go-together',
    isWip: true,
  },
  {
    id: 'rk-womens-hostel',
    number: '03',
    title: "RK Women's Hostel",
    description:
      "A responsive website for a women's PG / hostel in Poonamallee with room details, food menu, facilities, gallery and contact information.",
    status: 'Completed',
    statusVariant: 'completed',
    icon: Home,
    iconColor: '#D8B4FE',
    floatDuration: 7.4,
    floatDelay: 1.1,
    layerBg:
      'linear-gradient(105deg, rgba(72, 18, 118, 0.94) 0%, rgba(26, 12, 54, 0.96) 56%, rgba(10, 14, 38, 0.97) 100%)',
    expandedBg:
      'linear-gradient(135deg, rgba(44, 14, 76, 0.96) 0%, rgba(10, 9, 24, 0.98) 54%, rgba(10, 24, 42, 0.96) 100%)',
    borderIdle: 'rgba(192, 132, 252, 0.42)',
    hoverBorderClass: 'hover:border-[#C084FC]/85 hover:shadow-[0_0_26px_rgba(168,85,247,0.28)]',
    previewLabel: 'Hospitality & PG Website',
    previewSrc: '/images/projects/rk-womens-hostel.webp',
    previewType: 'landscape',
    techStack: [
      { name: 'React', icon: ReactIcon },
      { name: 'Tailwind CSS', icon: TailwindIcon },
      { name: 'Supabase', icon: SupabaseIcon },
    ],
    liveUrl: 'https://rk-womens-hostel.netlify.app',
    githubUrl: 'https://github.com/shankarim005-spec/RK-Womens-Hostel',
    isWip: false,
  },
  {
    id: 'agrirescue',
    number: '04',
    title: 'AgriRescue',
    description:
      'An emergency agricultural resource matching system that helps farmers find tractors, harvesters, water pumps, transport and storage based on location and urgency.',
    status: 'Completed',
    statusVariant: 'completed',
    icon: Sprout,
    iconColor: '#40ECFF',
    floatDuration: 6.5,
    floatDelay: 0.35,
    layerBg:
      'linear-gradient(105deg, rgba(0, 58, 78, 0.94) 0%, rgba(16, 18, 42, 0.96) 55%, rgba(42, 12, 72, 0.97) 100%)',
    expandedBg:
      'linear-gradient(135deg, rgba(6, 38, 54, 0.96) 0%, rgba(9, 10, 24, 0.98) 52%, rgba(42, 12, 74, 0.96) 100%)',
    borderIdle: 'rgba(0, 229, 255, 0.4)',
    hoverBorderClass: 'hover:border-[#00E5FF]/85 hover:shadow-[0_0_26px_rgba(0,229,255,0.26)]',
    previewLabel: 'Agri-Tech Resource Platform',
    previewSrc: '/images/projects/agrirescue.webp',
    previewType: 'landscape',
    techStack: [
      { name: 'React', icon: ReactIcon },
      { name: 'Tailwind CSS', icon: TailwindIcon },
    ],
    liveUrl: 'https://agriresq.netlify.app',
    githubUrl: 'https://github.com/shankarim005-spec/AgriRescue',
    isWip: false,
  },
];

function StatusBadge({ status, variant }) {
  const isWip = variant === 'wip';

  if (isWip) {
    return (
      <span
        className="inline-flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-0.5 sm:py-1 text-[0.66rem] sm:text-[0.75rem] font-semibold tracking-wide whitespace-nowrap border shrink-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(161, 98, 7, 0.36) 0%, rgba(113, 63, 18, 0.48) 100%)',
          borderColor: 'rgba(250, 204, 21, 0.56)',
          color: '#FEF08A',
          boxShadow: '0 0 14px rgba(234, 179, 8, 0.16)',
        }}
      >
        <Hourglass className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FACC15] shrink-0" />
        <span>{status}</span>
      </span>
    );
  }

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-0.5 sm:py-1 text-[0.66rem] sm:text-[0.75rem] font-semibold tracking-wide whitespace-nowrap border shrink-0"
      style={{
        background:
          'linear-gradient(135deg, rgba(16, 185, 129, 0.28) 0%, rgba(5, 150, 105, 0.38) 100%)',
        borderColor: 'rgba(52, 211, 153, 0.52)',
        color: '#D1FAE5',
        boxShadow: '0 0 14px rgba(16, 185, 129, 0.18)',
      }}
    >
      <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#34D399] shrink-0" />
      <span>{status}</span>
    </span>
  );
}

function ProjectPreview({ project }) {
  const [imgError, setImgError] = useState(false);
  const PreviewIcon = project.icon;
  const hasRealImage = Boolean(project.previewSrc) && !imgError;
  const isPortrait = project.previewType === 'portrait';

  return (
    <div
      className={`group/img relative w-full rounded-2xl overflow-hidden border flex items-center justify-center ${
        hasRealImage
          ? isPortrait
            ? 'p-3 sm:p-3.5 min-h-[260px] sm:min-h-[300px]'
            : 'p-2 sm:p-2.5'
          : 'aspect-[16/10]'
      }`}
      style={{
        borderColor: 'rgba(0, 229, 255, 0.28)',
        background:
          'linear-gradient(145deg, rgba(16, 10, 30, 0.96) 0%, rgba(7, 7, 14, 0.98) 55%, rgba(8, 22, 32, 0.96) 100%)',
        boxShadow:
          project.id === 'credit-card-fraud-detection'
            ? '0 12px 32px rgba(0, 0, 0, 0.58), 0 0 28px rgba(59, 10, 107, 0.48), 0 0 20px rgba(0, 229, 255, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.12)'
            : '0 12px 30px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
      }}
    >
      {hasRealImage ? (
        <img
          src={project.previewSrc}
          alt={`${project.title} screenshot`}
          loading="eager"
          onError={() => setImgError(true)}
          className={`block object-contain rounded-lg transition-transform duration-[550ms] ease-out group-hover/img:scale-[1.04] will-change-transform ${
            isPortrait
              ? 'h-auto w-auto max-h-[320px] sm:max-h-[340px] max-w-full'
              : 'w-full h-auto max-h-[320px] sm:max-h-[340px]'
          }`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center relative transition-transform duration-[550ms] ease-out group-hover/img:scale-[1.04] will-change-transform">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -left-10 w-40 h-40 rounded-full blur-2xl opacity-55"
            style={{ background: 'rgba(182, 104, 255, 0.35)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 -right-10 w-40 h-40 rounded-full blur-2xl opacity-45"
            style={{ background: 'rgba(0, 229, 255, 0.28)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 futuristic-grid opacity-30"
          />

          <div
            className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-3.5 border"
            style={{
              background: 'rgba(182, 104, 255, 0.14)',
              borderColor: 'rgba(182, 104, 255, 0.45)',
              boxShadow:
                '0 0 28px rgba(139, 61, 255, 0.28), 0 0 18px rgba(0, 229, 255, 0.16)',
            }}
          >
            <PreviewIcon className="w-7 h-7 sm:w-8 sm:h-8 text-[#C78CFF]" />
          </div>

          <span className="relative z-10 font-display text-[0.9rem] sm:text-[0.98rem] font-semibold text-white/92 tracking-wide">
            {project.previewLabel}
          </span>
          <span className="relative z-10 mt-1 text-[0.72rem] sm:text-[0.78rem] text-white/60 tracking-wide">
            Project screenshot coming soon
          </span>
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/img:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, transparent 45%, rgba(0, 229, 255, 0.1) 100%)',
        }}
      />
    </div>
  );
}

export default function ProjectsPage() {
  const prefersReducedMotion = useReducedMotion();
  const noMotion = !!prefersReducedMotion;

  // Initial expanded project: 01 Credit Card Fraud Detection.
  // Clicking the expanded card collapses it to null (all 4 collapsed).
  const [expandedProjectId, setExpandedProjectId] = useState('credit-card-fraud-detection');

  const handleToggleProject = (clickedId) => {
    setExpandedProjectId((currentId) =>
      currentId === clickedId ? null : clickedId
    );
  };

  return (
    <section
      id="projects"
      aria-label="Projects"
      className="relative lg:min-h-screen w-full overflow-hidden bg-[#050505] text-white flex flex-col justify-between pt-12 sm:pt-16 lg:pt-[88px] xl:pt-[96px] pb-10 sm:pb-12 lg:pb-12 px-4 sm:px-6 lg:px-8 xl:px-14"
    >
      {/* Background: Jet Black + Royal Amethyst & Electric Cyan ambient glows + curved side arcs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none bg-[#050505]"
      >
        <div
          className="absolute top-[10%] left-[4%] w-[560px] h-[560px] rounded-full opacity-42 blur-[145px]"
          style={{
            background:
              'radial-gradient(circle, rgba(59, 10, 107, 0.92) 0%, rgba(139, 61, 255, 0.28) 48%, transparent 78%)',
          }}
        />
        <div
          className="absolute top-[22%] right-[2%] w-[560px] h-[560px] rounded-full opacity-35 blur-[145px]"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 229, 255, 0.26) 0%, rgba(59, 10, 107, 0.36) 54%, transparent 80%)',
          }}
        />
        <div
          className="absolute bottom-[-8%] left-[28%] w-[820px] h-[340px] rounded-full opacity-36 blur-[130px]"
          style={{
            background:
              'radial-gradient(ellipse, rgba(59, 10, 107, 0.88) 0%, rgba(0, 229, 255, 0.22) 56%, transparent 80%)',
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-28"
          style={{
            background: 'linear-gradient(180deg, #050505 0%, transparent 100%)',
          }}
        />
        <div className="absolute inset-0 futuristic-grid opacity-20" />

        <svg
          viewBox="0 0 1440 860"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-full absolute inset-0 opacity-75"
        >
          <defs>
            <linearGradient id="stack-arc-l" x1="0" y1="240" x2="360" y2="660" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B668FF" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#3B0A6B" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="stack-arc-r" x1="1440" y1="240" x2="1080" y2="660" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B668FF" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#00E5FF" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#3B0A6B" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-30 220 C160 280, 210 520, -30 680"
            stroke="url(#stack-arc-l)"
            strokeWidth="2.4"
          />
          <path
            d="M1470 220 C1280 280, 1230 520, 1470 680"
            stroke="url(#stack-arc-r)"
            strokeWidth="2.4"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1140px] mx-auto lg:my-auto flex flex-col items-center">
        {/* Centered Hero Heading */}
        <div data-reveal-section className="text-center max-w-[780px] mx-auto">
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
              PROJECTS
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
            className="font-display font-extrabold italic text-[2.05rem] sm:text-[3rem] lg:text-[3.3rem] xl:text-[3.7rem] leading-[1.08] tracking-tight"
          >
            <span className="text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
              My Project{' '}
            </span>
            <span
              className="pr-2"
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
              Portfolio
            </span>
          </h2>

          <p
            data-reveal="text"
            data-reveal-dir="center"
            data-reveal-order="2"
            className="mt-2 sm:mt-2.5 text-[0.86rem] sm:text-[0.98rem] text-white/75 tracking-wide"
          >
            Real-World Projects • Practical Solutions • Continuous Learning
          </p>
        </div>

        {/* Fixed-Order Overlapping Stacked Deck (Click Only — Zero Hover Expansion) */}
        <div
          data-reveal-section
          className="mt-7 sm:mt-8 lg:mt-9 w-full flex flex-col"
        >
          {PROJECTS.map((project, index) => {
            const isExpanded = expandedProjectId === project.id;
            const isLast = index === PROJECTS.length - 1;
            const CardIcon = project.icon;
            const primaryUrl = project.isWip
              ? project.githubUrl
              : project.liveUrl || project.githubUrl;
            const showLiveDemo = !project.isWip && Boolean(project.liveUrl);
            const showGithub = Boolean(project.githubUrl);
            const hasAnyAction = showLiveDemo || showGithub;
            const power3Out = [0.22, 1, 0.36, 1];

            return (
              /* Outer fixed-position wrapper: permanent DOM order and permanent z-index */
              <div
                key={project.id}
                data-project-card={project.id}
                data-expanded={isExpanded ? 'true' : 'false'}
                data-order={index + 1}
                style={{
                  position: 'relative',
                  zIndex: (index + 1) * 10,
                }}
                className={index > 0 ? '-mt-2.5 sm:-mt-3' : ''}
              >
                {/* Continuous subtle floating wrapper (runs whether expanded or collapsed) */}
                <motion.div
                  data-float-card={project.id}
                  animate={noMotion ? undefined : { y: [0, -4.5, 0] }}
                  transition={
                    noMotion
                      ? undefined
                      : {
                          duration: project.floatDuration,
                          delay: project.floatDelay,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                  }
                >
                  <article
                    role="button"
                    tabIndex={0}
                    aria-expanded={isExpanded}
                    aria-controls={`project-panel-${project.id}`}
                    aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${project.title}`}
                    onClick={() => handleToggleProject(project.id)}
                    onKeyDown={(e) => {
                      if (e.target !== e.currentTarget) return;
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleToggleProject(project.id);
                      }
                    }}
                    style={{
                      background: isExpanded ? project.expandedBg : project.layerBg,
                      borderColor: isExpanded ? undefined : project.borderIdle,
                      boxShadow: isExpanded
                        ? '0 20px 56px rgba(0, 0, 0, 0.78), 0 0 36px rgba(139, 61, 255, 0.28), 0 0 28px rgba(0, 229, 255, 0.18)'
                        : '0 -8px 26px rgba(0, 0, 0, 0.55)',
                    }}
                    className={`relative w-full rounded-[20px] sm:rounded-[22px] backdrop-blur-2xl overflow-hidden border cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] transition-[border-color,box-shadow] duration-500 ${
                      isExpanded
                        ? 'border-[#00E5FF]/65'
                        : project.hoverBorderClass
                    }`}
                  >
                    {/* Top luminous highlight edge */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px]"
                      style={{
                        background: isExpanded
                          ? 'linear-gradient(90deg, #B668FF 0%, #8B3DFF 38%, #00E5FF 78%, rgba(255,255,255,0.28) 100%)'
                          : 'linear-gradient(90deg, transparent 6%, rgba(255,255,255,0.26) 50%, transparent 94%)',
                      }}
                    />

                    {/* EXPANDABLE CONTENT PANEL — unfolds smoothly UPWARD above the clicked header */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={`project-panel-${project.id}`}
                          key="unfold-up"
                          initial={
                            noMotion
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={
                            noMotion
                              ? { opacity: 1 }
                              : { height: 'auto', opacity: 1 }
                          }
                          exit={
                            noMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={
                            noMotion
                              ? { duration: 0 }
                              : { duration: 0.72, ease: power3Out }
                          }
                          className="overflow-hidden"
                        >
                          <div className="p-4 sm:p-6 lg:p-7 border-b border-white/10 flex flex-col sm:flex-row gap-5 sm:gap-6 lg:gap-8 items-center">
                            {/* LEFT SIDE: Screenshot enters smoothly from the LEFT */}
                            <motion.div
                              initial={noMotion ? undefined : { opacity: 0, x: -48 }}
                              animate={noMotion ? undefined : { opacity: 1, x: 0 }}
                              exit={noMotion ? undefined : { opacity: 0, x: -24 }}
                              transition={
                                noMotion
                                  ? { duration: 0 }
                                  : { duration: 1.32, ease: power3Out }
                              }
                              className="w-full sm:w-[48%] shrink-0"
                            >
                              <ProjectPreview project={project} />
                            </motion.div>

                            {/* RIGHT SIDE: Title, description, tech labels & buttons enter smoothly from the RIGHT */}
                            <div className="w-full sm:flex-1 min-w-0 flex flex-col justify-between gap-4">
                              <div>
                                <motion.div
                                  initial={noMotion ? undefined : { opacity: 0, x: 44 }}
                                  animate={noMotion ? undefined : { opacity: 1, x: 0 }}
                                  exit={noMotion ? undefined : { opacity: 0, x: 20 }}
                                  transition={
                                    noMotion
                                      ? { duration: 0 }
                                      : { duration: 1.24, delay: 0.08, ease: power3Out }
                                  }
                                  className="flex items-start justify-between gap-2"
                                >
                                  <div className="min-w-0">
                                    {project.category && (
                                      <p className="mb-1.5 text-[0.72rem] sm:text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-[#00E5FF]/90">
                                        {project.category}
                                      </p>
                                    )}
                                    <h3 className="font-display font-bold text-[1.3rem] sm:text-[1.52rem] lg:text-[1.7rem] leading-tight text-white">
                                      {project.title}
                                    </h3>
                                  </div>
                                  {primaryUrl && (
                                    <a
                                      href={primaryUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={(e) => e.stopPropagation()}
                                      aria-label={`Open ${project.title}`}
                                      className="mt-1 p-1.5 rounded-lg text-[#C78CFF] hover:text-[#00E5FF] hover:bg-white/5 transition-colors shrink-0"
                                    >
                                      <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
                                    </a>
                                  )}
                                </motion.div>

                                <motion.p
                                  initial={noMotion ? undefined : { opacity: 0, x: 42 }}
                                  animate={noMotion ? undefined : { opacity: 1, x: 0 }}
                                  exit={noMotion ? undefined : { opacity: 0, x: 18 }}
                                  transition={
                                    noMotion
                                      ? { duration: 0 }
                                      : { duration: 1.28, delay: 0.18, ease: power3Out }
                                  }
                                  className="mt-2.5 text-[0.88rem] sm:text-[0.95rem] leading-relaxed text-white/78 max-w-[52ch]"
                                >
                                  {project.description}
                                </motion.p>

                                {/* Tech Stack Pills */}
                                <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2">
                                  {project.techStack.map((tech, tIdx) => {
                                    const TechIcon = tech.icon;
                                    return (
                                      <motion.span
                                        key={tech.name}
                                        initial={noMotion ? undefined : { opacity: 0, x: 32 }}
                                        animate={noMotion ? undefined : { opacity: 1, x: 0 }}
                                        exit={noMotion ? undefined : { opacity: 0 }}
                                        transition={
                                          noMotion
                                            ? { duration: 0 }
                                            : {
                                                duration: 1.2,
                                                delay: 0.28 + tIdx * 0.08,
                                                ease: power3Out,
                                              }
                                        }
                                        className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-3 py-1.5 text-[0.76rem] sm:text-[0.82rem] font-medium text-white/92 border transition-colors duration-200 hover:border-[#00E5FF]/60"
                                        style={{
                                          background: 'rgba(12, 10, 26, 0.82)',
                                          borderColor: 'rgba(255, 255, 255, 0.16)',
                                          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)',
                                        }}
                                      >
                                        <TechIcon className="w-4 h-4 shrink-0" />
                                        <span>{tech.name}</span>
                                      </motion.span>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* Action Buttons (side-by-side, hidden automatically when real URL is unavailable) */}
                              {hasAnyAction && (
                                <motion.div
                                  initial={noMotion ? undefined : { opacity: 0, x: 34 }}
                                  animate={noMotion ? undefined : { opacity: 1, x: 0 }}
                                  exit={noMotion ? undefined : { opacity: 0 }}
                                  transition={
                                    noMotion
                                      ? { duration: 0 }
                                      : { duration: 1.22, delay: 0.44, ease: power3Out }
                                  }
                                  className="flex flex-wrap items-center gap-3 pt-1"
                                >
                                  {showLiveDemo && (
                                    <a
                                      href={project.liveUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={(e) => e.stopPropagation()}
                                      className="btn-shimmer relative overflow-hidden inline-flex items-center justify-center gap-2 min-w-[152px] rounded-xl px-5 py-2.5 text-[0.86rem] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(139,61,255,0.48),0_0_24px_rgba(0,229,255,0.34)]"
                                      style={{
                                        background:
                                          'linear-gradient(100deg, #8B3DFF 0%, #5B5BFF 52%, #00B8D4 100%)',
                                        boxShadow:
                                          '0 8px 24px rgba(139, 61, 255, 0.36), 0 0 18px rgba(0, 229, 255, 0.22)',
                                      }}
                                    >
                                      <span>Live Demo</span>
                                      <ExternalLink className="w-4 h-4 shrink-0" />
                                    </a>
                                  )}

                                  {showGithub && (
                                    <a
                                      href={project.githubUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={(e) => e.stopPropagation()}
                                      className="inline-flex items-center justify-center gap-2 min-w-[186px] rounded-xl px-5 py-2.5 text-[0.86rem] font-semibold text-white border border-[#B668FF]/45 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00E5FF]/75 hover:text-[#00E5FF] hover:shadow-[0_10px_26px_rgba(0,0,0,0.6),0_0_22px_rgba(0,229,255,0.28)]"
                                      style={{
                                        background: 'rgba(15, 12, 30, 0.82)',
                                        boxShadow:
                                          '0 8px 22px rgba(0, 0, 0, 0.45), 0 0 16px rgba(139, 61, 255, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                                      }}
                                    >
                                      <GithubIcon className="w-4 h-4 text-current shrink-0" />
                                      <span>GitHub Repository</span>
                                    </a>
                                  )}
                                </motion.div>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Card Header Bar (no nested button or +/- icon — entire card surface toggles) */}
                    <div
                      className={`relative z-10 w-full flex items-center justify-between gap-2 sm:gap-4 px-4 sm:px-6 text-left transition-colors ${
                        isExpanded ? 'hover:bg-white/[0.02]' : 'hover:bg-white/[0.04]'
                      } ${
                        isLast
                          ? 'pt-4 pb-4 sm:pt-4 sm:pb-4'
                          : 'pt-4 pb-6 sm:pt-4 sm:pb-6'
                      }`}
                    >
                      {/* Left header content: repeatable GSAP slide-in from LEFT on scroll down & up */}
                      <div
                        data-reveal="heading"
                        data-reveal-dir="left"
                        data-reveal-order={index}
                        className="flex items-center gap-2.5 sm:gap-3.5 min-w-0"
                      >
                        <CardIcon
                          className="w-4 h-4 sm:w-5 sm:h-5 shrink-0"
                          style={{
                            color: project.iconColor,
                            filter: `drop-shadow(0 0 8px ${project.iconColor}88)`,
                          }}
                        />
                        <span className="font-display text-[0.8rem] sm:text-[0.94rem] font-bold tracking-wider text-white/90 shrink-0">
                          {project.number}
                        </span>
                        <span className="h-3.5 sm:h-4 w-[1px] bg-white/25 shrink-0" />
                        <span className="font-display text-[0.9rem] sm:text-[1.08rem] lg:text-[1.12rem] font-bold text-white truncate">
                          {project.title}
                        </span>
                      </div>

                      {/* Right header content: repeatable GSAP slide-in from RIGHT on scroll down & up */}
                      <div
                        data-reveal="text"
                        data-reveal-dir="right"
                        data-reveal-order={index}
                        className="flex items-center gap-2.5 sm:gap-3 shrink-0"
                      >
                        <StatusBadge
                          status={project.status}
                          variant={project.statusVariant}
                        />
                      </div>
                    </div>
                  </article>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle Bottom Ambient Glow Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[1px] opacity-60"
        style={{
          background:
            'linear-gradient(90deg, transparent 5%, #8B3DFF 35%, #00E5FF 65%, transparent 95%)',
        }}
      />
    </section>
  );
}
