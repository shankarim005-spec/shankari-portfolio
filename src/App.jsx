import React, { useEffect, useRef, useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import BackgroundScene from './components/BackgroundScene';
import Navbar from './components/Navbar';
import HeroIntro from './components/HeroIntro';
import LeftPortraitCard from './components/LeftPortraitCard';
import LaptopStage from './components/LaptopStage';
import HighlightCards from './components/HighlightCards';
import AboutPage from './components/AboutPage';
import SkillsPage from './components/SkillsPage';
import ProjectsPage from './components/ProjectsPage';
import ContactPage from './components/ContactPage';
import ResumeModal from './components/ResumeModal';
import FluidTubesCursor from './components/FluidTubesCursor';
import CustomCursor from './components/CustomCursor';
import { useDirectionalScrollReveal } from './hooks/useDirectionalScrollReveal';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [notice, setNotice] = useState(null);
  const portfolioRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const timerRef = useRef(null);
  const isProgrammaticScrollRef = useRef(false);
  const scrollResetTimerRef = useRef(null);
  const activePageRef = useRef('home');

  // Repeatable bidirectional GSAP ScrollTrigger reveals across all sections
  useDirectionalScrollReveal(portfolioRef);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const handleLeave = () => {
      mouseRef.current.x = 0;
      mouseRef.current.y = 0;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleLeave);
      if (timerRef.current) clearTimeout(timerRef.current);
      if (scrollResetTimerRef.current) clearTimeout(scrollResetTimerRef.current);
    };
  }, []);

  // Jump cleanly to initial hash (#about / #skills / #projects / #certificates / #contact) if opened directly
  useEffect(() => {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    const validHashes = ['home', 'about', 'skills', 'projects', 'certificates', 'contact'];
    if (validHashes.includes(hash)) {
      const target = document.getElementById(hash);
      if (target) {
        activePageRef.current = hash;
        setActivePage(hash);
        window.scrollTo({ top: target.offsetTop, behavior: 'instant' });
      }
    }
  }, []);

  // Deterministic scroll-spy accounting for the fixed navbar height (scroll down, scroll up & bottom edge)
  useEffect(() => {
    const allIds = ['home', 'about', 'skills', 'projects', 'certificates', 'contact'];
    let rafId = 0;

    const getVisibleSectionId = () => {
      const sections = allIds
        .map((id) => document.getElementById(id))
        .filter(Boolean);
      if (!sections.length) return 'home';

      // Top of page -> first section (Home)
      if (window.scrollY < 40) {
        return sections[0].id;
      }

      // Bottom of page -> last section (Contact)
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        return sections[sections.length - 1].id;
      }

      // Account for fixed navbar height: pick the last section whose top has passed the probe line
      const navHeader = document.querySelector('header');
      const navBottom = navHeader ? navHeader.getBoundingClientRect().bottom : 80;
      const probeY = Math.min(navBottom + 140, window.innerHeight * 0.4);

      let currentId = sections[0].id;
      for (const el of sections) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          currentId = el.id;
        }
      }
      return currentId;
    };

    const syncActiveSection = () => {
      rafId = 0;
      if (isProgrammaticScrollRef.current) return;
      const nextId = getVisibleSectionId();
      if (nextId && nextId !== activePageRef.current) {
        activePageRef.current = nextId;
        setActivePage(nextId);
        window.history.replaceState(null, '', `#${nextId}`);
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(syncActiveSection);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    // Run once after initial mount/hash positioning
    const initTimer = setTimeout(syncActiveSection, 80);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      clearTimeout(initTimer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const showNotice = (message) => {
    setNotice(message);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setNotice(null), 3200);
  };

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;

    isProgrammaticScrollRef.current = true;
    activePageRef.current = sectionId;
    setActivePage(sectionId);
    setNotice(null);
    window.history.replaceState(null, '', `#${sectionId}`);

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const unlock = () => {
      isProgrammaticScrollRef.current = false;
      window.removeEventListener('scrollend', unlock);
    };

    if (scrollResetTimerRef.current) clearTimeout(scrollResetTimerRef.current);
    window.removeEventListener('scrollend', unlock);

    if (!prefersReduced) {
      window.addEventListener('scrollend', unlock, { once: true });
      scrollResetTimerRef.current = setTimeout(unlock, 1400);
    }

    el.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });

    if (prefersReduced) {
      scrollResetTimerRef.current = setTimeout(unlock, 120);
    }
  };

  const handleSelectPage = (pageId) => {
    if (
      pageId === 'home' ||
      pageId === 'about' ||
      pageId === 'skills' ||
      pageId === 'projects' ||
      pageId === 'contact'
    ) {
      scrollToSection(pageId);
      return;
    }

    const label = pageId.charAt(0).toUpperCase() + pageId.slice(1);
    showNotice(`${label} section design coming soon.`);
  };

  const handleExploreWork = () => {
    scrollToSection('projects');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full bg-[#050505] text-white flex flex-col">
        {/* Global Interactive WebGL Fluid Tubes Cursor Effect (pointer-events: none) */}
        <FluidTubesCursor />

        {/* Minimal Circular Gradient Custom Cursor (above background & content, desktop only) */}
        <CustomCursor />

        {/* Shared Fixed Floating Glass Navigation Bar */}
        <Navbar
          activePage={activePage}
          onSelectPage={handleSelectPage}
          onDownloadResume={() => setResumeOpen(true)}
        />

        {/* Smooth Continuous Vertical Flow: Home -> About */}
        <main ref={portfolioRef} className="w-full overflow-x-clip flex flex-col">
          {/* SECTION 1: HOME */}
          <section
            id="home"
            aria-label="Home"
            className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between pt-20 sm:pt-24 lg:pt-[84px] xl:pt-[96px] pb-6 sm:pb-7 lg:pb-6 xl:pb-8 px-4 sm:px-8 lg:px-8 xl:px-14"
          >
            {/* Home Background (Three.js dotted waves + nebula glows, strictly scoped to #home) */}
            <BackgroundScene mouseRef={mouseRef} />

            {/* Subtle seamless bottom fade into #050505 for velvety scroll transition to About */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-[1]"
              style={{
                background:
                  'linear-gradient(180deg, transparent 0%, rgba(5, 5, 5, 0.82) 72%, #050505 100%)',
              }}
            />

            <div className="relative z-10 w-full max-w-[1400px] mx-auto my-auto flex flex-col lg:flex-row items-center justify-between gap-9 sm:gap-10 lg:gap-5 xl:gap-8 py-2 lg:py-0 min-w-0">
              {/* LEFT SIDE: Portrait + Existing Approved Introduction */}
              <div className="w-full min-w-0 lg:flex-1 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 sm:gap-7 lg:gap-5 xl:gap-8">
                <LeftPortraitCard />
                <HeroIntro
                  onExplore={handleExploreWork}
                  onDownloadResume={() => setResumeOpen(true)}
                />
              </div>

              {/* RIGHT SIDE: Large Modern Angled 3D Laptop + Rings + Floating Icons */}
              <div className="w-full min-w-0 lg:w-[445px] xl:w-[535px] shrink-0 flex items-center justify-center">
                <LaptopStage mouseRef={mouseRef} />
              </div>
            </div>

            {/* Bottom Highlight Cards Glassmorphism Panel */}
            <div className="relative z-10 w-full min-w-0 mt-5 sm:mt-7 lg:mt-3">
              <HighlightCards />
            </div>
          </section>

          {/* SECTION 2: ABOUT ME (sparkle effects completely removed, stationary portrait) */}
          <AboutPage />

          {/* SECTION 3: SKILLS */}
          <SkillsPage />

          {/* SECTION 4: PROJECTS */}
          <ProjectsPage />

          {/* SECTION 5: CONTACT */}
          <ContactPage />
        </main>

        {/* Subtle non-intrusive toast for upcoming sections */}
        <AnimatePresence>
          {notice && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.25 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] max-w-[92vw] glass-nav border border-[#00E5FF]/45 rounded-full px-5 py-2.5 flex items-center gap-2.5 shadow-[0_12px_36px_rgba(0,0,0,0.7),0_0_24px_rgba(0,229,255,0.22)]"
              role="status"
            >
              <Sparkles className="w-4 h-4 text-[#00E5FF] shrink-0" />
              <span className="text-sm font-medium text-white truncate">
                {notice}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Resume Modal */}
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
