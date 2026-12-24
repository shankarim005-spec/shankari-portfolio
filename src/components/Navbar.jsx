import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activePage, onSelectPage, onDownloadResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (item) => {
    onSelectPage(item.id);
    setMobileOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0.01 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 w-full px-3.5 sm:px-6 lg:px-10 pt-3 sm:pt-3.5"
    >
      <nav
        aria-label="Primary Navigation"
        className="w-full max-w-[1380px] mx-auto glass-nav rounded-2xl sm:rounded-full px-3.5 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-4"
      >
        {/* Left: Minimal S Logo + SHANKARI */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick(NAV_ITEMS[0]);
          }}
          className="flex items-center gap-2 sm:gap-2.5 group shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] rounded-lg"
        >
          <motion.div
            whileHover={{ rotate: -6, scale: 1.07 }}
            transition={{ type: 'spring', stiffness: 360, damping: 18 }}
          >
            <BrandLogo className="w-7 h-7 sm:w-9 sm:h-9" />
          </motion.div>
          <span className="font-display text-base sm:text-[1.16rem] font-bold tracking-[0.06em] text-white group-hover:text-[#00E5FF] transition-colors duration-300">
            SHANKARI
          </span>
        </a>

        {/* Center: Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-7 xl:gap-9">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`relative py-1.5 text-[0.93rem] font-medium tracking-wide transition-colors duration-300 focus:outline-none focus-visible:text-[#00E5FF] ${
                    isActive
                      ? 'text-white'
                      : 'text-white/75 hover:text-[#00E5FF]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full"
                      style={{
                        background:
                          'linear-gradient(90deg, #9C4DFF 0%, #00E5FF 100%)',
                        boxShadow: '0 0 12px rgba(0, 229, 255, 0.78)',
                      }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right: Download Resume (glowing cyan border) */}
        <div className="hidden lg:flex items-center shrink-0">
          <motion.a
            href="/Shankari_M_Resume.docx"
            download="Shankari_M_Resume.docx"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="relative inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold text-white bg-[#050505]/70 border border-[#00E5FF]/70 hover:border-[#00E5FF] shadow-[0_0_20px_rgba(0,229,255,0.25)] hover:shadow-[0_0_28px_rgba(0,229,255,0.48)] transition-all duration-300 overflow-hidden btn-shimmer"
          >
            <Download className="w-4 h-4 text-[#00E5FF]" strokeWidth={2.2} />
            <span>Download Resume</span>
          </motion.a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden shrink-0 inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-white/15 bg-white/5 text-white hover:border-[#00E5FF]/60 hover:text-[#00E5FF] transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden w-full max-w-[1380px] mx-auto mt-2.5 glass-nav rounded-2xl p-4 border border-[#00E5FF]/20"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left text-[0.96rem] font-medium transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-[#3B0A6B]/70 to-[#00E5FF]/15 text-white border border-[#00E5FF]/35'
                          : 'text-white/80 hover:bg-white/5 hover:text-[#00E5FF]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 pt-3 border-t border-white/10">
              <a
                href="/Shankari_M_Resume.docx"
                download="Shankari_M_Resume.docx"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white bg-[#050505]/70 border border-[#00E5FF]/65 shadow-[0_0_20px_rgba(0,229,255,0.2)]"
              >
                <Download className="w-4 h-4 text-[#00E5FF]" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
