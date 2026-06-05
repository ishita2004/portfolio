import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';

const roles = [
  "AI Engineer",
  "Machine Learning Engineer",
  "Full Stack AI Developer",
  "Generative AI Specialist",
  "Agentic AI Creator"
];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const handleTyping = () => {
      const fullText = roles[currentRoleIndex];
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(80);
        if (currentText === fullText) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(40);
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, typingSpeed]);

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden px-6"
    >
      {/* Neural visual backdrop glows */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-[30vw] h-[30vw] rounded-full bg-gradient-to-tr from-neon-cyan/15 to-transparent blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[20%] right-[10%] w-[35vw] h-[35vw] rounded-full bg-gradient-to-bl from-neon-purple/10 to-transparent blur-[140px] animate-glow-slow" />
      </div>

      <div className="max-w-5xl mx-auto text-center z-10">
        {/* Glowing Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan text-xs font-mono font-semibold tracking-wider uppercase mb-8 cursor-pointer hover:bg-neon-cyan/10 transition-colors"
          onClick={() => handleScrollTo('lab')}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-cyan"></span>
          </span>
          <span>Deploying Scalable AI Solutions</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6"
        >
          <span className="text-slate-800 dark:text-slate-100 transition-colors">I'm </span>
          <span className="text-gradient-purple-blue drop-shadow-sm select-none">
            {portfolioData.personalInfo.name}
          </span>
        </motion.h1>

        {/* Dynamic Typing Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-2xl font-mono text-slate-700 dark:text-slate-300 h-8 mb-8 flex justify-center items-center"
        >
          <span className="text-slate-500 mr-2">&gt;</span>
          <span className="text-slate-900 dark:text-slate-100 font-semibold">{currentText}</span>
          <span className="w-1.5 h-6 ml-1.5 bg-neon-cyan animate-pulse">|</span>
        </motion.div>

        {/* Long Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-3xl mx-auto text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-12"
        >
          {portfolioData.personalInfo.subheadline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <button
            onClick={() => handleScrollTo('projects')}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple hover:opacity-95 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <a
            href={portfolioData.personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition-all hover:scale-[1.02]"
          >
            <FileText className="w-4 h-4" />
            <span>Download Resume</span>
          </a>

          <button
            onClick={() => handleScrollTo('contact')}
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-semibold text-white border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/30 transition-all hover:scale-[1.02] cursor-pointer"
          >
            Contact Me
          </button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex items-center justify-center space-x-6"
        >
          <a
            href={portfolioData.personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full border border-slate-300 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-neon-cyan dark:hover:text-neon-cyan hover:border-neon-cyan/40 bg-slate-50 dark:bg-white/5 hover:scale-110 transition-all"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-5 h-5" />
          </a>
          <a
            href={portfolioData.personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full border border-slate-300 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-neon-blue dark:hover:text-neon-blue hover:border-neon-blue/40 bg-slate-50 dark:bg-white/5 hover:scale-110 transition-all"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${portfolioData.personalInfo.email}`}
            className="p-3 rounded-full border border-slate-300 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-neon-purple dark:hover:text-neon-purple hover:border-neon-purple/40 bg-slate-50 dark:bg-white/5 hover:scale-110 transition-all"
            aria-label="Email Contact"
          >
            <Mail className="w-5 h-5" />
          </a>
        </motion.div>
      </div>

      {/* Decorative Slide Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-60">
        <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase mb-2">Scroll</span>
        <div className="w-[1.5px] h-8 bg-gradient-to-b from-neon-cyan to-transparent animate-bounce" />
      </div>
    </section>
  );
}
