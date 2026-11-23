import React from 'react';
import { Experience, ParsedIntent } from '../types/portfolio';

interface ExperienceSectionProps {
  experience: Experience[];
  intent?: ParsedIntent;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ experience, intent }) => {
  const isAI = intent?.role.toLowerCase().includes('ai') || intent?.role.toLowerCase().includes('machine learning');
  const isFullstack = intent?.role.toLowerCase().includes('full stack') || intent?.targetStack.some((t) => ['React', 'Node.js', 'Express'].includes(t));

  return (
    <section className="py-12 border-b border-border text-left" id="experience">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-6">
          <h2 className="font-serif text-2xl text-text-primary font-normal tracking-tight">
            Work Experience
          </h2>
          <p className="text-xs text-text-muted font-mono mt-1">
            Software engineering internships in production and startup environments.
          </p>
        </div>

        {/* Experience List: Strict 4-point grid, clean typography */}
        <div className="space-y-4">
          {experience.map((item) => {
            const isFeaturedMatch =
              Boolean(intent?.isCustomQuery) &&
              ((isAI && item.domains.includes('ai-ml')) ||
                (isFullstack && item.domains.includes('fullstack')));

            return (
              <div
                key={item.id}
                className={`border bg-surface rounded-md p-5 transition-colors ${
                  isFeaturedMatch
                    ? 'border-text-primary shadow-xs'
                    : 'border-border hover:border-border-active'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif text-base font-medium text-text-primary">
                        {item.role}
                      </h3>
                      {isFeaturedMatch && (
                        <span className="text-[10px] font-mono px-1.5 py-0.2 bg-text-primary text-bg rounded font-medium">
                          Relevant Experience
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-text-secondary font-sans font-medium mt-0.5">
                      {item.company}
                    </div>
                  </div>

                  <div className="text-xs font-mono text-text-muted">
                    <span>{item.period}</span>
                    {item.location && <span> • {item.location}</span>}
                  </div>
                </div>

                {/* Bullet points without icon boxes */}
                <ul className="space-y-1.5 mt-3 mb-4">
                  {item.bullets.map((bullet, idx) => (
                    <li key={idx} className="text-xs text-text-secondary leading-relaxed flex items-start gap-2">
                      <span className="text-text-muted font-mono text-[11px] mt-0.5">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies used */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/60">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-surface-raised text-text-muted border border-border"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
