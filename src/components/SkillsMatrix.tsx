import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Sparkles, Code2, Database, Wrench, Layers } from 'lucide-react';
import { SkillCategory, ParsedIntent } from '../types/portfolio';
import { getHighlightedSkills } from '../lib/adaptiveEngine';

interface SkillsMatrixProps {
  categories: SkillCategory[];
  intent: ParsedIntent;
}

const getCategoryTheme = (category: string) => {
  switch (category) {
    case 'Machine Learning & AI':
      return {
        icon: <Sparkles className="w-4 h-4 text-plum" />,
        highlightClass: 'bg-plum/15 text-plum border border-plum/30 font-medium',
        dotClass: 'bg-plum',
        borderHover: 'hover:border-plum/40',
        badgeClass: 'text-plum bg-plum/10 border border-plum/25',
      };
    case 'Backend & APIs':
      return {
        icon: <Cpu className="w-4 h-4 text-sage" />,
        highlightClass: 'bg-sage/15 text-sage border border-sage/30 font-medium',
        dotClass: 'bg-sage',
        borderHover: 'hover:border-sage/40',
        badgeClass: 'text-sage bg-sage/10 border border-sage/25',
      };
    case 'Frontend & UI':
      return {
        icon: <Layers className="w-4 h-4 text-cognac" />,
        highlightClass: 'bg-cognac/15 text-cognac border border-cognac/30 font-medium',
        dotClass: 'bg-cognac',
        borderHover: 'hover:border-cognac/40',
        badgeClass: 'text-cognac bg-cognac/10 border border-cognac/25',
      };
    case 'Languages':
      return {
        icon: <Code2 className="w-4 h-4 text-terracotta" />,
        highlightClass: 'bg-terracotta/15 text-terracotta border border-terracotta/30 font-medium',
        dotClass: 'bg-terracotta',
        borderHover: 'hover:border-terracotta/40',
        badgeClass: 'text-terracotta bg-terracotta/10 border border-terracotta/25',
      };
    case 'Databases & Cloud':
      return {
        icon: <Database className="w-4 h-4 text-honey" />,
        highlightClass: 'bg-honey/15 text-honey border border-honey/30 font-medium',
        dotClass: 'bg-honey',
        borderHover: 'hover:border-honey/40',
        badgeClass: 'text-honey bg-honey/10 border border-honey/25',
      };
    default:
      return {
        icon: <Wrench className="w-4 h-4 text-text-muted" />,
        highlightClass: 'bg-cognac/10 text-cognac border border-cognac/30 font-medium',
        dotClass: 'bg-cognac',
        borderHover: 'hover:border-cognac/40',
        badgeClass: 'text-text-muted bg-surface-raised border border-border',
      };
  }
};

export const SkillsMatrix: React.FC<SkillsMatrixProps> = ({ categories, intent }) => {
  const highlightedCategories = getHighlightedSkills(categories, intent);

  // Count total highlighted skills
  const totalHighlighted = highlightedCategories.reduce(
    (acc, cat) => acc + cat.skills.filter((s) => s.isHighlighted).length,
    0
  );

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12" id="skills">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1, margin: "-40px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ willChange: 'transform, opacity' }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
      >
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-cognac bg-cognac/10 border border-cognac/30 px-2.5 py-0.5 rounded-full flex items-center gap-1.5 font-medium">
              <Sparkles className="w-3 h-3 text-cognac" />
              Adaptive Skills Spotlight
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-text-primary tracking-tight">
            Technical Arsenal
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary mt-1">
            Skills dynamically highlighted based on target stack requirements for{' '}
            <span className="text-text-primary font-medium">{intent.role}</span>.
          </p>
        </div>

        {totalHighlighted > 0 && (
          <div className="px-3 py-1.5 rounded-xl bg-cognac/10 border border-cognac/30 text-xs font-mono text-cognac font-medium">
            {totalHighlighted} Skills Directly Aligned
          </div>
        )}
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {highlightedCategories.map((group, idx) => {
          const theme = getCategoryTheme(group.category);

          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1, margin: "-30px" }}
              transition={{
                duration: 0.5,
                delay: (idx % 3) * 0.055,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4, transition: { duration: 0.2, ease: [0.25, 0.1, 0.25, 1] } }}
              style={{
                willChange: 'transform, opacity',
              }}
              className={`glass-panel rounded-2xl p-5 flex flex-col justify-between transition-all ${theme.borderHover}`}
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-border/70">
                  <div className="flex items-center gap-2.5">
                    {theme.icon}
                    <h3 className="font-heading font-semibold text-sm text-text-primary">{group.category}</h3>
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-md ${theme.badgeClass}`}>
                    {group.skills.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`text-xs px-2.5 py-1 rounded-lg font-mono transition-all flex items-center gap-1.5 ${
                        skill.isHighlighted
                          ? theme.highlightClass
                          : 'bg-surface-raised/60 text-text-muted border border-border/60 hover:border-border hover:text-text-secondary'
                      }`}
                    >
                      {skill.isHighlighted && (
                        <span className={`w-1.5 h-1.5 rounded-full ${theme.dotClass}`} />
                      )}
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
