import React from 'react';
import { SkillCategory, ParsedIntent } from '../types/portfolio';
import { getHighlightedSkills } from '../lib/adaptiveEngine';

interface SkillsMatrixProps {
  categories: SkillCategory[];
  intent?: ParsedIntent;
}

export const SkillsMatrix: React.FC<SkillsMatrixProps> = ({ categories, intent }) => {
  const displayedCategories = intent
    ? getHighlightedSkills(categories, intent)
    : categories.map((c) => ({
        category: c.name,
        skills: c.skills.map((s) => ({ name: s.name, isHighlighted: false, level: s.level })),
      }));

  return (
    <section className="py-12 border-b border-border text-left" id="skills">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
          <div>
            <h2 className="font-serif text-2xl text-text-primary font-normal tracking-tight">
              Technical Stack
            </h2>
            <p className="text-xs text-text-muted font-mono mt-1">
              {intent?.isCustomQuery
                ? `Highlighted technologies relevant to ${intent.role}.`
                : 'Languages, libraries, databases, and developer infrastructure.'}
            </p>
          </div>
        </div>

        {/* Categories Grid on a 4-point spacing layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {displayedCategories.map((cat) => (
            <div
              key={cat.category}
              className="border border-border bg-surface rounded-md p-4 transition-colors hover:border-border-active"
            >
              <div className="text-xs font-mono text-text-primary font-medium mb-3 pb-2 border-b border-border/80">
                {cat.category}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`text-xs font-mono px-2 py-0.5 rounded transition-colors ${
                      skill.isHighlighted && intent?.isCustomQuery
                        ? 'bg-text-primary text-bg font-medium'
                        : 'bg-surface-raised text-text-secondary border border-border'
                    }`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
