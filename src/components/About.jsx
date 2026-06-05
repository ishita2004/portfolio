import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Brain, Target, Cpu, ShieldCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { degree, institution, cgpa, status } = portfolioData.personalInfo.about.education;

  const terminalLines = [
    { text: "visitor@portfolio:~$ fetch --profile ishita", type: "input" },
    { text: "Fetching portfolio parameters...", type: "system" },
    { text: `[FOUND] Name: ${portfolioData.personalInfo.name}`, type: "success" },
    { text: `[FOUND] Degree: B.Tech CSE (Spec. in AI/ML)`, type: "success" },
    { text: `[FOUND] Institution: VIT (Vellore Institute of Technology)`, type: "success" },
    { text: `[FOUND] Current CGPA: ${cgpa}/10.00`, type: "success" },
    { text: "visitor@portfolio:~$ list --expertise", type: "input" },
    { text: "GenAI, AI Agents (CrewAI, LangGraph), Deep Learning, Full-Stack AI", type: "output" },
    { text: "visitor@portfolio:~$ run diagnostics", type: "input" },
    { text: "System State: Operational (CGPA: 8.92)", type: "system" },
    { text: "Core Engine: Python / React / FastAPI / PyTorch / MySQL", type: "output" },
    { text: "Status: Open to AI Engineer Roles & Internships", type: "success" }
  ];

  const focusAreas = [
    { icon: Brain, title: "Generative & Agentic AI", desc: "Orchestrating agent workflows using CrewAI and LangGraph, engineering prompt chains, and configuring RAG models." },
    { icon: Cpu, title: "Machine & Deep Learning", desc: "Developing time-series models (LSTM, GRU, ARIMA, Prophet) and classification networks (CNN) for custom datasets." },
    { icon: Target, title: "Predictive Analytics", desc: "Processing extensive corporate records (500K+) and building explanatory frameworks (SHAP) for transparent predictions." },
    { icon: ShieldCheck, title: "Full-Stack Engineering", desc: "Creating secure, high-performance web applications using React, FastAPI, Flask, Node.js, and relational/vector DBs." }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-neon-cyan uppercase mb-3">01 // Profile</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-800 dark:text-slate-100 transition-colors">
            About Me
          </h3>
          <div className="w-12 h-1 bg-gradient-to-r from-neon-cyan to-neon-blue mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Terminal Console */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 w-full"
          >
            <div className="rounded-xl overflow-hidden border border-slate-300 dark:border-slate-800 bg-[#090914] shadow-2xl relative">
              {/* Terminal header */}
              <div className="bg-slate-900/80 px-4 py-3 flex items-center justify-between border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="flex items-center space-x-1.5 text-xs text-slate-400 font-mono">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>ishita-core-system.sh</span>
                </div>
                <div className="w-10" />
              </div>
              
              {/* Terminal content */}
              <div className="p-6 font-mono text-xs md:text-sm h-80 overflow-y-auto space-y-3 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
                {terminalLines.map((line, index) => (
                  <div key={index} className="leading-relaxed">
                    {line.type === 'input' && (
                      <div className="text-slate-200">
                        <span className="text-neon-cyan font-bold">&gt;</span> {line.text}
                      </div>
                    )}
                    {line.type === 'system' && (
                      <div className="text-slate-500 font-semibold">{line.text}</div>
                    )}
                    {line.type === 'success' && (
                      <div className="text-emerald-400">
                        <span className="text-emerald-500">✓</span> {line.text}
                      </div>
                    )}
                    {line.type === 'output' && (
                      <div className="text-slate-400">{line.text}</div>
                    )}
                  </div>
                ))}
                <div className="flex items-center text-slate-200">
                  <span className="text-neon-cyan font-bold mr-1.5">&gt;</span>
                  <span className="w-2 h-4 bg-neon-cyan animate-pulse" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Text Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <h4 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-slate-100 transition-colors">
              AI Engineer and Full-Stack Developer
            </h4>
            
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              {portfolioData.personalInfo.about.bio} {portfolioData.personalInfo.about.intro}
            </p>

            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#09091b]/50 dark:bg-[#070718] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block mb-1">Education</span>
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 block leading-tight">{degree}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{institution}</span>
              </div>
              <div className="flex items-center gap-4 md:border-l border-slate-300 dark:border-slate-800/80 md:pl-6">
                <div>
                  <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block mb-1">CGPA</span>
                  <span className="text-lg font-bold text-neon-cyan">{cgpa} <span className="text-xs text-slate-500 font-normal">/10.0</span></span>
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block mb-1">Status</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{status}</span>
                </div>
              </div>
            </div>

            {/* Grid Focus Areas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {focusAreas.map((area, idx) => (
                <div 
                  key={idx}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-900 bg-white/20 dark:bg-white/[0.01] hover:border-slate-300 dark:hover:border-slate-800 hover:bg-white/40 dark:hover:bg-white/[0.03] transition-all flex space-x-3.5"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-neon-cyan/5 border border-neon-cyan/20 flex items-center justify-center text-neon-cyan">
                    <area.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">{area.title}</h5>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">{area.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
