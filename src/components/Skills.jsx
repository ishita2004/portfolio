import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Code2, Monitor, Server, Database, BarChart3, Cloud, BarChart } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

// Map icons to categories
const skillCategoryIcons = {
  "Artificial Intelligence": Brain,
  "Programming": Code2,
  "Frontend": Monitor,
  "Backend": Server,
  "Databases": Database,
  "Data Science": BarChart3,
  "Visualization": BarChart,
  "Cloud & DevOps": Cloud
};

// Map color accents to categories
const categoryColors = {
  "Artificial Intelligence": { border: "group-hover:border-neon-purple/30", text: "text-neon-purple", glow: "rgba(157, 80, 187, 0.15)" },
  "Programming": { border: "group-hover:border-emerald-500/30", text: "text-emerald-400", glow: "rgba(16, 185, 129, 0.15)" },
  "Frontend": { border: "group-hover:border-neon-cyan/30", text: "text-neon-cyan", glow: "rgba(0, 242, 254, 0.15)" },
  "Backend": { border: "group-hover:border-neon-blue/30", text: "text-neon-blue", glow: "rgba(58, 123, 213, 0.15)" },
  "Databases": { border: "group-hover:border-neon-pink/30", text: "text-neon-pink", glow: "rgba(236, 72, 153, 0.15)" },
  "Data Science": { border: "group-hover:border-indigo-500/30", text: "text-indigo-400", glow: "rgba(99, 102, 241, 0.15)" },
  "Visualization": { border: "group-hover:border-yellow-500/30", text: "text-yellow-400", glow: "rgba(234, 179, 8, 0.15)" },
  "Cloud & DevOps": { border: "group-hover:border-cyan-500/30", text: "text-cyan-405", glow: "rgba(6, 182, 212, 0.15)" }
};

export default function Skills() {
  const skillCategories = portfolioData.skills;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 100, damping: 15 } },
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden px-6">
      {/* Background visual indicators */}
      <div className="absolute top-[20%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-gradient-to-tr from-neon-blue/8 to-transparent blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-neon-blue uppercase mb-3">05 // Diagnostics</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-800 dark:text-slate-100 transition-colors">
            Skills & Expertise
          </h3>
          <div className="w-12 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto mt-4 rounded-full" />
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {Object.entries(skillCategories).map(([category, items]) => {
            const Icon = skillCategoryIcons[category] || Code2;
            const colors = categoryColors[category] || { border: "group-hover:border-neon-cyan/30", text: "text-neon-cyan", glow: "rgba(0,242,254,0.15)" };

            return (
              <motion.div
                key={category}
                variants={itemVariants}
                className={`group relative rounded-2xl border border-slate-200 dark:border-slate-850 bg-white/45 dark:bg-dark-card/40 backdrop-blur-md p-6 flex flex-col transition-all duration-300 ${colors.border}`}
                whileHover={{ y: -3 }}
              >
                {/* Header Category line */}
                <div className="flex items-center space-x-3 mb-6">
                  <div className={`w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/5 flex items-center justify-center ${colors.text} border border-slate-200 dark:border-slate-800 group-hover:scale-105 transition-all`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-250 transition-colors group-hover:text-slate-900 dark:group-hover:text-slate-100">
                    {category}
                  </h4>
                </div>

                {/* Badges List */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {items.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-mono border border-slate-200 dark:border-slate-850/80 bg-white/60 dark:bg-white/[0.01] text-slate-650 dark:text-slate-400 hover:border-slate-350 dark:hover:border-slate-700/60 hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
