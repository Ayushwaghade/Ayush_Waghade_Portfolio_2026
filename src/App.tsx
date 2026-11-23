import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { portfolioData } from './data/portfolioData';
import { PERSONA_PRESETS } from './data/personas';
import { ParsedIntent, ProjectScore } from './types/portfolio';
import {
  scoreProjects,
  parseIntentClientSide,
  serializeQueryToUrl,
  readQueryFromUrl,
} from './lib/adaptiveEngine';
import { parseIntent } from './lib/api';

import { Header } from './components/Header';
import { HeroPrompt } from './components/HeroPrompt';
import { SystemArchitectureInspector } from './components/SystemArchitectureInspector';
import { ProjectsGrid } from './components/ProjectsGrid';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ExperienceSection } from './components/ExperienceSection';
import { AchievementsSection } from './components/AchievementsSection';
import { DynamicCTA } from './components/DynamicCTA';
import { AIReasoningDrawer } from './components/AIReasoningDrawer';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

export function App() {
  const [query, setQuery] = useState('');
  const [latencyMs, setLatencyMs] = useState(12);
  const [engine, setEngine] = useState<string>('Client-Side Instant Heuristic');
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'fullstack' | 'ai-ml'>('all');

  // Grounded default intent profile
  const defaultIntent: ParsedIntent = useMemo(
    () => ({
      role: 'Full Stack & Machine Learning Engineer',
      seniority: 'Mid',
      companyStage: 'Growth / Scaleup',
      tone: 'systematic & technical',
      targetStack: ['React', 'Node.js', 'Python', 'FastAPI', 'Gemini AI', 'WebSockets'],
      keyFocus: ['Full-Stack Architecture', 'AI & Intent Pipelines', 'Real-Time WebSockets'],
      intentSummary: 'Engineered full-stack applications, real-time collaboration engines, and machine learning pipelines.',
      confidence: 1.0,
      isCustomQuery: false,
    }),
    []
  );

  const [intent, setIntent] = useState<ParsedIntent>(defaultIntent);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Compute live project scores based on current intent
  const projectScores: ProjectScore[] = useMemo(() => {
    return scoreProjects(portfolioData.projects, intent);
  }, [intent]);

  // Inertial smooth scroll via Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      infinite: false,
    });

    (window as any).lenis = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Smoothly handle hash link jumps
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;
      const href = target.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        const targetElement = document.querySelector(href);
        if (targetElement) {
          e.preventDefault();
          lenis.scrollTo(targetElement as HTMLElement, {
            offset: -60,
            duration: 1.0,
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
      delete (window as any).lenis;
    };
  }, []);

  // Backend intent parsing call with fallback
  const fetchBackendIntent = useCallback(async (targetQuery: string) => {
    if (!targetQuery.trim()) return;
    try {
      const response = await parseIntent(targetQuery);
      setIntent(response.intent);
      setLatencyMs(response.latencyMs);
      setEngine(response.engine);
    } catch (err) {
      // Fallback already handled inside parseIntent
    }
  }, []);

  // Handle query input changes with instant heuristic + debounced backend query
  const handleQueryChange = useCallback(
    (newQuery: string, immediate: boolean = false) => {
      setQuery(newQuery);
      serializeQueryToUrl(newQuery);

      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }

      if (!newQuery.trim()) {
        setIntent(defaultIntent);
        setLatencyMs(2);
        setEngine('Default Profile');
        return;
      }

      // Instant client-side score update (<5ms)
      const instantIntent = parseIntentClientSide(newQuery);
      setIntent(instantIntent);
      setLatencyMs(3);
      setEngine('Client-Side Instant Heuristic');

      if (immediate) {
        fetchBackendIntent(newQuery);
      } else {
        debounceTimerRef.current = setTimeout(() => {
          fetchBackendIntent(newQuery);
        }, 700);
      }
    },
    [defaultIntent, fetchBackendIntent]
  );

  // Handle 1-click persona selection
  const handleSelectPersona = useCallback(
    (personaId: string) => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
      const preset = PERSONA_PRESETS.find((p) => p.id === personaId);
      if (!preset) return;

      setQuery(preset.query);
      serializeQueryToUrl(preset.query);
      setIntent({ ...preset.intent, isCustomQuery: true });
      setLatencyMs(4);
      setEngine('Preset Edge Intent');
    },
    []
  );

  // Reset to default state
  const handleReset = useCallback(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    setQuery('');
    serializeQueryToUrl('');
    setIntent(defaultIntent);
    setLatencyMs(2);
    setEngine('Default Profile');
  }, [defaultIntent]);

  // Check URL on load
  useEffect(() => {
    const urlQuery = readQueryFromUrl();
    if (urlQuery) {
      handleQueryChange(urlQuery, true);
    }
  }, [handleQueryChange]);

  return (
    <div className="min-h-screen bg-bg text-text-primary selection:bg-text-primary selection:text-bg font-sans transition-colors antialiased">
      {/* 1. Header: Clean, minimalist, editorial */}
      <Header />

      <main>
        {/* 2. Hero: Direct, honest headline, prompt search & role presets for calibration */}
        <HeroPrompt
          currentQuery={query}
          intent={intent}
          onQueryChange={handleQueryChange}
          onSelectPersona={handleSelectPersona}
          onReset={handleReset}
          onOpenInspector={() => setIsInspectorOpen(true)}
        />

        {/* 3. Give it one thing worth looking at: Interactive System Architecture Explorer */}
        <SystemArchitectureInspector />

        {/* 4. Selected Work: Dynamic project re-ranking based on role intent, zero scroll hijacking */}
        <ProjectsGrid
          projects={portfolioData.projects}
          scores={projectScores}
          intent={intent}
          filter={filter}
        />

        {/* 5. Technical Stack: Highlights skills tailored to parsed role */}
        <SkillsMatrix categories={portfolioData.skills} intent={intent} />

        {/* 6. Work Experience: Clean timeline, honest bullets, highlights matching domain */}
        <ExperienceSection experience={portfolioData.experience} intent={intent} />

        {/* 7. Competitive Hackathons & Education */}
        <AchievementsSection
          achievements={portfolioData.achievements}
          certifications={portfolioData.certifications}
          education={portfolioData.education}
        />

        {/* 8. Contact: One clear CTA + direct details */}
        <DynamicCTA
          email={portfolioData.email}
          phone={portfolioData.phone}
          intent={intent}
        />
      </main>

      {/* 9. Minimalist Footer */}
      <footer className="border-t border-border py-8 text-xs text-text-muted font-mono">
        <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            © {new Date().getFullYear()} Ayush Waghade • Software Engineer
          </div>
          <div className="flex items-center gap-3">
            <span>Nagpur, Maharashtra, India</span>
            <span>•</span>
            <button
              onClick={() => setIsInspectorOpen(true)}
              className="text-text-secondary hover:text-text-primary underline cursor-pointer"
            >
              Inspect AI Reasoning ({latencyMs}ms)
            </button>
          </div>
        </div>
      </footer>

      {/* AI Intent & Reasoning Drawer */}
      <AIReasoningDrawer
        isOpen={isInspectorOpen}
        onClose={() => setIsInspectorOpen(false)}
        intent={intent}
        scores={projectScores}
        latencyMs={latencyMs}
        engine={engine}
      />
    </div>
  );
}

export default App;
