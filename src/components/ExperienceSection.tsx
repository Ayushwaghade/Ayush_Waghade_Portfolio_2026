import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { Experience, ParsedIntent } from '../types/portfolio';

interface ExperienceSectionProps {
  experience: Experience[];
  intent: ParsedIntent;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ experience, intent }) => {
  const isAI = intent.role.toLowerCase().includes('ai') || intent.role.toLowerCase().includes('machine learning');
  const isFullstack = intent.role.toLowerCase().includes('full stack') || intent.targetStack.includes('React');

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12" id="experience">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1, margin: "-40px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ willChange: 'transform, opacity' }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-cognac bg-cognac/10 border border-cognac/30 px-2.5 py-0.5 rounded-full flex items-center gap-1.5 font-medium">
            <Briefcase className="w-3 h-3 text-cognac" />
            Track Record
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-text-primary tracking-tight">
          Professional Experience
        </h2>
        <p className="text-xs sm:text-sm text-text-secondary mt-1">
          Hands-on software and machine learning engineering experience in production and startup environments.
        </p>
      </motion.div>

      <div className="space-y-6">
        {experience.map((item, index) => {
          const isFeaturedMatch =
            (isAI && item.domains.includes('ai-ml')) ||
            (isFullstack && item.domains.includes('fullstack'));

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1, margin: "-30px" }}
              transition={{
                duration: 0.5,
                delay: Math.min(index * 0.065, 0.26),
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4, transition: { duration: 0.2, ease: [0.25, 0.1, 0.25, 1] } }}
              style={{
                willChange: 'transform, opacity',
              }}
              className={`rounded-2xl p-6 sm:p-7 transition-all ${
                isFeaturedMatch
                  ? 'glass-panel-elevated border-l-4 border-l-cognac shadow-lg'
                  : 'glass-panel hover:border-glass-border-active'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg sm:text-xl font-heading font-semibold text-text-primary">{item.role}</h3>
                    {isFeaturedMatch && (
                      <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-md bg-sage/10 text-sage border border-sage/30">
                        Primary Match
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-medium text-cognac mt-0.5">{item.company}</div>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono text-text-muted">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-text-muted" />
                    <span>{item.period}</span>
                  </div>
                  {item.location && (
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-text-muted" />
                      <span>{item.location}</span>
                    </div>
                  )}
                </div>
              </div>

              <ul className="space-y-2 mb-5">
                {item.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-secondary">
                    <CheckCircle2 className="w-4 h-4 text-sage mt-0.5 flex-shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/70">
                {item.skills.map((s) => (
                  <span
                    key={s}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-md glass-panel text-text-secondary border border-glass-border"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
