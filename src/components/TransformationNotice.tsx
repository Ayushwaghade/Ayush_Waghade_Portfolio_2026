import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, RotateCcw, TrendingUp } from 'lucide-react';
import { ParsedIntent, Project } from '../types/portfolio';

interface TransformationNoticeProps {
  intent: ParsedIntent;
  latencyMs: number;
  engine: string;
  topProject?: Project;
  onReset: () => void;
}

export const TransformationNotice: React.FC<TransformationNoticeProps> = ({
  intent,
  latencyMs,
  topProject,
  onReset,
}) => {
  if (!intent.isCustomQuery) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{ willChange: 'transform, opacity' }}
        className="mb-6 flex items-center justify-between px-4 py-2.5 rounded-xl glass-panel text-xs text-text-muted font-mono"
      >
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cognac" />
          <span>Default showcase view • Select any recruiter preset or type above to adapt live</span>
        </div>
        <span className="hidden sm:inline text-text-muted">Layout engine active</span>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.1, margin: "-30px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: 'transform, opacity' }}
      className="mb-8 p-4 sm:p-5 rounded-2xl glass-panel-elevated border border-cognac/35 shadow-lg relative overflow-hidden"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-cognac/10 text-cognac border border-cognac/30">
              <Sparkles className="w-3.5 h-3.5 text-cognac" />
              Live Layout Re-Ranking Completed
            </span>
            <span className="text-xs font-mono text-honey flex items-center gap-1">
              <Zap className="w-3 h-3" />
              {latencyMs}ms latency
            </span>
          </div>

          <div className="text-base sm:text-lg font-heading font-semibold text-text-primary flex items-center gap-2">
            <span>Optimized for:</span>
            <span className="text-cognac underline decoration-cognac/40 underline-offset-4">
              {intent.role}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-text-secondary mt-1 max-w-xl">
            {topProject ? (
              <span className="flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-sage flex-shrink-0" />
                <span>
                  <strong className="text-text-primary">{topProject.title}</strong> automatically ranked as <strong className="text-cognac">#1 Top Match</strong>.
                </span>
              </span>
            ) : (
              'Projects re-sorted according to stack overlap and domain relevance.'
            )}
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <div className="hidden sm:flex flex-col text-right text-[11px] font-mono text-text-muted">
            <span>Tone: {intent.tone}</span>
            <span className="text-cognac">{intent.companyStage}</span>
          </div>

          <button
            onClick={onReset}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-text-secondary hover:text-text-primary bg-surface-raised/80 hover:bg-surface-overlay border border-border/80 rounded-xl transition-all shadow-sm"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset View</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
