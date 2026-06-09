import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Database, ShieldCheck, Flame, GitFork, Award, ExternalLink } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';

// Helper to assign icons to lab projects
const labIcons = [Terminal, Database, Flame, GitFork, ShieldCheck];

export default function AILab() {
  const labProjects = portfolioData.aiLab;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } },
  };

  return (
    <section id="lab" className="py-24 relative overflow-hidden px-6 bg-slate-50/20 dark:bg-[#030014]/30">
      {/* Background neon glows */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[40%] left-[-15%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-tr from-neon-purple/8 to-transparent blur-[140px]" />
        <div className="absolute bottom-[10%] right-[-15%] w-[35vw] h-[35vw] rounded-full bg-gradient-to-bl from-neon-cyan/8 to-transparent blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-neon-pink uppercase mb-3">04 // Experiments</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-800 dark:text-slate-100 transition-colors">
            AI Engineering Lab
          </h3>
          <p className="text-sm font-mono text-slate-500 dark:text-slate-400 mt-3 max-w-xl mx-auto italic">
            "Experimental projects built while mastering modern AI engineering concepts."
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Projects grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {labProjects.map((proj, index) => {
            const Icon = labIcons[index % labIcons.length];
            return (
              <motion.div
                key={proj.id}
                variants={itemVariants}
                className="group relative rounded-2xl border border-slate-200 dark:border-slate-850/80 bg-white/40 dark:bg-dark-card/40 backdrop-blur-md p-6 flex flex-col justify-between transition-all duration-300 hover:border-neon-pink/20 hover:shadow-[0_10px_30px_rgba(236,72,153,0.05)] hover:scale-[1.01]"
              >
                {/* Glow decorative strip */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl" />

                <div>
                  {/* Top line details */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-8 h-8 rounded-lg bg-neon-pink/5 border border-neon-pink/15 flex items-center justify-center text-neon-pink group-hover:rotate-6 transition-transform">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <div className="flex items-center gap-2">
                      {proj.github && (
                        <a
                          href={proj.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-neon-pink hover:border-neon-pink/30 bg-slate-100/50 dark:bg-white/5 transition-all hover:scale-105"
                          title="View Repository"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {proj.demo && (
                        <a
                          href={proj.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-neon-pink hover:border-neon-pink/30 bg-slate-100/50 dark:bg-white/5 transition-all hover:scale-105"
                          title="Live Demo"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <span className="text-[10px] font-mono text-slate-400 border border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-white/5 px-2 py-0.5 rounded">
                        Lab #{proj.id}
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h4 className="text-lg font-bold text-slate-850 dark:text-slate-100 mb-2 transition-colors group-hover:text-neon-pink">
                    {proj.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {proj.description}
                  </p>

                  {/* Concepts grid */}
                  <div className="mb-6">
                    <span className="text-[9px] font-mono tracking-wider text-slate-400 uppercase block mb-2">Core Concepts</span>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.concepts.map((concept, cIdx) => (
                        <span
                          key={cIdx}
                          className="px-2 py-0.5 rounded text-[10px] font-mono border border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-white/[0.01] text-slate-500 dark:text-slate-400 group-hover:border-neon-purple/20 group-hover:text-slate-350 transition-colors"
                        >
                          {concept}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom line: metrics and tech stack icons */}
                <div className="border-t border-slate-200 dark:border-slate-850 pt-4 flex flex-col gap-3">
                  {/* Tech badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {proj.techStack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono font-bold text-neon-cyan border border-neon-cyan/10 bg-neon-cyan/[0.02]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Metrics node */}
                  <div className="flex items-center space-x-1.5 text-[10px] font-mono text-emerald-500 dark:text-emerald-400/90 font-semibold bg-emerald-500/5 dark:bg-emerald-500/[0.02] border border-emerald-500/10 px-2 py-1 rounded">
                    <Award className="w-3.5 h-3.5" />
                    <span>Diagnostics: {proj.metrics}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
