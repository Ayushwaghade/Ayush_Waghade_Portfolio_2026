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
import { BioSection } from './components/BioSection';
import { ProjectsGrid } from './components/ProjectsGrid';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ExperienceSection } from './components/ExperienceSection';
import { AchievementsSection } from './components/AchievementsSection';
import { DynamicCTA } from './components/DynamicCTA';
import { AIReasoningDrawer } from './components/AIReasoningDrawer';
import { CinematicLoader } from './components/CinematicLoader';
import { LivingAuroraCanvas } from './components/LivingAuroraCanvas';
import { Terminal, Sparkles } from 'lucide-react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

export function App() {
  const [query, setQuery] = useState('');
  const [latencyMs, setLatencyMs] = useState(12);
  const [engine, setEngine] = useState<string>('Client-Side Instant Heuristic');
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);

  // Initial default intent (General Full Stack & Machine Learning)
  const defaultIntent: ParsedIntent = useMemo(
    () => ({
      role: 'Full Stack & Machine Learning Engineer',
      seniority: 'Mid',
      companyStage: 'Growth / Scaleup',
      tone: 'systematic & technical',
      targetStack: ['React', 'Node.js', 'Python', 'FastAPI', 'Gemini AI', 'WebSockets'],
      keyFocus: ['Full-Stack MERN Architecture', 'AI & Intent Pipelines', 'Real-Time WebSockets'],
      intentSummary: 'Default profile showcasing end-to-end full stack and machine learning projects.',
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

  // Buttery-smooth inertial scroll across the entire website via Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // luxury exponential ease-out
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.92,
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

    // Smoothly intercept in-page hash links with Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;
      const href = target.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        const targetElement = document.querySelector(href);
        if (targetElement) {
          e.preventDefault();
          lenis.scrollTo(targetElement as HTMLElement, {
            offset: -76,
            duration: 1.2,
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

  // Smoothly scroll user down to the dynamic transformation hub (starts at Executive Summary & Bio)
  const scrollToResults = useCallback(() => {
    setTimeout(() => {
      const el = document.getElementById('transformation-hub');
      if (el) {
        if ((window as any).lenis) {
          (window as any).lenis.scrollTo(el, { offset: -76, duration: 1.2 });
        } else {
          const navHeight = 76;
          const elementPosition = el.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - navHeight;
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth',
          });
        }
      }
    }, 80);
  }, []);

  // Network call to backend AI API
  const fetchBackendIntent = useCallback(async (targetQuery: string) => {
    if (!targetQuery.trim()) return;
    try {
      const response = await parseIntent(targetQuery);
      setIntent(response.intent);
      setLatencyMs(response.latencyMs);
      setEngine(response.engine);
    } catch (err) {
      // Graceful fallback already handled by parseIntent
    }
  }, []);

  // Handle query input changes with instant UI updates + debounced backend calls
  const handleQueryChange = useCallback(
    (newQuery: string, immediate: boolean = false) => {
      setQuery(newQuery);
      serializeQueryToUrl(newQuery);

      // Cancel any pending debounced backend call
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }

      if (!newQuery.trim()) {
        setIntent(defaultIntent);
        setLatencyMs(2);
        setEngine('Default Profile Cache');
        return;
      }

      // 1. Instant client-side score update (<5ms) — Zero network calls, zero quota used
      const instantIntent = parseIntentClientSide(newQuery);
      setIntent(instantIntent);
      setLatencyMs(3);
      setEngine('Client-Side Instant Heuristic');

      // 2. Only query Gemini backend after user stops typing (700ms) or on Enter/Paste (immediate)
      if (immediate) {
        fetchBackendIntent(newQuery);
        scrollToResults();
      } else {
        debounceTimerRef.current = setTimeout(() => {
          fetchBackendIntent(newQuery);
        }, 700);
      }
    },
    [defaultIntent, fetchBackendIntent, scrollToResults]
  );

  // Handle 1-click persona preset selection (zero backend calls required + auto-scroll)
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
      setEngine('Pre-Compiled Edge Vector Cache (0ms)');
      scrollToResults();
    },
    [scrollToResults]
  );

  // Reset to default portfolio state
  const handleReset = useCallback(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    setQuery('');
    serializeQueryToUrl('');
    setIntent(defaultIntent);
    setLatencyMs(2);
    setEngine('Default Profile Cache');
  }, [defaultIntent]);

  // Check URL on initial load for shared state (e.g. ?q=ai-engineer)
  useEffect(() => {
    const urlQuery = readQueryFromUrl();
    if (urlQuery) {
      handleQueryChange(urlQuery, true);
    }
  }, [handleQueryChange]);

  return (
    <div className="min-h-screen bg-bg text-text-primary selection:bg-accent-bg selection:text-accent relative font-body">
      {/* 1. Cinematic Dual-Curtain Initial Reveal */}
      <CinematicLoader />

      {/* Interactive Living Aurora & Neural Constellation Canvas */}
      <LivingAuroraCanvas />

      {/* Main Header */}
      <Header
        intent={intent}
        latencyMs={latencyMs}
        engine={engine}
        onReset={handleReset}
        onToggleInspector={() => setIsInspectorOpen((prev) => !prev)}
        isInspectorOpen={isInspectorOpen}
      />

      <main className="relative z-10 pb-20">
        {/* Hero with Prompt Input & Persona Chips */}
        <HeroPrompt
          currentQuery={query}
          intent={intent}
          latencyMs={latencyMs}
          engine={engine}
          onQueryChange={handleQueryChange}
          onSelectPersona={handleSelectPersona}
          onReset={handleReset}
        />

        {/* Dynamic Bio Section (Re-framed around recruiter query) */}
        <BioSection profile={portfolioData} intent={intent} />

        {/* Projects Grid (Framer Motion Physics Re-ranking + Transformation Notice HUD) */}
        <ProjectsGrid
          projects={portfolioData.projects}
          scores={projectScores}
          intent={intent}
          latencyMs={latencyMs}
          engine={engine}
          onReset={handleReset}
        />

        {/* Adaptive Skills Matrix */}
        <SkillsMatrix categories={portfolioData.skills} intent={intent} />

        {/* Hands-on Work Experience */}
        <ExperienceSection experience={portfolioData.experience} intent={intent} />

        {/* Competitive Proof: Hackathons & Certifications */}
        <AchievementsSection
          achievements={portfolioData.achievements}
          certifications={portfolioData.certifications}
          education={portfolioData.education}
        />

        {/* Context-Aware Closing & CTA */}
        <DynamicCTA
          intent={intent}
          email={portfolioData.email}
          phone={portfolioData.phone}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-border/70 bg-surface/80 backdrop-blur-md py-8 text-center text-xs text-text-muted font-mono relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            © {new Date().getFullYear()} Ayush Waghade • Engineered with Vite, React & Framer Motion
          </div>
          <div className="flex items-center gap-3 text-text-muted">
            <span>Adaptive Intent Re-ranking</span>
            <span>•</span>
            <button
              onClick={() => setIsInspectorOpen(true)}
              className="text-cognac hover:underline flex items-center gap-1 font-medium"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Inspect AI</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Inspector Trigger Button (Bottom Right) */}
      <button
        onClick={() => setIsInspectorOpen(true)}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 px-3.5 py-2 rounded-full glass-panel-elevated hover:border-cognac/50 text-text-secondary hover:text-text-primary text-xs font-mono shadow-xl transition-all"
        title="Inspect AI Reasoning & Latency"
      >
        <Terminal className="w-4 h-4 text-cognac" />
        <span className="hidden sm:inline">Inspect AI</span>
        <span className="px-1.5 py-0.2 bg-cognac/10 border border-cognac/30 rounded text-[10px] text-cognac font-medium">
          {latencyMs}ms
        </span>
      </button>

      {/* AI Reasoning Terminal Drawer */}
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
