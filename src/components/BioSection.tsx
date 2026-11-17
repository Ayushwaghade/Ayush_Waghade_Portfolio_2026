import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Trophy, GraduationCap, CheckCircle, ArrowDown } from 'lucide-react';
import { ParsedIntent, ProfileData } from '../types/portfolio';
import { generateAdaptiveBio } from '../lib/adaptiveEngine';
import { streamBioText } from '../lib/api';

interface BioSectionProps {
  profile: ProfileData;
  intent: ParsedIntent;
}

export const BioSection: React.FC<BioSectionProps> = ({ profile, intent }) => {
  const targetBio = generateAdaptiveBio(profile, intent);
  const [displayedBio, setDisplayedBio] = useState(targetBio);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    // If it's a custom query or persona, trigger the live streaming rewrite
    if (intent.isCustomQuery) {
      setIsTyping(true);
      const cancelStream = streamBioText(
        targetBio,
        (chunk) => setDisplayedBio(chunk),
        () => setIsTyping(false),
        14
      );
      return () => cancelStream();
    } else {
      setDisplayedBio(targetBio);
      setIsTyping(false);
    }
  }, [targetBio, intent.role, intent.isCustomQuery]);

  return (
    <motion.section
      id="transformation-hub"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.1, margin: "-40px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: 'transform, opacity' }}
      className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-8"
    >
      <div className="glass-panel rounded-2xl p-6 sm:p-8 relative overflow-hidden transition-all duration-200">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-cognac bg-cognac/10 border border-cognac/30 px-2.5 py-0.5 rounded-full flex items-center gap-1.5 font-medium">
                <Sparkles className="w-3 h-3 text-cognac" />
                Adaptive Executive Summary
              </span>
              {intent.isCustomQuery && (
                <span className="text-[11px] font-mono text-text-muted bg-surface-raised/80 px-2.5 py-0.5 rounded-full border border-border">
                  Calibrated Tone: <span className="text-text-primary font-medium">{intent.tone}</span>
                </span>
              )}
            </div>

            <h2 className="text-2xl sm:text-4xl font-heading font-semibold text-text-primary tracking-tight">
              {profile.name}
            </h2>

            <p className="text-sm sm:text-base font-medium text-cognac mt-1 flex items-center gap-2">
              <span>{intent.isCustomQuery ? intent.role : profile.title}</span>
            </p>
          </div>

          {/* Quick Verified Credential Badges */}
          <div className="flex flex-wrap gap-2.5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.45, delay: 0.065, ease: [0.22, 1, 0.36, 1] }}
              style={{ willChange: 'transform, opacity' }}
              className="flex items-center gap-2.5 bg-terracotta/10 border border-terracotta/30 px-3.5 py-2 rounded-xl text-xs text-text-primary transition-all hover:border-terracotta shadow-sm"
            >
              <Trophy className="w-4 h-4 text-terracotta flex-shrink-0" />
              <div className="text-left">
                <div className="font-semibold leading-tight text-text-primary">2x National Champion</div>
                <div className="text-[10px] text-terracotta font-mono">100+ Teams Hackathons</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.45, delay: 0.13, ease: [0.22, 1, 0.36, 1] }}
              style={{ willChange: 'transform, opacity' }}
              className="flex items-center gap-2.5 bg-plum/10 border border-plum/30 px-3.5 py-2 rounded-xl text-xs transition-all hover:border-plum shadow-sm"
            >
              <GraduationCap className="w-4 h-4 text-plum flex-shrink-0" />
              <div className="text-left">
                <div className="font-semibold leading-tight text-text-primary">B.E. Info Tech</div>
                <div className="text-[10px] text-plum font-mono">CGPA: 8.48 • Graduated</div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Dynamic Bio Paragraph with typewriter effect in Frosted Glass Box */}
        <div className="relative glass-panel rounded-xl p-5 sm:p-6 border border-glass-border">
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-normal">
            {displayedBio}
            {isTyping && (
              <span className="inline-block w-2 h-4 bg-cognac ml-1.5 animate-pulse align-middle" />
            )}
          </p>

          {/* Highlighted Match Points */}
          {intent.keyFocus && intent.keyFocus.length > 0 && (
            <div className="mt-4 pt-4 border-t border-border/70 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono text-text-muted uppercase tracking-wider mr-1">
                Role Focus Pillars:
              </span>
              {intent.keyFocus.map((focus, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg bg-sage/10 border border-sage/30 text-text-primary font-medium"
                >
                  <CheckCircle className="w-3.5 h-3.5 text-sage" />
                  <span>{focus}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Flow indicator to Projects */}
        <div className="mt-4 flex items-center justify-between text-xs text-text-muted font-mono pt-2">
          <div className="flex items-center gap-1.5 text-cognac font-medium">
            <span>Scroll below to see re-ranked projects</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </div>
          <span className="hidden sm:inline text-text-muted">
            {profile.projects.length} verified production & hackathon systems
          </span>
        </div>
      </div>
    </motion.section>
  );
};
