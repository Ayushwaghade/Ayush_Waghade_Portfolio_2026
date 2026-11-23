import React, { useState } from 'react';
import { ArrowUpRight, Github, Code2, ChevronDown, ChevronUp } from 'lucide-react';
import { Project, ProjectScore, ParsedIntent } from '../types/portfolio';

interface ProjectCardProps {
  project: Project;
  scoreInfo?: ProjectScore;
  intent: ParsedIntent;
  rank: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  scoreInfo,
  intent,
  rank,
}) => {
  const [showArchDetails, setShowArchDetails] = useState(false);

  const isTopMatch = intent.isCustomQuery && rank === 1;
  const targetStackLower = intent.targetStack.map((s) => s.toLowerCase());

  // Use matching adaptive highlight if available
  const highlight = scoreInfo?.highlight || project.adaptiveHighlights[0];

  return (
    <article
      className={`border bg-surface rounded-md p-5 text-left flex flex-col justify-between transition-colors ${
        isTopMatch ? 'border-text-primary shadow-xs' : 'border-border hover:border-border-active'
      }`}
    >
      <div>
        {/* Header: Title, Category & Links */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-text-muted">
                {project.primaryDomain === 'ai-ml' ? 'AI & Machine Learning' : 'Full Stack & Systems'}
              </span>
              {isTopMatch && (
                <span className="text-[10px] font-mono px-1.5 py-0.2 bg-text-primary text-bg rounded font-medium">
                  Top Match
                </span>
              )}
            </div>
            <h3 className="font-serif text-lg font-medium text-text-primary tracking-tight mt-0.5">
              {project.title}
            </h3>
          </div>

          <div className="flex items-center gap-3 text-xs font-sans">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-text-secondary hover:text-text-primary transition-colors"
                title="View Source Code"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Code</span>
                <ArrowUpRight className="w-3 h-3 text-text-muted" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-text-secondary hover:text-text-primary transition-colors"
                title="View Live Platform"
              >
                <span>Live</span>
                <ArrowUpRight className="w-3 h-3 text-text-muted" />
              </a>
            )}
          </div>
        </div>

        {/* Subtitle / Tagline */}
        <p className="text-xs text-text-muted font-sans mb-3">
          {project.subtitle}
        </p>

        {/* Real description of what was built */}
        <p className="text-xs text-text-secondary leading-relaxed mb-4 font-sans">
          {project.description}
        </p>

        {/* Tailored highlight when custom intent is active */}
        {intent.isCustomQuery && highlight && (
          <div className="mb-4 p-3 rounded bg-surface-raised border border-border text-xs">
            <div className="font-medium text-text-primary font-sans mb-1">
              {highlight.headline}
            </div>
            <p className="text-text-secondary leading-relaxed mb-2">
              {highlight.summary}
            </p>
            <ul className="space-y-1">
              {highlight.bullets.map((b, idx) => (
                <li key={idx} className="text-text-muted flex items-start gap-1.5">
                  <span className="text-text-muted font-mono text-[11px]">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Verified Technical Metrics */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="mb-4 space-y-1 border-t border-border/60 pt-3">
            {project.metrics.map((metric, idx) => (
              <div key={idx} className="text-xs text-text-secondary flex items-baseline gap-2">
                <span className="text-text-muted font-mono text-[11px]">—</span>
                <span>{metric}</span>
              </div>
            ))}
          </div>
        )}

        {/* Optional architecture highlights toggle */}
        {!intent.isCustomQuery && project.adaptiveHighlights && project.adaptiveHighlights.length > 0 && (
          <div className="mb-4">
            <button
              onClick={() => setShowArchDetails((prev) => !prev)}
              className="text-xs font-mono text-text-muted hover:text-text-primary inline-flex items-center gap-1 transition-colors"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>{showArchDetails ? 'Hide technical details' : 'Technical implementation details'}</span>
              {showArchDetails ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>

            {showArchDetails && (
              <div className="mt-2.5 p-3 rounded bg-surface-raised border border-border text-xs space-y-2">
                {project.adaptiveHighlights.map((hl, i) => (
                  <div key={i} className="space-y-1">
                    <div className="font-medium text-text-primary font-sans">{hl.headline}</div>
                    <p className="text-text-secondary leading-relaxed">{hl.summary}</p>
                    <ul className="space-y-1 pt-1">
                      {hl.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="text-text-muted flex items-start gap-1.5">
                          <span className="text-text-muted font-mono text-[11px]">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Tech Stack Footer: Clean 4px badges on 4-point grid */}
      <div className="pt-3 border-t border-border flex flex-wrap gap-1.5">
        {project.stack.map((tech) => {
          const isMatched = targetStackLower.some((t) =>
            tech.toLowerCase().includes(t) || t.includes(tech.toLowerCase())
          );
          return (
            <span
              key={tech}
              className={`text-[11px] font-mono px-2 py-0.5 rounded transition-colors ${
                isMatched && intent.isCustomQuery
                  ? 'bg-text-primary text-bg font-medium'
                  : 'bg-surface-raised text-text-secondary border border-border'
              }`}
            >
              {tech}
            </span>
          );
        })}
      </div>
    </article>
  );
};
