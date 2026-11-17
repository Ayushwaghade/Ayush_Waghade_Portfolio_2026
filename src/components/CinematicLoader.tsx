import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CinematicLoaderProps {
  onComplete?: () => void;
}

export const CinematicLoader: React.FC<CinematicLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Check prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsDismissed(true);
      onComplete?.();
      return;
    }

    // Lock body scroll
    document.body.style.overflow = 'hidden';

    // Simulate fast cinematic load counter (0% -> 100% in ~850ms)
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 14) + 8;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);

        // Wait 250ms at 100%, then trigger curtain split
        setTimeout(() => {
          setIsDone(true);
          // Unlock body scroll
          document.body.style.overflow = '';
          // Remove from DOM after curtain slides open
          setTimeout(() => {
            setIsDismissed(true);
            onComplete?.();
          }, 850);
        }, 250);
      } else {
        setProgress(current);
      }
    }, 45);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  if (isDismissed) return null;

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none select-none">
      {/* Top Curtain Panel */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: isDone ? '-100%' : '0%' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="curtain-panel curtain-top"
      />

      {/* Bottom Curtain Panel */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: isDone ? '100%' : '0%' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="curtain-panel curtain-bottom"
      />

      {/* Central Counter & Monogram */}
      <AnimatePresence>
        {!isDone && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.25 } }}
            className="fixed inset-0 z-[10000] flex flex-col items-center justify-center pointer-events-auto"
          >
            <div className="text-center">
              {/* Monogram emblem */}
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl border border-accent-border bg-surface-raised flex items-center justify-center font-mono font-bold text-sm tracking-wider text-accent shadow-xl shadow-accent/15">
                AYW
              </div>

              <div className="text-[11px] font-mono tracking-widest uppercase text-text-muted mb-1.5">
                Adaptive Engine Initializing
              </div>

              <div className="text-3xl sm:text-4xl font-mono font-bold text-text-primary tracking-tight">
                {progress}%
              </div>

              {/* Progress bar */}
              <div className="w-48 h-1 bg-border rounded-full mx-auto mt-4 overflow-hidden">
                <div
                  className="h-full bg-accent transition-all duration-75 ease-out rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
