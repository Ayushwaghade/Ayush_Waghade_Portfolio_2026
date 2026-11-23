import React from 'react';
import { Achievement, Certification, Education } from '../types/portfolio';

interface AchievementsSectionProps {
  achievements: Achievement[];
  certifications: Certification[];
  education: Education[];
}

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({
  achievements,
  certifications,
  education,
}) => {
  return (
    <section className="py-12 border-b border-border text-left" id="achievements">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-6">
          <h2 className="font-serif text-2xl text-text-primary font-normal tracking-tight">
            Hackathons &amp; Education
          </h2>
          <p className="text-xs text-text-muted font-mono mt-1">
            Competitive national hackathons, degree coursework, and IIT certifications.
          </p>
        </div>

        {/* 2-column layout on 4-point grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Column 1: Competitive Hackathons */}
          <div className="border border-border bg-surface rounded-md p-5 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-text-muted mb-3 pb-2 border-b border-border">
                National Hackathon Wins
              </div>

              <div className="space-y-4">
                {achievements.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif text-base font-medium text-text-primary">
                        {item.title}
                      </h3>
                      <span className="text-xs font-mono text-text-muted">{item.year}</span>
                    </div>
                    <div className="text-xs text-text-secondary font-medium font-sans">
                      {item.event}
                    </div>
                    <p className="text-xs text-text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Education & IIT Certifications */}
          <div className="border border-border bg-surface rounded-md p-5 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-text-muted mb-3 pb-2 border-b border-border">
                Education &amp; IIT Certifications
              </div>

              <div className="space-y-4">
                {education.map((edu, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif text-base font-medium text-text-primary">
                        {edu.degree}
                      </h3>
                      <span className="text-xs font-mono text-text-primary font-medium">
                        {edu.score}
                      </span>
                    </div>
                    <div className="text-xs text-text-secondary font-sans">
                      {edu.institution}
                    </div>
                    <div className="text-[11px] font-mono text-text-muted">
                      {edu.period}
                    </div>
                  </div>
                ))}

                <div className="pt-3 border-t border-border/60">
                  <div className="text-xs font-medium text-text-primary font-sans mb-2">
                    NPTEL — IIT Certified:
                  </div>
                  <div className="space-y-1">
                    {certifications.map((cert, idx) => (
                      <div key={idx} className="text-xs text-text-secondary flex items-baseline gap-2">
                        <span className="text-text-muted font-mono text-[11px]">—</span>
                        <span>{cert.title} ({cert.issuer})</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
