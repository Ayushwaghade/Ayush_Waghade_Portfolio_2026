import React, { useState } from 'react';
import { Mail, Check, Copy, ArrowUpRight } from 'lucide-react';
import { ParsedIntent } from '../types/portfolio';

interface DynamicCTAProps {
  email: string;
  phone: string;
  intent?: ParsedIntent;
}

export const DynamicCTA: React.FC<DynamicCTAProps> = ({ email, phone, intent }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    try {
      navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch (e) {}
  };

  const subject = intent?.isCustomQuery
    ? `Engineering Opportunity: ${intent.role} — Ayush Waghade`
    : 'Engineering Opportunity — Ayush Waghade';

  return (
    <section className="py-16 text-left" id="contact">
      <div className="max-w-4xl mx-auto px-6">
        <div className="border border-border bg-surface rounded-md p-6 sm:p-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl sm:text-3xl text-text-primary font-normal tracking-tight">
              Get in touch
            </h2>

            <p className="mt-3 text-sm sm:text-base text-text-secondary leading-relaxed font-sans">
              I am open to full-time software engineering roles and production projects.
              {intent?.isCustomQuery
                ? ` I'd be excited to discuss how my experience aligns with your ${intent.role} opening.`
                : ' Whether you need to build low-latency backend infrastructure, collaborative web applications, or applied ML pipelines, my inbox is open.'}
            </p>

            {/* One primary button + simple copy helper */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}
                className="px-4 py-2 text-sm font-medium bg-text-primary text-bg rounded hover:opacity-90 transition-opacity inline-flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                Send an email
              </a>

              <button
                onClick={handleCopyEmail}
                className="px-3.5 py-2 text-xs font-mono text-text-secondary hover:text-text-primary bg-surface-raised border border-border rounded transition-colors inline-flex items-center gap-1.5"
                title="Copy email address to clipboard"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-text-primary" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied to clipboard' : email}</span>
              </button>
            </div>

            {/* Direct details */}
            <div className="mt-8 pt-6 border-t border-border flex flex-wrap items-center gap-6 text-xs font-mono text-text-muted">
              <div>
                <span>Phone: </span>
                <a href={`tel:${phone.replace(/\s+/g, '')}`} className="text-text-secondary hover:text-text-primary">
                  {phone}
                </a>
              </div>
              <span>•</span>
              <div>
                <span>Location: </span>
                <span className="text-text-secondary">Maharashtra, India</span>
              </div>
              <span>•</span>
              <a
                href="https://github.com/ayushwaghade"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-text-secondary hover:text-text-primary"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 text-text-muted" />
              </a>
              <span>•</span>
              <a
                href="https://www.linkedin.com/in/ayush-waghade-52271517a/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-text-secondary hover:text-text-primary"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-text-muted" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
