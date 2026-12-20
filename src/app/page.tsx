"use client";

import React from 'react';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { HeroProfileCard } from '@/components/dashboard/HeroProfileCard';
import { TechStackGrid } from '@/components/dashboard/TechStackGrid';
import { WorkExperienceSection } from '@/components/dashboard/WorkExperienceSection';
import { BuiltProjects } from '@/components/dashboard/BuiltProjects';
import { ContributionGraph } from '@/components/dashboard/ContributionGraph';
import { TerminalContact } from '@/components/dashboard/TerminalContact';
import { Github, Linkedin, Mail, Download } from 'lucide-react';

function SectionReveal({
  children,
  delay = 0,
  intro = false,
}: {
  children: ReactNode;
  delay?: number;
  intro?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: intro ? 24 : 26 }}
      animate={intro ? { opacity: 1, y: 0 } : undefined}
      whileInView={intro ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className="section-reveal-wrapper"
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-white flex flex-col selection:bg-zinc-800 selection:text-white">
      <div className="ambient-glow fixed inset-0 pointer-events-none z-0" />

      <main className="relative z-10 flex flex-col w-full">
        <SectionReveal intro>
          <HeroProfileCard />
        </SectionReveal>

        <SectionReveal delay={0.08}>
          <BuiltProjects />
        </SectionReveal>

        <SectionReveal delay={0.06}>
          <WorkExperienceSection />
        </SectionReveal>

        <SectionReveal>
          <TechStackGrid />
        </SectionReveal>

        <SectionReveal delay={0.06}>
          <ContributionGraph />
        </SectionReveal>

        <SectionReveal delay={0.04}>
          <TerminalContact />
        </SectionReveal>
      </main>

      <footer className="relative z-10 w-full border-t border-white/[0.08] py-6 text-zinc-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-white">Emmanuel Johnson</span>
            <span className="text-zinc-700">/</span>
            <span className="font-mono text-[10px]">© {new Date().getFullYear()}</span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/manny-the-great"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
              aria-label="GitHub"
            >
              <Github size={14} />
            </a>
            <a
              href="https://www.linkedin.com/in/emmanuel-johnson-623a69266/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
              aria-label="LinkedIn"
            >
              <Linkedin size={14} />
            </a>
            <a
              href="mailto:emmanuel.johnson.ox@gmail.com"
              className="footer-link"
              aria-label="Email"
            >
              <Mail size={14} />
            </a>
            <a
              href="/Emmanuel-Johnson-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Emmanuel-Johnson-CV.pdf"
              className="footer-link"
              aria-label="Resume"
            >
              <Download size={14} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
