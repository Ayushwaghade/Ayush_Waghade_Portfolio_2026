import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FileText, Mail, Sun, Moon, Sparkles, RotateCcw, Check } from 'lucide-react';
import { ParsedIntent } from '../types/portfolio';

interface HeaderProps {
  intent: ParsedIntent;
  latencyMs: number;
  engine: string;
  onReset: () => void;
  onToggleInspector: () => void;
  isInspectorOpen: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  intent,
  onReset,
}) => {
  const [isDark, setIsDark] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const isCustom = intent.isCustomQuery;

  const handleConnectClick = () => {
    try {
      navigator.clipboard.writeText('ayushwaghade7@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch (e) {}
  };

  // Sync theme with DOM on mount
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
      try { localStorage.setItem('portfolio-theme', 'dark'); } catch (e) {}
    } else {
      document.documentElement.classList.remove('dark');
      try { localStorage.setItem('portfolio-theme', 'light'); } catch (e) {}
    }
  };

  // Scroll reading progress indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-bg/80 backdrop-blur-md transition-colors shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Left: Brand Identity & Availability */}
        <div className="flex items-center gap-3">
          <a href="#" className="flex items-center gap-2.5 group">
            <span className="font-heading font-semibold text-base text-text-primary tracking-tight group-hover:text-cognac transition-colors">
              Ayush Waghade
            </span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-mono text-sage bg-sage/10 border border-sage/20 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse" />
              <span className="hidden sm:inline">Immediate Joiner</span>
              <span className="sm:hidden">Available</span>
            </span>
          </a>

          {/* Minimalist adaptive pill (only shown when custom query is active) */}
          {isCustom && (
            <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cognac/10 border border-cognac/30 text-[11px] text-cognac font-mono animate-fade-in">
              <Sparkles className="w-3 h-3 text-cognac" />
              <span className="truncate max-w-[150px]">{intent.role}</span>
              <button
                onClick={onReset}
                title="Reset to default showcase"
                className="ml-0.5 p-0.5 text-text-muted hover:text-text-primary rounded"
              >
                <RotateCcw className="w-2.5 h-2.5" />
              </button>
            </div>
          )}
        </div>

        {/* Center: Section Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-text-secondary font-body">
          <a href="#adaptive-results" className="hover:text-text-primary transition-colors">
            Projects
          </a>
          <a href="#skills" className="hover:text-text-primary transition-colors">
            Skills
          </a>
          <a href="#experience" className="hover:text-text-primary transition-colors">
            Experience
          </a>
          <a href="#achievements" className="hover:text-text-primary transition-colors">
            Achievements
          </a>
          <a href="#contact" className="hover:text-text-primary transition-colors">
            Contact
          </a>
        </nav>

        {/* Right: Essential Recruiter Actions Only */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Theme Switcher (Sun / Moon) */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-text-secondary hover:text-text-primary hover:bg-surface-raised border border-transparent hover:border-glass-border transition-all"
            title={isDark ? "Switch to Light Editorial Cream" : "Switch to Dark Espresso Mocha"}
            aria-label="Toggle theme palette"
          >
            {isDark ? <Sun className="w-4 h-4 text-honey" /> : <Moon className="w-4 h-4 text-cognac" />}
          </button>

          {/* Verified Resume PDF */}
          <a
            href="/Ayush_Waghade_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-text-primary hover:bg-surface-raised border border-glass-border transition-all shadow-sm"
            title="Download Verified Resume PDF"
          >
            <FileText className="w-3.5 h-3.5 text-text-muted" />
            <span className="hidden sm:inline">Resume</span>
          </a>

          {/* Primary Contact Button (mailto with fallback copy) */}
          <a
            href="mailto:ayushwaghade7@gmail.com?subject=Engineering%20Opportunity%20-%20Discussion%20with%20Ayush&body=Hi%20Ayush,%0D%0A%0D%0AI%20reviewed%20your%20portfolio%20and%20would%20love%20to%20discuss%20an%20engineering%20opportunity%20with%20you.%0D%0A%0D%0ABest%20regards,"
            onClick={handleConnectClick}
            title="Open email composer (also copies ayushwaghade7@gmail.com to clipboard)"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium bg-cognac hover:opacity-90 text-white transition-all shadow-sm"
          >
            {copiedEmail ? <Check className="w-3.5 h-3.5 text-white" /> : <Mail className="w-3.5 h-3.5" />}
            <span>{copiedEmail ? 'Email Copied!' : 'Connect'}</span>
          </a>
        </div>
      </div>

      {/* Subtle Hairline Reading Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[1.5px] bg-cognac origin-left"
      />
    </header>
  );
};
