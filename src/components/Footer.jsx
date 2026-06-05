import React from 'react';
import { Cpu, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { name, github, linkedin, email } = portfolioData.personalInfo;

  return (
    <footer className="border-t border-slate-200 dark:border-slate-900 bg-white/20 dark:bg-[#030014]/60 backdrop-blur-md py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Branding details */}
        <div className="flex items-center space-x-2">
          <Cpu className="w-4 h-4 text-neon-cyan" />
          <span className="font-mono text-xs font-bold text-slate-500">
            {name} © {new Date().getFullYear()} // AI Core Systems
          </span>
        </div>

        {/* Powered by tag */}
        <div className="text-[10px] font-mono text-slate-400 text-center md:text-left">
          Designed with React, Vite, Tailwind CSS, & Framer Motion
        </div>

        {/* Social anchors list */}
        <div className="flex items-center space-x-4">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-neon-cyan transition-colors"
            aria-label="GitHub Link"
          >
            <GithubIcon className="w-4.5 h-4.5" />
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-neon-blue transition-colors"
            aria-label="LinkedIn Link"
          >
            <LinkedinIcon className="w-4.5 h-4.5" />
          </a>
          <a
            href={`mailto:${email}`}
            className="text-slate-500 hover:text-neon-purple transition-colors"
            aria-label="Email Link"
          >
            <Mail className="w-4.5 h-4.5" />
          </a>
        </div>

      </div>
    </footer>
  );
}
