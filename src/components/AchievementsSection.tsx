import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, GraduationCap, CheckCircle, Zap } from 'lucide-react';
import { Achievement, Certification, Education } from '../types/portfolio';
import { CountUp } from './CountUp';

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
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12" id="achievements">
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
            <Trophy className="w-3 h-3 text-cognac" />
            Competitive Proof
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-text-primary tracking-tight">
          Hackathons & Academic Excellence
        </h2>
        <p className="text-xs sm:text-sm text-text-secondary mt-1">
          Proven problem solving under intense time pressure and verified computer science credentials.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Hackathon Wins in Terracotta Rust Accent */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1, margin: "-30px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4, transition: { duration: 0.2, ease: [0.25, 0.1, 0.25, 1] } }}
          style={{ willChange: 'transform, opacity' }}
          className="glass-panel rounded-2xl p-6 sm:p-7 hover:border-terracotta/40 transition-all flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-border/70">
              <Trophy className="w-4 h-4 text-terracotta" />
              <h3 className="font-heading font-semibold text-base text-text-primary">National Hackathons</h3>
            </div>

            <div className="space-y-4">
              {achievements.map((item, idx) => (
                <div key={idx} className="glass-panel rounded-xl p-4 border border-glass-border">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-semibold text-sm text-text-primary">{item.title}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-terracotta/10 text-terracotta border border-terracotta/25">
                      {item.year}
                    </span>
                  </div>
                  <div className="text-xs text-text-secondary font-medium mb-1.5">{item.event}</div>
                  <p className="text-xs text-text-muted leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Education & Certifications in Fig Plum Accent */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1, margin: "-30px" }}
          transition={{ duration: 0.5, delay: 0.065, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4, transition: { duration: 0.2, ease: [0.25, 0.1, 0.25, 1] } }}
          style={{ willChange: 'transform, opacity' }}
          className="glass-panel rounded-2xl p-6 sm:p-7 hover:border-plum/40 transition-all flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-border/70">
              <GraduationCap className="w-4 h-4 text-plum" />
              <h3 className="font-heading font-semibold text-base text-text-primary">Education & IIT Certifications</h3>
            </div>

            <div className="space-y-4 mb-6">
              {education.map((edu, idx) => (
                <div key={idx} className="glass-panel rounded-xl p-4 border border-glass-border">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-semibold text-sm text-text-primary">{edu.degree}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-plum/10 text-plum border border-plum/25 font-semibold">
                      {edu.score}
                    </span>
                  </div>
                  <div className="text-xs text-text-secondary">{edu.institution}</div>
                  <div className="text-[11px] font-mono text-text-muted mt-1">{edu.period}</div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <div className="text-xs font-mono uppercase text-text-muted mb-2">NPTEL IIT Certifications</div>
              <div className="flex flex-wrap gap-2">
                {certifications.map((cert, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg glass-panel border border-glass-border text-text-secondary"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-sage" />
                    <span>{cert.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Flagship Geometric Clip-Path Reveal + Animated Metrics Counter Bar */}
      <motion.div
        initial={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)', opacity: 0, y: 20 }}
        whileInView={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15, margin: "-30px" }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        style={{ willChange: 'transform, opacity, clip-path' }}
        className="glass-panel rounded-2xl border border-border/80 p-6 sm:p-8"
      >
        <div className="flex items-center gap-2 mb-5">
          <Zap className="w-4 h-4 text-honey" />
          <span className="text-xs font-mono uppercase tracking-wider text-text-muted font-medium">
            Verified Engineering Benchmarks
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-2">
            <div className="text-[11px] font-mono uppercase text-text-muted mb-1">Inference Recall</div>
            <div className="text-2xl sm:text-3xl font-mono font-bold text-honey">
              <CountUp target={99.2} decimals={1} suffix="%" />
            </div>
            <div className="text-xs text-text-secondary mt-1">Classification test</div>
          </div>

          <div className="p-2 border-l border-border/70">
            <div className="text-[11px] font-mono uppercase text-text-muted mb-1">Hackathons Won</div>
            <div className="text-2xl sm:text-3xl font-mono font-bold text-terracotta">
              <CountUp target={2} suffix="x" />
            </div>
            <div className="text-xs text-text-secondary mt-1">National Champion</div>
          </div>

          <div className="p-2 border-l border-border/70">
            <div className="text-[11px] font-mono uppercase text-text-muted mb-1">Socket Sync Latency</div>
            <div className="text-2xl sm:text-3xl font-mono font-bold text-sage">
              <CountUp target={48} prefix="< " suffix="ms" />
            </div>
            <div className="text-xs text-text-secondary mt-1">Cursor virtualization</div>
          </div>

          <div className="p-2 border-l border-border/70">
            <div className="text-[11px] font-mono uppercase text-text-muted mb-1">Academic Honors</div>
            <div className="text-2xl sm:text-3xl font-mono font-bold text-plum">
              <CountUp target={8.48} decimals={2} suffix=" CGPA" />
            </div>
            <div className="text-xs text-text-secondary mt-1">B.E. Info Tech • Graduated</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
