import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, X, Sparkles } from 'lucide-react';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#050505]/78 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl glass-panel border-glow-frame p-6 sm:p-7 text-center"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-[#00E5FF]/60 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="mx-auto mb-4 w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-[#3B0A6B] to-[#00E5FF]/25 border border-[#00E5FF]/40 shadow-[0_0_24px_rgba(0,229,255,0.25)]">
              <FileText className="w-7 h-7 text-[#00E5FF]" />
            </div>

            <h3
              id="resume-modal-title"
              className="font-display text-xl font-bold text-white"
            >
              Resume Coming Soon
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-white/70">
              Shankari&apos;s latest resume PDF hasn&apos;t been attached to this
              homepage preview yet. Once you add your file at{' '}
              <code className="px-1.5 py-0.5 rounded bg-white/10 text-[#00E5FF] text-xs">
                public/resume.pdf
              </code>
              , this button will download it directly.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#5B1A9E] via-[#7B2FF7] to-[#00C4E8] hover:shadow-[0_0_24px_rgba(0,229,255,0.4)] transition-shadow"
            >
              <Sparkles className="w-4 h-4" />
              <span>Got it</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
