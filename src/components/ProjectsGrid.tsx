import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Project, ProjectScore, ParsedIntent } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';
import { TransformationNotice } from './TransformationNotice';

interface ProjectsGridProps {
  projects: Project[];
  scores: ProjectScore[];
  intent: ParsedIntent;
  latencyMs: number;
  engine: string;
  onReset: () => void;
}

export const ProjectsGrid: React.FC<ProjectsGridProps> = ({
  projects,
  scores,
  intent,
  latencyMs,
  engine,
  onReset,
}) => {
  const [filter, setFilter] = useState<'all' | 'ai-ml' | 'fullstack'>('all');
  const targetRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxScroll, setMaxScroll] = useState(0);

  // Map scores to a lookup map
  const scoreMap = new Map<string, ProjectScore>();
  scores.forEach((s) => scoreMap.set(s.projectId, s));

  // Sort projects according to scores
  const sortedProjects = [...projects].sort((a, b) => {
    const scoreA = scoreMap.get(a.id)?.score || 0;
    const scoreB = scoreMap.get(b.id)?.score || 0;
    return scoreB - scoreA;
  });

  const filteredProjects = sortedProjects.filter((p) => {
    if (filter === 'all') return true;
    return p.primaryDomain === filter;
  });

  const topProject = sortedProjects[0];

  // Dynamic vertical scroll distance based on project count (scales effortlessly as more projects are added)
  const containerHeight = Math.max(260, filteredProjects.length * 70 + 90);

  // Raw vertical scroll progress inside the pinned section
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  });

  // Inertial spring physics for silky-smooth, Apple/Awwwards-grade momentum
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    mass: 0.6,
    restDelta: 0.001,
  });

  // Calculate pixel distance to slide horizontally across all project cards
  useEffect(() => {
    const updateScrollWidth = () => {
      if (trackRef.current) {
        const scrollW = trackRef.current.scrollWidth;
        const clientW = window.innerWidth;
        const diff = scrollW - clientW;
        setMaxScroll(Math.max(0, diff));
      }
    };

    updateScrollWidth();
    const timer = setTimeout(updateScrollWidth, 120);
    window.addEventListener('resize', updateScrollWidth);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateScrollWidth);
    };
  }, [filteredProjects.length, filter]);

  // Buttery-smooth horizontal translation with dedicated entry & exit resting zones
  // [0 -> 0.05]: Soft docking buffer (user registers the section before motion starts)
  // [0.05 -> 0.95]: Silky horizontal slide with spring momentum
  // [0.95 -> 1.0]: Soft exit buffer (cards settle cleanly before vertical scroll resumes)
  const x = useTransform(
    smoothProgress,
    [0, 0.05, 0.95, 1],
    [0, 0, -maxScroll, -maxScroll]
  );

  return (
    <section className="relative scroll-mt-16" id="adaptive-results">
      {/* Transformation Notice HUD */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-4">
        <TransformationNotice
          intent={intent}
          latencyMs={latencyMs}
          engine={engine}
          topProject={topProject}
          onReset={onReset}
        />
      </div>

      {/* Pinned Vertical Scroll Container (Locks scroll and slides horizontally) */}
      <div
        ref={targetRef}
        style={{ height: `${containerHeight}vh` }}
        className="relative"
      >
        {/* Sticky Viewport: Stays fixed on screen while user scrolls through the projects */}
        <div className="sticky top-0 h-screen w-full flex flex-col justify-between pt-20 pb-6 overflow-hidden z-20">
          {/* Top Header & Filter Controls */}
          <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 z-20 flex-shrink-0">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-cognac bg-cognac/10 border border-cognac/30 px-2.5 py-0.5 rounded-full flex items-center gap-1.5 font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-cognac" />
                  Interactive Horizontal Gallery
                </span>
                <span className="text-xs text-text-muted hidden md:inline">
                  • Pinned Viewport
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-text-primary tracking-tight">
                Featured Engineering Projects
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary mt-0.5 max-w-xl">
                {intent.isCustomQuery
                  ? `Reorganized based on your requirements for ${intent.role}.`
                  : 'Scroll down to travel through flagship architectures & production systems.'}
              </p>
            </div>

            {/* Filter Pills with Glass styling */}
            <div className="flex items-center gap-1.5 glass-panel p-1 rounded-xl shadow-sm self-start sm:self-auto flex-shrink-0">
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  filter === 'all'
                    ? 'bg-cognac/15 text-cognac border border-cognac/30 font-semibold shadow-sm'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                All ({projects.length})
              </button>
              <button
                onClick={() => setFilter('ai-ml')}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  filter === 'ai-ml'
                    ? 'bg-plum/15 text-plum border border-plum/30 font-semibold shadow-sm'
                    : 'text-text-muted hover:text-plum'
                }`}
              >
                AI & ML
              </button>
              <button
                onClick={() => setFilter('fullstack')}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  filter === 'fullstack'
                    ? 'bg-sage/15 text-sage border border-sage/30 font-semibold shadow-sm'
                    : 'text-text-muted hover:text-sage'
                }`}
              >
                Full Stack
              </button>
            </div>
          </div>

          {/* Middle: Horizontal Scrolling Project Cards Track (Aligned to container guide rail) */}
          <div className="w-full overflow-hidden my-auto py-2">
            <motion.div
              ref={trackRef}
              style={{
                x,
                paddingLeft: 'max(1rem, calc((100vw - 72rem) / 2 + 1.5rem))',
                paddingRight: 'max(1rem, calc((100vw - 72rem) / 2 + 1.5rem))',
              }}
              className="flex gap-6 sm:gap-8 items-stretch w-max"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => {
                  const scoreInfo = scoreMap.get(project.id);
                  return (
                    <motion.div
                      key={project.id}
                      layout
                      className="w-[330px] sm:w-[410px] md:w-[460px] max-w-[88vw] flex-shrink-0 flex flex-col"
                    >
                      <ProjectCard
                        project={project}
                        scoreInfo={scoreInfo}
                        intent={intent}
                        rank={index + 1}
                      />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Bottom: Progress Bar & Interaction Hint */}
          <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 flex items-center justify-between text-xs text-text-muted font-mono z-20 flex-shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cognac animate-pulse" />
              <span className="text-[11px] uppercase tracking-wider text-text-secondary flex items-center gap-1.5">
                <span>Scroll to navigate projects</span>
                <ArrowRight className="w-3.5 h-3.5 text-cognac" />
              </span>
            </div>

            {/* Visual Horizontal Scroll Track */}
            <div className="flex items-center gap-3">
              <div className="w-24 sm:w-36 h-1.5 bg-surface-raised rounded-full overflow-hidden border border-border/80">
                <motion.div
                  style={{ scaleX: smoothProgress }}
                  className="h-full bg-cognac origin-left"
                />
              </div>
              <span className="text-[11px] text-cognac font-medium">
                {filteredProjects.length} Projects
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
