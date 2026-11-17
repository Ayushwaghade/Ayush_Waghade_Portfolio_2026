import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Search, Clipboard, X, ArrowRight, Zap, CheckCircle2, Trophy, Cpu, Activity, GraduationCap } from 'lucide-react';
import { PERSONA_PRESETS } from '../data/personas';
import { ParsedIntent } from '../types/portfolio';

interface HeroPromptProps {
  currentQuery: string;
  intent: ParsedIntent;
  latencyMs: number;
  engine: string;
  onQueryChange: (query: string, immediate?: boolean) => void;
  onSelectPersona: (personaId: string) => void;
  onReset: () => void;
}

const getPresetStyle = (presetId: string, isActive: boolean) => {
  switch (presetId) {
    case 'ai-agents':
      return isActive
        ? 'bg-plum/20 text-plum border-plum ring-1 ring-plum font-medium shadow-sm'
        : 'glass-panel text-text-secondary border-glass-border hover:border-plum/50 hover:text-plum';
    case 'fullstack-realtime':
      return isActive
        ? 'bg-sage/20 text-sage border-sage ring-1 ring-sage font-medium shadow-sm'
        : 'glass-panel text-text-secondary border-glass-border hover:border-sage/50 hover:text-sage';
    case 'founding-engineer':
      return isActive
        ? 'bg-terracotta/20 text-terracotta border-terracotta ring-1 ring-terracotta font-medium shadow-sm'
        : 'glass-panel text-text-secondary border-glass-border hover:border-terracotta/50 hover:text-terracotta';
    case 'backend-apis':
      return isActive
        ? 'bg-honey/20 text-honey border-honey ring-1 ring-honey font-medium shadow-sm'
        : 'glass-panel text-text-secondary border-glass-border hover:border-honey/50 hover:text-honey';
    default:
      return isActive
        ? 'bg-cognac/20 text-cognac border-cognac ring-1 ring-cognac font-medium shadow-sm'
        : 'glass-panel text-text-secondary border-glass-border hover:border-cognac/50 hover:text-cognac';
  }
};

export const HeroPrompt: React.FC<HeroPromptProps> = ({
  currentQuery,
  intent,
  latencyMs,
  engine,
  onQueryChange,
  onSelectPersona,
  onReset,
}) => {
  const [inputValue, setInputValue] = useState(currentQuery);
  const [pasteNotice, setPasteNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onQueryChange(inputValue.trim(), true);
    }
  };

  const handleClear = () => {
    setInputValue('');
    onReset();
    inputRef.current?.focus();
  };

  const handlePasteClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text && text.trim()) {
        setInputValue(text.trim());
        onQueryChange(text.trim(), true);
        setPasteNotice(true);
        setTimeout(() => setPasteNotice(false), 2400);
      }
    } catch (err) {
      // In case clipboard permission is denied, focus input
      inputRef.current?.focus();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: 'transform, opacity' }}
      className="relative pt-12 pb-10 sm:pt-16 sm:pb-12 text-center max-w-4xl mx-auto px-4"
    >
      {/* Overline badge with bold glass: Persona & Live Status */}
      <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full glass-panel text-xs text-text-muted mb-6 shadow-sm">
        <span className="flex h-2 w-2 rounded-full bg-sage animate-pulse" />
        <span className="font-mono text-[11px] uppercase tracking-wider text-text-primary font-semibold">
          AYUSH WAGHADE
        </span>
        <span className="text-border-active">•</span>
        <span className="font-mono text-[11px] uppercase tracking-wider text-cognac font-medium">
          FULL STACK & AI SYSTEMS ENGINEER
        </span>
        <span className="text-border-active hidden sm:inline">•</span>
        <span className="text-sage text-[11px] font-mono hidden sm:inline font-semibold">
          AVAILABLE IMMEDIATELY (FULL-TIME)
        </span>
      </div>

      {/* Refined & Understated Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="text-xl sm:text-2xl md:text-3xl font-heading font-medium tracking-tight text-text-primary mb-3.5 leading-snug"
      >
        Building Intelligent Agents & Distributed Real-Time Systems
      </motion.h1>

      <p className="text-sm sm:text-base text-text-secondary max-w-2xl mx-auto mb-6 font-normal leading-relaxed">
        Full Stack Developer specializing in{' '}
        <span className="text-text-primary font-medium">Python, FastAPI, React, Node.js, Gemini AI, FAISS</span>, and{' '}
        <span className="text-text-primary font-medium">WebSockets</span>. 2x National Hackathon Champion engineering low-latency autonomous pipelines and scalable collaborative apps.
      </p>

      {/* Proof-of-Work Badges (Instant Credibility Above the Fold) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-3xl mx-auto mb-8">
        <div className="glass-panel p-2.5 rounded-xl text-left border-glass-border hover:border-cognac/40 transition-colors">
          <div className="flex items-center gap-1.5 text-cognac text-xs font-semibold mb-0.5">
            <Trophy className="w-3.5 h-3.5" />
            <span>2x Champion</span>
          </div>
          <p className="text-[11px] text-text-muted leading-tight">National Hackathons (INNOVO 2024 & 2025)</p>
        </div>

        <div className="glass-panel p-2.5 rounded-xl text-left border-glass-border hover:border-sage/40 transition-colors">
          <div className="flex items-center gap-1.5 text-sage text-xs font-semibold mb-0.5">
            <Cpu className="w-3.5 h-3.5" />
            <span>AI Pipelines</span>
          </div>
          <p className="text-[11px] text-text-muted leading-tight">KLAUSE: 10-Intent Agent + FAISS Vector Recall</p>
        </div>

        <div className="glass-panel p-2.5 rounded-xl text-left border-glass-border hover:border-honey/40 transition-colors">
          <div className="flex items-center gap-1.5 text-honey text-xs font-semibold mb-0.5">
            <Activity className="w-3.5 h-3.5" />
            <span>Sub-50ms Sync</span>
          </div>
          <p className="text-[11px] text-text-muted leading-tight">CodeInterview: Live Collaborative IDE</p>
        </div>

        <div className="glass-panel p-2.5 rounded-xl text-left border-glass-border hover:border-terracotta/40 transition-colors">
          <div className="flex items-center gap-1.5 text-terracotta text-xs font-semibold mb-0.5">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>8.48 CGPA</span>
          </div>
          <p className="text-[11px] text-text-muted leading-tight">B.E. IT Graduate • Immediate Joiner</p>
        </div>
      </div>

      {/* Adaptive Re-ranking Prompt with Clear Recruiter Framing */}
      <div className="text-[11px] font-mono uppercase tracking-wider text-text-muted mb-2.5 flex items-center justify-center gap-2">
        <span>Adaptive Portfolio Engine</span>
        <span className="text-border-active">•</span>
        <span className="text-cognac font-medium">Re-rank projects for your role in &lt;20ms</span>
      </div>

      {/* Flagship Input Form with Bold Frosted Glass */}
      <div className="relative max-w-2xl mx-auto mb-6">
        <form onSubmit={handleSubmit} className="relative group">
          <div className="relative flex items-center glass-panel-elevated rounded-2xl p-2 sm:p-2.5 transition-all focus-within:border-cognac/80 focus-within:shadow-[0_0_0_2px_rgba(158,94,56,0.25)]">
            <div className="pl-3 pr-2 text-cognac">
              <Search className="w-5 h-5" />
            </div>

            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => {
                const val = e.target.value;
                setInputValue(val);
                // Real-time debounced trigger (client updates in 0ms, backend debounced 700ms)
                if (val.length > 2) {
                  onQueryChange(val, false);
                } else if (val.length === 0) {
                  onReset();
                }
              }}
              placeholder="e.g. Founding AI engineer with Python & Gemini, or Senior React/Node builder..."
              className="w-full bg-transparent text-sm sm:text-base text-text-primary placeholder:text-text-muted focus:outline-none py-2 font-body"
            />

            <div className="flex items-center gap-1.5 pr-1">
              {inputValue && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-1.5 text-text-muted hover:text-text-primary rounded-lg hover:bg-surface-raised transition-colors"
                  title="Clear input"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={handlePasteClipboard}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-text-secondary bg-surface-raised/80 hover:bg-surface-overlay hover:text-text-primary border border-border/80 rounded-xl transition-all shadow-sm"
                title="Paste job description from clipboard"
              >
                <Clipboard className="w-3.5 h-3.5 text-cognac" />
                <span>Paste JD</span>
              </button>

              <button
                type="submit"
                className="flex items-center justify-center p-2.5 rounded-xl bg-cognac hover:opacity-90 text-white font-medium transition-all shadow-sm"
                title="Execute adaptive reorganization"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </form>

        {pasteNotice && (
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-1.5 text-xs text-sage font-mono">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Pasted & adapted successfully</span>
          </div>
        )}
      </div>

      {/* 1-Click Persona Chips (Zero-Friction Recruiter Presets with Rich Chromatic Accents) */}
      <div className="pt-2">
        <div className="text-[11px] font-mono uppercase tracking-wider text-text-muted mb-2.5 flex items-center justify-center gap-2">
          <span>Explore recruiter presets</span>
          <span className="text-border-active">/</span>
          <span className="text-cognac font-medium">1-click</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto">
          {PERSONA_PRESETS.map((preset) => {
            const isActive = currentQuery === preset.query;
            const style = getPresetStyle(preset.id, isActive);
            return (
              <motion.button
                key={preset.id}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setInputValue(preset.query);
                  onSelectPersona(preset.id);
                }}
                className={`text-xs px-3.5 py-1.5 rounded-xl border transition-all flex items-center gap-1.5 ${style}`}
              >
                <span>{preset.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Performance Bar */}
      {intent.isCustomQuery && (
        <div className="mt-8 inline-flex items-center gap-3 px-4 py-1.5 rounded-full glass-panel text-xs text-text-secondary font-mono animate-fade-in shadow-sm">
          <span className="flex items-center gap-1 text-honey font-mono font-medium">
            <Zap className="w-3 h-3 text-honey" />
            <span>{latencyMs}ms latency</span>
          </span>
          <span className="text-border-active">•</span>
          <span className="text-text-muted">
            Confidence: <span className="text-sage font-medium">{Math.round(intent.confidence * 100)}%</span>
          </span>
          <span className="text-border-active">•</span>
          <span className="text-text-muted">Tone: {intent.tone}</span>
        </div>
      )}
    </motion.div>
  );
};
