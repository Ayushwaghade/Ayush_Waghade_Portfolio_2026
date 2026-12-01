import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, Search, X, Clipboard, Terminal, RotateCcw } from 'lucide-react';
import { PERSONA_PRESETS } from '../data/personas';
import { ParsedIntent } from '../types/portfolio';

interface HeroPromptProps {
  currentQuery: string;
  intent: ParsedIntent;
  onQueryChange: (query: string, immediate?: boolean) => void;
  onSelectPersona: (personaId: string) => void;
  onReset: () => void;
  onOpenInspector: () => void;
}

export const HeroPrompt: React.FC<HeroPromptProps> = ({
  currentQuery,
  intent,
  onQueryChange,
  onSelectPersona,
  onReset,
  onOpenInspector,
}) => {
  const [inputValue, setInputValue] = useState(currentQuery);
  const [copiedNotification, setCopiedNotification] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setInputValue(currentQuery);
  }, [currentQuery]);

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
        setCopiedNotification(true);
        setTimeout(() => setCopiedNotification(false), 2000);
      }
    } catch (e) {
      inputRef.current?.focus();
    }
  };

  const hasQuery = Boolean(currentQuery.trim());
  const isCalibrated = intent.isCustomQuery && intent.confidence > 0;
  const isUnrecognized = hasQuery && intent.confidence === 0;

  return (
    <section className="pt-14 pb-10 border-b border-border text-left">
      <div className="max-w-4xl mx-auto px-6">
        {/* Availability Badge */}
        <div className="mb-3">
          <span className="text-[11px] font-mono text-text-primary font-medium bg-surface-raised border border-border px-2.5 py-1 rounded inline-block">
            B.E. IT (2023 – 2026) • Available Immediately for Full-Time Roles
          </span>
        </div>

        {/* Headline: honest, editorial, direct */}
        <h1 className="font-serif text-3xl sm:text-4xl text-text-primary font-normal tracking-tight leading-[1.2] max-w-2xl">
          Ayush Waghade — AI &amp; Full Stack Engineer building scalable web applications and backend systems.
        </h1>

        {/* Grounded description: concrete tech, zero hype words */}
        <p className="mt-4 text-base text-text-secondary leading-relaxed max-w-2xl font-sans">
          I build full-stack web platforms and backend services with Python, React, Node.js, and FastAPI.
          My work focuses on low-latency data sync, real-time collaborative editors, and applied machine learning.
          2x national hackathon winner (INNOVO 2024 &amp; 2025). B.E. in Information Technology (2023 – 2026, 8.48 CGPA).
        </p>

        {/* Recruiter Stat Strip: Instant-read quantitative proof */}
        <div className="mt-4 pt-3 border-t border-border/70 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-text-muted">
          <span><strong className="text-text-primary font-medium">2x</strong> National Champion</span>
          <span>•</span>
          <span><strong className="text-text-primary font-medium">3</strong> Internships</span>
          <span>•</span>
          <span><strong className="text-text-primary font-medium">8.48</strong> CGPA</span>
        </div>

        {/* Single primary button + text links on a 4-point grid */}
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-sans">
          <a
            href="mailto:ayushwaghade7@gmail.com"
            className="px-4 py-2 bg-text-primary text-bg font-medium rounded hover:opacity-90 transition-opacity inline-flex items-center gap-2"
          >
            <Mail className="w-4 h-4" />
            Get in touch
          </a>

          <div className="flex items-center gap-4 text-text-secondary">
            <a
              href="https://github.com/ayushwaghade"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-text-primary transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-text-muted" />
            </a>

            <a
              href="https://www.linkedin.com/in/ayush-waghade-52271517a/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-text-primary transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-text-muted" />
            </a>

            <a
              href="/Ayush_Waghade_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-text-primary transition-colors"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-text-muted" />
            </a>
          </div>
        </div>

        {/* AI Intent & Job Description Adaptation Hub */}
        <div className="mt-10 pt-6 border-t border-border">
          <div className="flex items-baseline justify-between gap-2 mb-2.5">
            <label htmlFor="ai-prompt-input" className="text-xs font-mono text-text-primary font-medium">
              Calibrate Portfolio for Your Role:
            </label>
            <span className="text-[11px] font-mono text-text-muted hidden sm:inline">
              Powered by Gemini &amp; heuristic parser
            </span>
          </div>

          {/* Search / Prompt input */}
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <div className="relative flex-1 flex items-center border border-border bg-surface rounded-md focus-within:border-text-primary transition-colors">
              <Search className="w-4 h-4 text-text-muted ml-3 flex-shrink-0" />
              <input
                id="ai-prompt-input"
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  onQueryChange(e.target.value, false);
                }}
                placeholder="Paste job description or search (e.g. 'Looking for a Python & FastAPI backend engineer')..."
                className="w-full py-2.5 pl-2.5 pr-8 bg-transparent text-xs sm:text-sm text-text-primary placeholder:text-text-muted focus:outline-hidden font-sans"
              />
              {inputValue && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-1 mr-2 text-text-muted hover:text-text-primary rounded transition-colors"
                  title="Clear input"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handlePasteClipboard}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-mono text-text-secondary bg-surface-raised border border-border rounded hover:border-border-active transition-colors flex-shrink-0"
              title="Paste from clipboard"
            >
              <Clipboard className="w-3.5 h-3.5 text-text-muted" />
              <span>{copiedNotification ? 'Pasted!' : 'Paste JD'}</span>
            </button>
          </form>

          {/* Preset Persona Chips on a 4-point spacing layout */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-mono text-text-muted mr-1">
              Role Presets:
            </span>
            {PERSONA_PRESETS.map((preset) => {
              const isSelected = isCalibrated && intent.role === preset.intent.role;
              return (
                <button
                  key={preset.id}
                  onClick={() => onSelectPersona(preset.id)}
                  className={`text-xs px-2.5 py-1 rounded transition-colors font-sans ${
                    isSelected
                      ? 'bg-text-primary text-bg font-medium'
                      : 'bg-surface-raised text-text-secondary hover:text-text-primary border border-border hover:border-border-active'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          {/* Unrecognized Input Notice */}
          {isUnrecognized && (
            <div className="mt-3.5 p-3 rounded bg-surface-raised border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="text-text-secondary font-sans">
                No engineering role or tech stack keywords detected in input. Showing default portfolio.
              </div>
              <button
                onClick={handleClear}
                className="text-text-muted hover:text-text-primary inline-flex items-center gap-1 font-mono text-[11px] self-start sm:self-auto"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Clear</span>
              </button>
            </div>
          )}

          {/* Calm Active Intent HUD */}
          {isCalibrated && (
            <div className="mt-3.5 p-3 rounded bg-surface-raised border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-mono text-text-muted text-[11px]">Calibrated for:</span>
                <span className="font-medium text-text-primary font-sans">{intent.role}</span>
                {intent.targetStack.length > 0 && (
                  <span className="text-text-muted font-mono text-[11px] hidden md:inline">
                    • {intent.targetStack.slice(0, 3).join(', ')}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 font-mono text-[11px]">
                <button
                  onClick={onOpenInspector}
                  className="text-text-secondary hover:text-text-primary inline-flex items-center gap-1 underline transition-colors"
                >
                  <Terminal className="w-3 h-3" />
                  <span>Inspect AI reasoning</span>
                </button>

                <button
                  onClick={onReset}
                  className="text-text-muted hover:text-text-primary inline-flex items-center gap-1 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset view</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
