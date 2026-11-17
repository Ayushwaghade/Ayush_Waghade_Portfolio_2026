import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw } from 'lucide-react';
import { PERSONA_PRESETS } from '../data/personas';
import { ParsedIntent } from '../types/portfolio';

interface FloatingPersonaBarProps {
  currentQuery: string;
  intent: ParsedIntent;
  onSelectPersona: (personaId: string) => void;
  onReset: () => void;
}

const getDockPresetStyle = (presetId: string, isActive: boolean) => {
  switch (presetId) {
    case 'ai-agents':
      return isActive
        ? 'bg-plum/20 text-plum border border-plum font-semibold ring-1 ring-plum'
        : 'bg-surface-raised/60 hover:bg-surface-overlay text-text-secondary border border-border/80 hover:text-plum hover:border-plum/40';
    case 'fullstack-realtime':
      return isActive
        ? 'bg-sage/20 text-sage border border-sage font-semibold ring-1 ring-sage'
        : 'bg-surface-raised/60 hover:bg-surface-overlay text-text-secondary border border-border/80 hover:text-sage hover:border-sage/40';
    case 'founding-engineer':
      return isActive
        ? 'bg-terracotta/20 text-terracotta border border-terracotta font-semibold ring-1 ring-terracotta'
        : 'bg-surface-raised/60 hover:bg-surface-overlay text-text-secondary border border-border/80 hover:text-terracotta hover:border-terracotta/40';
    case 'backend-apis':
      return isActive
        ? 'bg-honey/20 text-honey border border-honey font-semibold ring-1 ring-honey'
        : 'bg-surface-raised/60 hover:bg-surface-overlay text-text-secondary border border-border/80 hover:text-honey hover:border-honey/40';
    default:
      return isActive
        ? 'bg-cognac/20 text-cognac border border-cognac font-semibold ring-1 ring-cognac'
        : 'bg-surface-raised/60 hover:bg-surface-overlay text-text-secondary border border-border/80 hover:text-cognac hover:border-cognac/40';
  }
};

export const FloatingPersonaBar: React.FC<FloatingPersonaBarProps> = ({
  currentQuery,
  intent,
  onSelectPersona,
  onReset,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled down past the hero (e.g. 380px)
      if (window.scrollY > 380) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 90, damping: 12, mass: 0.8 }}
          style={{ willChange: 'transform, opacity' }}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 max-w-xl w-[92%] sm:w-auto pointer-events-auto"
        >
          <div className="glass-dock rounded-2xl p-1.5 sm:p-2 border border-border/80 shadow-2xl flex items-center justify-between sm:justify-center gap-1.5 overflow-x-auto text-xs font-mono">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2 text-[11px] text-cognac font-medium border-r border-border/70 mr-1 flex-shrink-0">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Lens:</span>
            </span>

            <div className="flex items-center gap-1 overflow-x-auto py-0.5">
              {PERSONA_PRESETS.map((preset) => {
                const isActive = currentQuery === preset.query;
                const style = getDockPresetStyle(preset.id, isActive);
                return (
                  <button
                    key={preset.id}
                    onClick={() => onSelectPersona(preset.id)}
                    className={`px-3 py-1.5 rounded-xl transition-all whitespace-nowrap text-[11px] flex items-center gap-1 ${style}`}
                  >
                    <span>{preset.label.split(' ')[0]}</span>
                    <span>{preset.label.split(' ').slice(1, 3).join(' ')}</span>
                  </button>
                );
              })}
            </div>

            {intent.isCustomQuery && (
              <button
                onClick={onReset}
                className="p-1.5 text-text-muted hover:text-text-primary rounded-lg hover:bg-surface-raised border-l border-border/70 ml-1 flex-shrink-0 transition-colors"
                title="Reset to default showcase view"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
