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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
      <div className="border border-border bg-surface rounded-md w-full max-w-2xl max-h-[85vh] flex flex-col shadow-xl overflow-hidden font-mono text-xs">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-surface-raised border-b border-border">
          <div className="flex items-center gap-2 text-text-primary font-medium">
            <Terminal className="w-4 h-4 text-text-secondary" />
            <span>AI Intent Inspector</span>
            <span className="text-[11px] text-text-muted">v2.0</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] text-text-muted bg-surface px-2 py-0.5 rounded border border-border">
              {latencyMs}ms
            </span>
            <button
              onClick={onClose}
              className="p-1 text-text-muted hover:text-text-primary rounded transition-colors"
              title="Close inspector"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Content */}
        <div className="p-5 overflow-y-auto space-y-4 text-text-secondary">
          {/* Engine & Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div className="p-2.5 rounded bg-surface-raised border border-border">
              <div className="text-[10px] text-text-muted uppercase mb-0.5 flex items-center gap-1">
                <Cpu className="w-3 h-3 text-text-muted" />
                <span>Engine</span>
              </div>
              <div className="font-medium text-text-primary truncate">{engine}</div>
            </div>

            <div className="p-2.5 rounded bg-surface-raised border border-border">
              <div className="text-[10px] text-text-muted uppercase mb-0.5 flex items-center gap-1">
                <Zap className="w-3 h-3 text-text-muted" />
                <span>Latency</span>
              </div>
              <div className="font-medium text-text-primary">{latencyMs} ms</div>
            </div>

            <div className="p-2.5 rounded bg-surface-raised border border-border">
              <div className="text-[10px] text-text-muted uppercase mb-0.5 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-text-muted" />
                <span>Confidence</span>
              </div>
              <div className="font-medium text-text-primary">
                {Math.round(intent.confidence * 100)}%
              </div>
            </div>
          </div>

          {/* Parsed Role Specification */}
          <div className="p-3 rounded bg-surface-raised border border-border space-y-2">
            <div className="text-[11px] text-text-primary font-medium flex items-center justify-between">
              <span>Target Role: {intent.role}</span>
              <span className="text-text-muted text-[10px]">Seniority: {intent.seniority}</span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              {intent.intentSummary}
            </p>

            <div className="pt-2 border-t border-border/60">
              <div className="text-[10px] text-text-muted uppercase mb-1.5">Detected Target Stack:</div>
              <div className="flex flex-wrap gap-1">
                {intent.targetStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] px-1.5 py-0.5 rounded bg-surface text-text-primary border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Project Relevance Scores */}
          <div>
            <div className="text-[11px] text-text-muted uppercase mb-2">
              Project Ranking Scores
            </div>
            <div className="space-y-1.5">
              {scores.map((s, idx) => (
                <div
                  key={s.projectId}
                  className="flex items-center justify-between p-2 rounded bg-surface-raised border border-border text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-text-muted">0{idx + 1}.</span>
                    <span className="font-medium text-text-primary capitalize">{s.projectId}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-text-muted truncate max-w-[200px]">
                      {s.matchReasons[0] || 'Domain match'}
                    </span>
                    <span className="font-medium text-text-primary">
                      {s.score}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Raw Structured JSON */}
          <div>
            <div className="text-[11px] text-text-muted uppercase mb-1.5">
              Structured JSON Payload
            </div>
            <pre className="p-3 rounded bg-surface-raised border border-border text-[11px] overflow-x-auto text-text-primary leading-relaxed">
              {JSON.stringify(intent, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
