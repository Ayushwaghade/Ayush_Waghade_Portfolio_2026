import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Github, Linkedin, Copy, Check, ArrowRight, Sparkles } from 'lucide-react';
import { ParsedIntent } from '../types/portfolio';
import { generateAdaptiveCTA } from '../lib/adaptiveEngine';

interface DynamicCTAProps {
  intent: ParsedIntent;
  email: string;
  phone: string;
}

export const DynamicCTA: React.FC<DynamicCTAProps> = ({ intent, email, phone }) => {
  const [copied, setCopied] = useState(false);
  const cta = generateAdaptiveCTA(intent);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(
    cta.subject || 'Engineering Role Discussion - Ayush Waghade'
  )}&body=${encodeURIComponent(
    `Hi Ayush,\r\n\r\nI reviewed your adaptive portfolio for the ${intent.role} position. We'd love to discuss next steps.\r\n\r\nBest regards,`
  )}`;

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.1, margin: "-40px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: 'transform, opacity' }}
      className="max-w-6xl mx-auto px-4 sm:px-6 py-16"
      id="contact"
    >
      <div className="glass-panel rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cognac/10 border border-cognac/30 text-xs text-cognac mb-6 font-mono font-medium">
          <Sparkles className="w-3.5 h-3.5 text-cognac" />
          <span>Context-Aware Call to Action</span>
        </div>

        <h2 className="text-2xl sm:text-4xl font-heading font-semibold text-text-primary tracking-tight max-w-2xl mx-auto mb-4 leading-tight">
          {cta.headline}
        </h2>

        <p className="text-sm sm:text-base text-text-secondary max-w-xl mx-auto mb-8 font-normal leading-relaxed">
          Whether you need an autonomous agent pipeline, a sub-50ms collaborative platform, or a fast 0-to-1 builder, I am ready to ship.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <a
            href={mailtoUrl}
            onClick={handleCopyEmail}
            title="Open email composer (also copies email address to clipboard)"
            className="cta-primary-button inline-flex items-center gap-2 cursor-pointer shadow-md"
          >
            <Mail className="w-4 h-4" />
            <span>{copied ? 'Email Copied & Opening Mail' : cta.buttonText}</span>
            <ArrowRight className="w-4 h-4 ml-0.5" />
          </a>

          <button
            onClick={handleCopyEmail}
            className="flex items-center gap-2 px-5 py-3 rounded-xl glass-panel hover:border-glass-border-active text-text-primary border border-glass-border text-sm font-medium transition-all shadow-sm"
          >
            {copied ? <Check className="w-4 h-4 text-sage" /> : <Copy className="w-4 h-4 text-text-muted" />}
            <span>{copied ? 'Email Copied!' : 'Copy Email Address'}</span>
          </button>
        </div>

        {/* Contact details footer */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-8 border-t border-border/70 text-xs sm:text-sm text-text-muted font-mono">
          <a
            href={mailtoUrl}
            onClick={handleCopyEmail}
            title="Click to email (also copies to clipboard)"
            className="flex items-center gap-2 hover:text-cognac transition-colors"
          >
            <Mail className="w-4 h-4 text-text-muted" />
            <span>{email}</span>
          </a>
          <span className="text-border-active">•</span>
          <a
            href={`tel:${phone.replace(/\s+/g, '')}`}
            className="flex items-center gap-2 hover:text-cognac transition-colors"
          >
            <Phone className="w-4 h-4 text-text-muted" />
            <span>{phone}</span>
          </a>
          <span className="text-border-active">•</span>
          <a
            href="https://www.linkedin.com/in/ayush-waghade-52271517a/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-cognac transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
          <span className="text-border-active">•</span>
          <a
            href="https://github.com/ayushwaghade"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-cognac transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </motion.section>
  );
};
