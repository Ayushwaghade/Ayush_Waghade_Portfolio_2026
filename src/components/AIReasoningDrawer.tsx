import React from 'react';
import { Terminal, X, Cpu, Zap, ShieldCheck } from 'lucide-react';
import { ParsedIntent, ProjectScore } from '../types/portfolio';

interface AIReasoningDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  intent: ParsedIntent;
  scores: ProjectScore[];
  latencyMs: number;
  engine: string;
}

export const AIReasoningDrawer: React.FC<AIReasoningDrawerProps> = ({
  isOpen,
  onClose,
  intent,
  scores,
  latencyMs,
  engine,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="glass-panel-elevated border border-border/80 rounded-2xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden font-mono text-xs">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-surface-raised/80 border-b border-border/80">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <div className="flex items-center gap-2 text-text-primary font-semibold font-mono">
              <Terminal className="w-4 h-4 text-cognac" />
              <span>ai-intent-inspector v2.0.0</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] text-cognac bg-cognac/10 px-2.5 py-0.5 rounded-md border border-cognac/30 font-medium">
              {latencyMs}ms response
            </span>
            <button
              onClick={onClose}
              className="p-1 text-text-muted hover:text-text-primary rounded-lg hover:bg-surface-raised transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Body */}
        <div className="p-5 overflow-y-auto space-y-5 text-text-secondary">
          {/* Status summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-surface-raised/60 backdrop-blur-sm p-3 rounded-xl border border-border/70">
              <div className="text-[10px] uppercase text-text-muted mb-1 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-cognac" />
                <span>Execution Engine</span>
              </div>
              <div className="font-semibold text-text-primary">{engine}</div>
            </div>

            <div className="bg-surface-raised/60 backdrop-blur-sm p-3 rounded-xl border border-border/70">
              <div className="text-[10px] uppercase text-text-muted mb-1 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-honey" />
                <span>Total Latency</span>
              </div>
              <div className="font-semibold text-text-primary">{latencyMs} ms</div>
            </div>

            <div className="bg-surface-raised/60 backdrop-blur-sm p-3 rounded-xl border border-border/70">
              <div className="text-[10px] uppercase text-text-muted mb-1 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-sage" />
                <span>Confidence Score</span>
              </div>
              <div className="font-semibold text-sage font-medium">
                {Math.round(intent.confidence * 100)}%
              </div>
            </div>
          </div>

          {/* Raw Recruiter Input */}
          <div>
            <div className="text-[11px] uppercase text-text-muted mb-1.5 font-semibold">
              // Source Query / Recruiter Input
            </div>
            <div className="bg-surface-raised/60 backdrop-blur-sm p-3 rounded-xl border border-border/70 text-text-primary font-mono text-[11px] leading-relaxed break-words">
              {intent.sourceText || 'Default profile state (no custom query entered)'}
            </div>
          </div>

          {/* Parsed JSON Profile */}
          <div>
            <div className="text-[11px] uppercase text-text-muted mb-1.5 font-semibold flex items-center justify-between">
              <span>// Structured Intent Profile JSON</span>
              <span className="text-[10px] text-cognac font-medium">Schema Verified</span>
            </div>
            <pre className="bg-surface-raised/60 backdrop-blur-sm p-3.5 rounded-xl border border-border/70 text-text-code font-mono text-[11px] overflow-x-auto leading-relaxed">
              {JSON.stringify(
                {
                  role: intent.role,
                  seniority: intent.seniority,
                  companyStage: intent.companyStage,
                  tone: intent.tone,
                  targetStack: intent.targetStack,
                  keyFocus: intent.keyFocus,
                  confidence: intent.confidence,
                  isCustomQuery: intent.isCustomQuery,
                },
                null,
                2
              )}
            </pre>
          </div>

          {/* Project Relevance Scoring Breakdown */}
          <div>
            <div className="text-[11px] uppercase text-text-muted mb-1.5 font-semibold">
              // Project Scoring & Dynamic Ranking Metrics
            </div>
            <div className="space-y-2">
              {scores.map((s) => (
                <div
                  key={s.projectId}
                  className="bg-surface-raised/60 backdrop-blur-sm p-3 rounded-xl border border-border/70 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-semibold text-text-primary uppercase tracking-wider">
                      {s.projectId}
                    </div>
                    <div className="text-[11px] text-text-muted mt-0.5">
                      {s.matchReasons.join(' • ')}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-xs font-semibold text-cognac bg-cognac/10 border border-cognac/30 px-2 py-0.5 rounded-md">
                      {s.score}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
