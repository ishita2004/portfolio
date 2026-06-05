import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Building2, CheckCircle2, ChevronRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  const experiences = portfolioData.experience;

  return (
    <section id="experience" className="py-24 relative overflow-hidden px-6 bg-slate-50/30 dark:bg-dark-bg/10">
      {/* Background decoration grid */}
      <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.015] neural-grid pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-neon-purple uppercase mb-3">02 // Timeline</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-800 dark:text-slate-100 transition-colors">
            Work Experience
          </h3>
          <div className="w-12 h-1 bg-gradient-to-r from-neon-purple to-neon-pink mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline body */}
        <div className="relative border-l border-slate-350 dark:border-slate-800 ml-4 md:ml-12 pl-8 md:pl-12 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative group"
            >
              {/* Timeline marker icon node */}
              <div className="absolute -left-[53px] md:-left-[69px] top-0 w-10 h-10 md:w-12 md:h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-neon-purple shadow-lg shadow-black/40 group-hover:border-neon-purple/50 group-hover:text-neon-purple transition-all duration-300">
                <Briefcase className="w-5 h-5" />
              </div>

              {/* Glowing node connector */}
              <div className="absolute -left-[33px] md:-left-[45px] top-[18px] md:top-[22px] w-4 h-[1px] bg-slate-300 dark:bg-slate-800 group-hover:bg-neon-purple transition-all duration-300" />

              {/* Main Card */}
              <div className="p-6 md:p-8 rounded-2xl border border-slate-800 bg-[#09091b]/60 backdrop-blur-md shadow-xl transition-all duration-300 hover:border-neon-purple/20 hover:shadow-[0_10px_30px_rgba(157,80,187,0.05)]">
                {/* Meta details */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h4 className="text-xl md:text-2xl font-bold text-slate-850 dark:text-slate-100 transition-colors group-hover:text-neon-purple">
                      {exp.role}
                    </h4>
                    <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400 mt-1">
                      <Building2 className="w-4 h-4 text-slate-400" />
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{exp.company}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-white/5 text-xs font-mono font-medium text-slate-500 dark:text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.duration}</span>
                  </div>
                </div>

                {/* Narrative overview */}
                <p className="text-sm text-slate-600 dark:text-slate-400 border-l-2 border-neon-purple/30 pl-4 py-1.5 mb-6 italic leading-relaxed">
                  {exp.description}
                </p>

                {/* Key items list */}
                <div className="space-y-3.5 mb-8">
                  <h5 className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase">Core Responsibilities & Achievements</h5>
                  {exp.responsibilities.map((resp, rIdx) => (
                    <div key={rIdx} className="flex items-start space-x-3 text-slate-600 dark:text-slate-400 text-sm leading-relaxed group/item">
                      <CheckCircle2 className="w-4 h-4 text-neon-purple flex-shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform" />
                      <span className="group-hover/item:text-slate-800 dark:group-hover/item:text-slate-200 transition-colors">
                        {resp}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tech badge grid */}
                <div>
                  <h5 className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase mb-3">Technologies Utilized</h5>
                  <div className="flex flex-wrap gap-2">
                    {exp.techStack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1 rounded-md text-xs font-mono text-slate-600 dark:text-slate-300 border border-slate-250 dark:border-slate-800 bg-slate-100/50 dark:bg-white/[0.02] hover:border-neon-purple/30 hover:text-neon-purple hover:bg-neon-purple/5 transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
