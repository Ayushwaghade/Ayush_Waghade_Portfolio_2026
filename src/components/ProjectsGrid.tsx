import React from 'react';
import { Project, ProjectScore, ParsedIntent } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';

interface ProjectsGridProps {
  projects: Project[];
  scores: ProjectScore[];
  intent: ParsedIntent;
  filter: 'all' | 'fullstack' | 'ai-ml';
}

export const ProjectsGrid: React.FC<ProjectsGridProps> = ({
  projects,
  scores,
  intent,
  filter,
}) => {
  const scoreMap = new Map<string, ProjectScore>();
  scores.forEach((s) => scoreMap.set(s.projectId, s));

  // Sort projects by AI relevance score only when a custom query/preset is active;
  // otherwise preserve the curated default order (KLAUSE #1).
  const sortedProjects = intent.isCustomQuery
    ? [...projects].sort((a, b) => {
        const scoreA = scoreMap.get(a.id)?.score || 0;
        const scoreB = scoreMap.get(b.id)?.score || 0;
        return scoreB - scoreA;
      })
    : projects;

  const filteredProjects = sortedProjects.filter((p) => {
    if (filter === 'all') return true;
    return p.primaryDomain === filter;
  });

  return (
    <section className="py-12 border-b border-border text-left" id="work">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
          <div>
            <h2 className="font-serif text-2xl text-text-primary font-normal tracking-tight">
              Selected Work
            </h2>
            <p className="text-xs text-text-muted font-mono mt-1">
              {intent.isCustomQuery
                ? `Re-ranked for ${intent.role}.`
                : 'Production platforms, distributed synchronization tools, and ML systems.'}
            </p>
          </div>
          <span className="text-xs text-text-muted font-mono">
            Showing {filteredProjects.length} of {projects.length} systems
          </span>
        </div>

        {/* Natural vertical responsive grid: 2 columns, strict 4-point spacing */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              scoreInfo={scoreMap.get(project.id)}
              intent={intent}
              rank={idx + 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
