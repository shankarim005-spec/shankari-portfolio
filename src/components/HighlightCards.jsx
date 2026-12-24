import React from 'react';
import { motion } from 'framer-motion';
import { Laptop, PenTool, Palette, Layers } from 'lucide-react';

const HIGHLIGHT_CARDS = [
  {
    id: 'web-dev',
    title: 'Web Development',
    subtitle: 'Building with AI Tools',
    icon: Laptop,
    accent: '#00E5FF',
    glowBg: 'from-[#00E5FF]/18 to-[#3B0A6B]/30',
    iconBorder: 'border-[#00E5FF]/40',
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    subtitle: 'Design • Prototype • Create',
    icon: PenTool,
    accent: '#C78CFF',
    glowBg: 'from-[#9C4DFF]/22 to-[#3B0A6B]/32',
    iconBorder: 'border-[#B668FF]/45',
  },
  {
    id: 'creative',
    title: 'Creative Designing',
    subtitle: 'Visuals • Branding • UI Assets',
    icon: Palette,
    accent: '#B668FF',
    glowBg: 'from-[#8B3DFF]/22 to-[#00E5FF]/12',
    iconBorder: 'border-[#A855F7]/45',
  },
  {
    id: 'digital',
    title: 'Digital Experiences',
    subtitle: 'User-Centric • Modern • Engaging',
    icon: Layers,
    accent: '#00E5FF',
    glowBg: 'from-[#00E5FF]/18 to-[#8B3DFF]/24',
    iconBorder: 'border-[#00E5FF]/40',
  },
];

export default function HighlightCards() {
  return (
    <section
      data-reveal-section
      aria-label="Core capabilities"
      className="relative z-30 w-full max-w-[1340px] mx-auto"
    >
      <div
        data-reveal="card"
        data-reveal-dir="center"
        data-reveal-order="0"
        className="glass-panel border-glow-frame rounded-2xl lg:rounded-full px-3 sm:px-5 lg:px-4 xl:px-6 py-2.5 sm:py-3 lg:py-2 overflow-hidden"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
          {HIGHLIGHT_CARDS.map((card, i) => {
            const Icon = card.icon;
            const revealDir = i < 2 ? 'left' : 'right';
            return (
              <div
                key={card.id}
                data-reveal="card"
                data-reveal-dir={revealDir}
                data-reveal-order={1 + i}
              >
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                  className="group relative flex items-center gap-3 sm:gap-3.5 lg:gap-3 xl:gap-4 px-3 sm:px-4 lg:px-3.5 xl:px-5 py-2.5 sm:py-2.5 lg:py-2 rounded-xl transition-colors duration-300 hover:bg-white/[0.035]"
                >
                  {/* Hover ambient glow inside item */}
                  <span
                    className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle at 20% 50%, ${card.accent}18, transparent 70%)`,
                    }}
                  />

                  {/* Icon Container */}
                  <div
                    className={`relative shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${card.glowBg} border ${card.iconBorder} flex items-center justify-center shadow-[0_6px_18px_rgba(0,0,0,0.45)] group-hover:scale-105 transition-transform duration-300`}
                    style={{
                      boxShadow: `0 0 18px ${card.accent}22`,
                    }}
                  >
                    <Icon
                      className="w-5 h-5 sm:w-[22px] sm:h-[22px]"
                      style={{ color: card.accent }}
                      strokeWidth={2}
                    />
                  </div>

                  {/* Text */}
                  <div className="relative min-w-0">
                    <h2 className="font-display text-[0.92rem] lg:text-[0.9rem] xl:text-[0.98rem] font-semibold text-white leading-tight group-hover:text-[#00E5FF] transition-colors duration-300 truncate">
                      {card.title}
                    </h2>
                    <p className="mt-0.5 text-[0.72rem] lg:text-[0.68rem] xl:text-[0.76rem] text-white/68 leading-snug lg:whitespace-nowrap">
                      {card.subtitle}
                    </p>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
