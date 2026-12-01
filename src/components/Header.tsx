import React, { useState, useEffect } from 'react';
import { Sun, Moon, ArrowUpRight, Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const [isDark, setIsDark] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-bg/90 backdrop-blur-md transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-2">
        {/* Brand: Calm, authoritative, editorial */}
        <a
          href="#"
          className="font-serif text-base sm:text-lg font-medium tracking-tight text-text-primary hover:opacity-75 transition-opacity whitespace-nowrap shrink-0"
        >
          Ayush Waghade
        </a>

        {/* Desktop & Tablet Navigation */}
        <div className="flex items-center gap-3 sm:gap-5 text-xs sm:text-sm text-text-secondary shrink-0">
          <nav className="hidden sm:flex items-center gap-4 md:gap-6 font-sans">
            <a href="#work" className="hover:text-text-primary transition-colors">
              Work
            </a>
            <a href="#system-design" className="hover:text-text-primary transition-colors">
              Architecture
            </a>
            <a href="#experience" className="hover:text-text-primary transition-colors">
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

          {/* Compact Mobile Quick Link */}
          <a
            href="/Ayush_Waghade_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="sm:hidden inline-flex items-center gap-0.5 text-xs text-text-secondary hover:text-text-primary transition-colors whitespace-nowrap"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3 h-3 text-text-muted" />
          </a>

          <div className="h-3.5 w-px bg-border/80 hidden sm:block" />

          {/* Theme switcher */}
          <button
            onClick={toggleTheme}
            className="p-1.5 text-text-muted hover:text-text-primary transition-colors rounded shrink-0"
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="sm:hidden p-1.5 text-text-secondary hover:text-text-primary transition-colors rounded shrink-0"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav className="sm:hidden border-t border-border/70 bg-bg px-4 py-3 flex flex-col gap-2.5 text-sm font-sans text-text-secondary">
          <a href="#work" onClick={closeMenu} className="py-1 hover:text-text-primary transition-colors">
            Work
          </a>
          <a href="#system-design" onClick={closeMenu} className="py-1 hover:text-text-primary transition-colors">
            Architecture
          </a>
          <a href="#experience" onClick={closeMenu} className="py-1 hover:text-text-primary transition-colors">
            Experience
          </a>
          <a href="#contact" onClick={closeMenu} className="py-1 hover:text-text-primary transition-colors">
            Contact
          </a>
        </nav>
      )}
    </header>
  );
};
