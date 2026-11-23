import React, { useState, useEffect } from 'react';
import { Sun, Moon, ArrowUpRight } from 'lucide-react';

export const Header: React.FC = () => {
  const [isDark, setIsDark] = useState(false);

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

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-bg/90 backdrop-blur-md transition-colors">
      <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Brand: Calm, authoritative, editorial */}
        <a
          href="#"
          className="font-serif text-base sm:text-lg font-medium tracking-tight text-text-primary hover:opacity-75 transition-opacity"
        >
          Ayush Waghade
        </a>

        {/* Clean, minimalist navigation links */}
        <div className="flex items-center gap-6 text-xs sm:text-sm text-text-secondary">
          <nav className="flex items-center gap-4 sm:gap-6 font-sans">
            <a href="#work" className="hover:text-text-primary transition-colors">
              Work
            </a>
            <a href="#system-design" className="hover:text-text-primary transition-colors">
              Architecture
            </a>
            <a href="#experience" className="hidden sm:inline hover:text-text-primary transition-colors">
              Experience
            </a>
            <a href="#contact" className="hover:text-text-primary transition-colors">
              Contact
            </a>
            <a
              href="/Ayush_Waghade_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-text-muted hover:text-text-primary transition-colors"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3 h-3 text-text-muted" />
            </a>
          </nav>

          <div className="h-3.5 w-px bg-border/80 hidden sm:block" />

          {/* Theme switcher */}
          <button
            onClick={toggleTheme}
            className="p-1 text-text-muted hover:text-text-primary transition-colors rounded"
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </header>
  );
};
