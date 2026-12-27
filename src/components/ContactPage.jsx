import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Mail, Linkedin, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { GithubIcon } from './SkillIcons';

gsap.registerPlugin(ScrollTrigger);

/**
 * Real contact links only.
 * GitHub is verified from your repository URLs in ProjectsPage.jsx.
 * Add your real Email and LinkedIn URL below to display those buttons automatically.
 */
const CONTACT_LINKS = {
  email: 'shankari.m005@gmail.com',
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-profile'
  github: 'https://github.com/shankarim005-spec',
};

const FORM_NAME = 'portfolio-contact';
const FORM_ENDPOINT = '/__forms.html';

const encodeFormData = (data) => new URLSearchParams(data).toString();

export default function ContactPage() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const pendulumRef = useRef(null);
  const ropeRef = useRef(null);
  const cardDropRef = useRef(null);
  const formRef = useRef(null);

  const isFormFocusedRef = useRef(false);
  const hasDroppedRef = useRef(false);
  const swingTweenRef = useRef(null);
  const dropTimelineRef = useRef(null);
  const reducedMotionRef = useRef(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    'bot-field': '',
  });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getSwingScale = () => (window.innerWidth < 640 ? 0.5 : 1);

  const stopSwing = (pendulum) => {
    if (swingTweenRef.current) {
      swingTweenRef.current.kill();
      swingTweenRef.current = null;
    }
    if (dropTimelineRef.current) {
      dropTimelineRef.current.kill();
      dropTimelineRef.current = null;
      if (ropeRef.current) gsap.set(ropeRef.current, { scaleY: 1, opacity: 1 });
      if (cardDropRef.current) gsap.set(cardDropRef.current, { y: 0, opacity: 1, scale: 1 });
    }
    if (pendulum) {
      gsap.killTweensOf(pendulum);
      gsap.to(pendulum, {
        rotate: 0,
        rotateY: 0,
        duration: 0.24,
        ease: 'power2.out',
        overwrite: true,
      });
    }
  };

  const startContinuousSwing = (pendulum) => {
    if (!pendulum || reducedMotionRef.current || isFormFocusedRef.current) return;
    if (swingTweenRef.current) {
      swingTweenRef.current.kill();
      swingTweenRef.current = null;
    }
    const swingAngle = 1.8 * getSwingScale(); // ~1.8° desktop, ~0.9° mobile

    swingTweenRef.current = gsap.fromTo(
      pendulum,
      { rotate: -swingAngle, rotateY: -0.6 * getSwingScale() },
      {
        rotate: swingAngle,
        rotateY: 0.6 * getSwingScale(),
        duration: 3.1,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        overwrite: 'auto',
      }
    );
  };

  // Scroll-triggered rope reveal + gravity drop + gentle bounce + continuous subtle swing
  useEffect(() => {
    const section = sectionRef.current;
    const pendulum = pendulumRef.current;
    const rope = ropeRef.current;
    const cardDrop = cardDropRef.current;
    if (!section || !pendulum || !rope || !cardDrop) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    reducedMotionRef.current = prefersReduced;

    if (prefersReduced) {
      gsap.set(rope, { scaleY: 1, opacity: 1 });
      gsap.set(cardDrop, { y: 0, opacity: 1, scale: 1 });
      gsap.set(pendulum, { rotate: 0, rotateY: 0 });
      hasDroppedRef.current = true;
      return;
    }

    const ctx = gsap.context(() => {
      const resetState = () => {
        if (dropTimelineRef.current) {
          dropTimelineRef.current.kill();
          dropTimelineRef.current = null;
        }
        if (swingTweenRef.current) {
          swingTweenRef.current.kill();
          swingTweenRef.current = null;
        }
        hasDroppedRef.current = false;
        const isMobile = window.innerWidth < 640;
        gsap.set(rope, {
          scaleY: 0,
          opacity: 0,
          transformOrigin: '50% 0%',
        });
        gsap.set(cardDrop, {
          y: isMobile ? -130 : -190,
          opacity: 0,
          scale: 0.96,
        });
        gsap.set(pendulum, {
          rotate: 0,
          rotateY: 0,
          transformOrigin: '50% 0%',
        });
      };

      const playDropAndSwing = () => {
        resetState();
        const swingScale = getSwingScale();

        const tl = gsap.timeline({
          defaults: { overwrite: 'auto' },
          onComplete: () => {
            hasDroppedRef.current = true;
            dropTimelineRef.current = null;
            if (!isFormFocusedRef.current) {
              startContinuousSwing(pendulum);
            }
          },
        });
        dropTimelineRef.current = tl;

        // 1. Vertical rope becomes visible first
        tl.to(rope, {
          scaleY: 1,
          opacity: 1,
          duration: 0.4,
          ease: 'power2.out',
        })
          // 2. Compact hanging card drops smoothly with a slight gravity bounce
          .to(
            cardDrop,
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.85,
              ease: 'bounce.out',
            },
            0.14
          )
          // 3. Initial gentle damped swing transitioning into the continuous idle swing
          .to(
            pendulum,
            {
              rotate: 4.5 * swingScale,
              rotateY: 1.6 * swingScale,
              duration: 0.45,
              ease: 'sine.out',
            },
            0.32
          )
          .to(pendulum, {
            rotate: -3.1 * swingScale,
            rotateY: -1.1 * swingScale,
            duration: 0.65,
            ease: 'sine.inOut',
          })
          .to(pendulum, {
            rotate: -1.8 * swingScale,
            rotateY: -0.6 * swingScale,
            duration: 0.72,
            ease: 'sine.inOut',
          });
      };

      resetState();

      const rect = section.getBoundingClientRect();
      let skipFirst = false;
      if (rect.top < window.innerHeight * 0.85 && rect.bottom > 80) {
        playDropAndSwing();
        skipFirst = true;
      }

      ScrollTrigger.create({
        trigger: section,
        start: 'top 80%',
        end: 'bottom 15%',
        onEnter: () => {
          if (skipFirst) {
            skipFirst = false;
            return;
          }
          if (!isFormFocusedRef.current) playDropAndSwing();
        },
        onEnterBack: () => {
          skipFirst = false;
          if (!isFormFocusedRef.current) playDropAndSwing();
        },
        onLeave: () => {
          skipFirst = false;
          if (!isFormFocusedRef.current) resetState();
        },
        onLeaveBack: () => {
          skipFirst = false;
          if (!isFormFocusedRef.current) resetState();
        },
      });
    }, sectionRef);

    return () => {
      if (swingTweenRef.current) swingTweenRef.current.kill();
      if (dropTimelineRef.current) dropTimelineRef.current.kill();
      ctx.revert();
    };
  }, []);

  // Stop swinging completely while any form field is focused (never resets drop animation)
  const handleFormFocusCapture = (e) => {
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') {
      isFormFocusedRef.current = true;
      hasDroppedRef.current = true;
      stopSwing(pendulumRef.current);
    }
  };

  // Resume gentle continuous swing only after leaving the entire form
  const handleFormBlurCapture = () => {
    setTimeout(() => {
      const formEl = formRef.current;
      if (formEl && formEl.contains(document.activeElement)) {
        // Still focused inside Name / Email / Subject / Message: keep completely still
        return;
      }
      isFormFocusedRef.current = false;
      if (hasDroppedRef.current && pendulumRef.current) {
        gsap.killTweensOf(pendulumRef.current);
        gsap.to(pendulumRef.current, {
          rotate: -1.8 * getSwingScale(),
          rotateY: -0.6 * getSwingScale(),
          duration: 0.9,
          ease: 'sine.inOut',
          overwrite: true,
          onComplete: () => {
            if (!isFormFocusedRef.current) {
              startContinuousSwing(pendulumRef.current);
            }
          },
        });
      }
    }, 0);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status.type !== 'idle') setStatus({ type: 'idle', message: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();
    const botField = (form['bot-field'] || '').trim();

    // Validate all required fields before submission
    if (!name || !email || !subject || !message) {
      setStatus({
        type: 'error',
        message: 'Please fill in your name, email, subject, and message before sending.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    if (botField) {
      console.warn('Contact form honeypot field was unexpectedly populated.');
      setStatus({
        type: 'error',
        message: 'Unable to submit the form right now. Please email me directly.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const payload = encodeFormData({
        'form-name': FORM_NAME,
        'bot-field': botField,
        name,
        email,
        subject,
        message,
      });

      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload,
      });

      const responseText = await response.text();
      console.log('Netlify form response:', {
        endpoint: FORM_ENDPOINT,
        status: response.status,
        ok: response.ok,
        redirected: response.redirected,
        url: response.url,
        contentType: response.headers.get('content-type'),
        bodyPreview: responseText.slice(0, 300),
      });

      if (!response.ok) {
        throw new Error(
          `Netlify form submission failed with HTTP ${response.status}`
        );
      }

      // Guard against false-positive 200 OK when the server returns the raw static HTML file
      // instead of Netlify's form processor accepting the submission.
      const returnedStaticAppShell =
        responseText.includes('id="root"') ||
        responseText.includes('Netlify Forms — Portfolio Contact');
      if (returnedStaticAppShell) {
        throw new Error(
          'Server returned static HTML instead of processing the Netlify form submission.'
        );
      }

      setStatus({
        type: 'success',
        message:
          "Thank you for reaching out! Your message has been sent successfully. I'll get back to you soon.",
      });
      setForm({
        name: '',
        email: '',
        subject: '',
        message: '',
        'bot-field': '',
      });
    } catch (error) {
      console.error('Contact form submission error:', error);
      setStatus({
        type: 'error',
        message:
          'Sorry, something went wrong while sending your message. Please try again in a moment or email me directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const hasEmail = Boolean(CONTACT_LINKS.email);
  const hasLinkedin = Boolean(CONTACT_LINKS.linkedin);
  const hasGithub = Boolean(CONTACT_LINKS.github);

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-label="Contact"
      className="relative lg:min-h-screen w-full overflow-hidden bg-[#050505] text-white flex flex-col items-center justify-start pt-0 pb-12 lg:pb-16 px-4 sm:px-6"
      style={{ perspective: '1400px' }}
    >
      {/* Background Ambient Glows (z-0 so subtle z-[2] fluid tubes remain visible behind card) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none bg-[#050505]"
      >
        <div
          className="absolute top-[12%] left-[12%] w-[480px] h-[480px] rounded-full opacity-38 blur-[140px]"
          style={{
            background:
              'radial-gradient(circle, rgba(59, 10, 107, 0.92) 0%, rgba(139, 61, 255, 0.24) 48%, transparent 78%)',
          }}
        />
        <div
          className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] rounded-full opacity-32 blur-[140px]"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 229, 255, 0.22) 0%, rgba(59, 10, 107, 0.34) 52%, transparent 80%)',
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-24"
          style={{
            background: 'linear-gradient(180deg, #050505 0%, transparent 100%)',
          }}
        />
        <div className="absolute inset-0 futuristic-grid opacity-20" />
      </div>

      {/* Compact Single Hanging Card Pendulum Rig */}
      <div className="relative z-10 w-full max-w-[490px] mx-auto flex flex-col items-center">
        {/* Top Fixed Ceiling Anchor Bracket */}
        <div
          aria-hidden="true"
          className="mt-16 sm:mt-[76px] w-6 h-2.5 rounded-b-full border-x border-b border-[#00E5FF]/55 flex items-center justify-center"
          style={{
            background:
              'linear-gradient(180deg, #1b0d30 0%, #3B0A6B 70%, #00E5FF 100%)',
            boxShadow: '0 0 14px rgba(0, 229, 255, 0.45)',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
        </div>

        {/* Swinging Container: pivots smoothly around top rope attachment (50% 0%) */}
        <div
          ref={pendulumRef}
          data-contact-pendulum="true"
          className="w-full flex flex-col items-center will-change-transform"
          style={{
            transformOrigin: '50% 0%',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* ONE Thin Vertical Rope */}
          <div
            ref={ropeRef}
            data-contact-rope="true"
            aria-hidden="true"
            className="relative z-0 w-[2px] h-[52px] sm:h-[64px] rounded-full will-change-transform"
            style={{
              background:
                'linear-gradient(180deg, #00E5FF 0%, #8B3DFF 45%, #3B0A6B 75%, #00E5FF 100%)',
              boxShadow:
                '0 0 10px rgba(0, 229, 255, 0.55), 0 0 16px rgba(59, 10, 107, 0.65)',
            }}
          />

          {/* Gravity-Drop Wrapper for the Single Compact Card */}
          <div
            ref={cardDropRef}
            data-contact-card="true"
            className="relative z-10 w-full will-change-transform"
          >
            {/* Lanyard Metallic Clasp Connecting Rope to Top-Center of Card */}
            <div
              aria-hidden="true"
              className="mx-auto -mb-2 relative z-20 w-8 h-4 rounded-t-lg rounded-b-sm border border-[#00E5FF]/60 flex items-center justify-center"
              style={{
                background:
                  'linear-gradient(180deg, rgba(0, 229, 255, 0.34) 0%, rgba(59, 10, 107, 0.88) 100%)',
                boxShadow:
                  '0 4px 12px rgba(0, 0, 0, 0.7), 0 0 14px rgba(0, 229, 255, 0.35)',
              }}
            >
              <span className="w-3 h-[3px] rounded-full bg-white/65" />
            </div>

            {/* Compact Glassmorphism Hanging Contact Card */}
            <div
              className="rounded-[22px] p-[1.5px]"
              style={{
                background:
                  'linear-gradient(135deg, #B668FF 0%, #3B0A6B 34%, #00E5FF 72%, #8B3DFF 100%)',
                boxShadow:
                  '0 24px 64px rgba(0, 0, 0, 0.82), 0 0 38px rgba(59, 10, 107, 0.42), 0 0 28px rgba(0, 229, 255, 0.16)',
              }}
            >
              <div
                className="relative w-full rounded-[21px] backdrop-blur-2xl px-5 sm:px-7 pt-6 sm:pt-7 pb-5 sm:pb-6 overflow-hidden"
                style={{
                  background:
                    'linear-gradient(155deg, rgba(22, 10, 42, 0.92) 0%, rgba(7, 7, 16, 0.94) 52%, rgba(6, 22, 34, 0.92) 100%)',
                  boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.14)',
                }}
              >
                {/* ID-card punch slot */}
                <div
                  aria-hidden="true"
                  className="mx-auto mb-3.5 w-11 h-1.5 rounded-full bg-[#050505]/90 border border-white/15"
                />

                {/* Top specular edge */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px]"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent 8%, rgba(0, 229, 255, 0.65) 50%, transparent 92%)',
                  }}
                />

                {/* Heading & Subtitle — plays once and stays permanently visible (never reset on scroll) */}
                <div className="text-center mb-4 sm:mb-5">
                  <motion.h2
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 10 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="font-display font-extrabold text-[1.6rem] sm:text-[2.05rem] leading-[1.1] tracking-[0.04em]"
                    style={{
                      backgroundImage:
                        'linear-gradient(100deg, #B668FF 0%, #8B3DFF 36%, #4BA3FF 68%, #00E5FF 100%)',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      color: 'transparent',
                      visibility: 'visible',
                      filter:
                        'drop-shadow(0 0 20px rgba(139, 61, 255, 0.32)) drop-shadow(0 0 14px rgba(0, 229, 255, 0.2))',
                    }}
                  >
                    LET&apos;S CONNECT
                  </motion.h2>
                  <motion.p
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.95, delay: 0.28, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="mt-1.5 text-[0.8rem] sm:text-[0.86rem] text-white/75 max-w-[38ch] mx-auto leading-relaxed"
                    style={{ visibility: 'visible' }}
                  >
                    Have an idea or opportunity? Let&apos;s create something amazing together.
                  </motion.p>
                </div>

                {/* Contact Form (Netlify Forms + pauses swing while any input is focused) */}
                <form
                  ref={formRef}
                  name={FORM_NAME}
                  method="POST"
                  action={FORM_ENDPOINT}
                  data-netlify="true"
                  data-netlify-honeypot="bot-field"
                  noValidate
                  onSubmit={handleSubmit}
                  onFocusCapture={handleFormFocusCapture}
                  onBlurCapture={handleFormBlurCapture}
                  className="space-y-3"
                >
                  <input type="hidden" name="form-name" value={FORM_NAME} />
                  <p className="hidden" aria-hidden="true">
                    <label>
                      Don&apos;t fill this out if you&apos;re human:{' '}
                      <input
                        name="bot-field"
                        value={form['bot-field']}
                        onChange={handleChange}
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </label>
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-white/70 mb-1"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full rounded-lg px-3.5 py-2 text-[0.84rem] text-white placeholder-white/35 bg-[#050505]/70 border border-white/15 focus:outline-none focus:border-[#00E5FF]/75 focus:shadow-[0_0_14px_rgba(0,229,255,0.2)] transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-white/70 mb-1"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full rounded-lg px-3.5 py-2 text-[0.84rem] text-white placeholder-white/35 bg-[#050505]/70 border border-white/15 focus:outline-none focus:border-[#00E5FF]/75 focus:shadow-[0_0_14px_rgba(0,229,255,0.2)] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-white/70 mb-1"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What would you like to discuss?"
                      className="w-full rounded-lg px-3.5 py-2 text-[0.84rem] text-white placeholder-white/35 bg-[#050505]/70 border border-white/15 focus:outline-none focus:border-[#00E5FF]/75 focus:shadow-[0_0_14px_rgba(0,229,255,0.2)] transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-white/70 mb-1"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      className="w-full rounded-lg px-3.5 py-2 text-[0.84rem] text-white placeholder-white/35 bg-[#050505]/70 border border-white/15 focus:outline-none focus:border-[#00E5FF]/75 focus:shadow-[0_0_14px_rgba(0,229,255,0.2)] transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    className={`btn-shimmer relative overflow-hidden w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-[0.88rem] font-semibold text-white transition-all duration-300 ${
                      isSubmitting
                        ? 'opacity-75 cursor-not-allowed'
                        : 'hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgba(139,61,255,0.45),0_0_22px_rgba(0,229,255,0.34)]'
                    }`}
                    style={{
                      background:
                        'linear-gradient(100deg, #3B0A6B 0%, #7B2CBF 38%, #00B8D4 100%)',
                      boxShadow:
                        '0 8px 22px rgba(59, 10, 107, 0.48), 0 0 16px rgba(0, 229, 255, 0.2)',
                    }}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 shrink-0 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 shrink-0" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  {status.type === 'success' && (
                    <div
                      role="status"
                      className="rounded-lg px-3.5 py-2.5 text-[0.78rem] leading-relaxed text-[#D1FAE5] bg-emerald-500/15 border border-emerald-400/40 flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                      <span>{status.message}</span>
                    </div>
                  )}

                  {status.type === 'error' && (
                    <div
                      role="alert"
                      className="rounded-lg px-3.5 py-2.5 text-[0.78rem] leading-relaxed text-rose-100 bg-rose-500/15 border border-rose-400/40 flex items-start gap-2"
                    >
                      <AlertCircle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
                      <span>{status.message}</span>
                    </div>
                  )}
                </form>

                {/* Verified Clickable Contact Links */}
                {(hasEmail || hasLinkedin || hasGithub) && (
                  <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-center gap-2.5">
                    {hasEmail && (
                      <a
                        href={`mailto:${CONTACT_LINKS.email}`}
                        className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.78rem] font-medium text-white/90 bg-white/5 border border-white/15 hover:border-[#00E5FF]/65 hover:text-[#00E5FF] transition-all duration-300 hover:-translate-y-0.5"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#00E5FF]" />
                        <span>Email</span>
                      </a>
                    )}

                    {hasLinkedin && (
                      <a
                        href={CONTACT_LINKS.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.78rem] font-medium text-white/90 bg-white/5 border border-white/15 hover:border-[#00E5FF]/65 hover:text-[#00E5FF] transition-all duration-300 hover:-translate-y-0.5"
                      >
                        <Linkedin className="w-3.5 h-3.5 text-[#00E5FF]" />
                        <span>LinkedIn</span>
                      </a>
                    )}

                    {hasGithub && (
                      <a
                        href={CONTACT_LINKS.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.78rem] font-medium text-white/90 bg-white/5 border border-[#B668FF]/40 hover:border-[#00E5FF]/70 hover:text-[#00E5FF] hover:shadow-[0_0_18px_rgba(0,229,255,0.22)] transition-all duration-300 hover:-translate-y-0.5"
                      >
                        <GithubIcon className="w-3.5 h-3.5 text-current" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
