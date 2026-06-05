import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronDown, ChevronUp, Database, Cpu, Award, Zap, Code, ShieldCheck } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';

// Custom SVG Architecture Components to wow recruiters
function SmartBizIQArchitecture() {
  return (
    <div className="w-full bg-[#050510] border border-slate-800 rounded-xl p-6 font-mono text-[10px] text-slate-400 overflow-x-auto">
      <div className="text-center font-bold text-xs text-neon-cyan uppercase mb-6 tracking-widest border-b border-slate-900 pb-2">System Architecture & Data Flow</div>
      <div className="flex flex-col md:flex-row items-center justify-between min-w-[500px] gap-4 relative py-4 px-2">
        {/* Step 1: Input */}
        <div className="flex flex-col items-center p-3 rounded-lg border border-slate-800 bg-[#090915] w-28 text-center relative group">
          <div className="w-6 h-6 rounded-md bg-neon-cyan/5 border border-neon-cyan/20 flex items-center justify-center text-neon-cyan mb-2">
            <Database className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-slate-200">Data Sources</span>
          <span className="text-[8px] text-slate-500 mt-1">1M+ Records (CSV, MongoDB, MySQL)</span>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-[1px] bg-gradient-to-r from-neon-cyan to-transparent hidden md:block" />
        </div>

        <div className="text-neon-cyan animate-pulse hidden md:block">→</div>

        {/* Step 2: Backend & ETL */}
        <div className="flex flex-col items-center p-3 rounded-lg border border-neon-blue/20 bg-[#090915] w-32 text-center relative">
          <div className="w-6 h-6 rounded-md bg-neon-blue/5 border border-neon-blue/20 flex items-center justify-center text-neon-blue mb-2">
            <Code className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-slate-200">FastAPI Pipeline</span>
          <span className="text-[8px] text-slate-500 mt-1">Pandas & NumPy ETL Cleansing</span>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-[1px] bg-gradient-to-r from-neon-blue to-transparent hidden md:block" />
        </div>

        <div className="text-neon-blue animate-pulse hidden md:block">→</div>

        {/* Step 3: Models */}
        <div className="flex flex-col items-center p-3 rounded-lg border border-neon-purple/20 bg-[#090915] w-36 text-center relative">
          <div className="w-6 h-6 rounded-md bg-neon-purple/5 border border-neon-purple/20 flex items-center justify-center text-neon-purple mb-2">
            <Cpu className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-slate-200">ML/DL Engines</span>
          <span className="text-[8px] text-slate-500 mt-1">LSTM / ARIMA / Prophet / XGBoost</span>
        </div>

        <div className="text-neon-purple animate-pulse hidden md:block">→</div>

        {/* Step 4: Frontend UI */}
        <div className="flex flex-col items-center p-3 rounded-lg border border-neon-pink/20 bg-[#090915] w-28 text-center relative">
          <div className="w-6 h-6 rounded-md bg-neon-pink/5 border border-neon-pink/20 flex items-center justify-center text-neon-pink mb-2">
            <Award className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-slate-200">React UI</span>
          <span className="text-[8px] text-slate-500 mt-1">Plotly Dashboards & Gemini Chatbot</span>
        </div>
      </div>
      <div className="mt-4 text-center text-[9px] text-slate-500 italic">
        * Asynchronous communication secured via REST APIs, leveraging local memory pools for data frames.
      </div>
    </div>
  );
}

function InvestorAnalysisArchitecture() {
  return (
    <div className="w-full bg-[#050510] border border-slate-800 rounded-xl p-6 font-mono text-[10px] text-slate-400 overflow-x-auto">
      <div className="text-center font-bold text-xs text-neon-blue uppercase mb-6 tracking-widest border-b border-slate-900 pb-2">Investment Modeling flow</div>
      <div className="flex flex-col md:flex-row items-center justify-between min-w-[500px] gap-4 relative py-4 px-2">
        {/* Step 1: APIs */}
        <div className="flex flex-col items-center p-3 rounded-lg border border-slate-800 bg-[#090915] w-32 text-center">
          <div className="w-6 h-6 rounded-md bg-neon-blue/5 border border-neon-blue/20 flex items-center justify-center text-neon-blue mb-2">
            <Database className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-slate-200">Market Data APIs</span>
          <span className="text-[8px] text-slate-500 mt-1">Zerodha Kite API & Hist Market Feed</span>
        </div>

        <div className="text-neon-blue animate-pulse hidden md:block">→</div>

        {/* Step 2: Volatility Model */}
        <div className="flex flex-col items-center p-3 rounded-lg border border-neon-purple/20 bg-[#090915] w-32 text-center">
          <div className="w-6 h-6 rounded-md bg-neon-purple/5 border border-neon-purple/20 flex items-center justify-center text-neon-purple mb-2">
            <Cpu className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-slate-200">Risk Core</span>
          <span className="text-[8px] text-slate-500 mt-1">GARCH Model / Correlation Matrix</span>
        </div>

        <div className="text-neon-purple animate-pulse hidden md:block">→</div>

        {/* Step 3: Flask & MySQL */}
        <div className="flex flex-col items-center p-3 rounded-lg border border-neon-pink/20 bg-[#090915] w-32 text-center">
          <div className="w-6 h-6 rounded-md bg-neon-pink/5 border border-neon-pink/20 flex items-center justify-center text-neon-pink mb-2">
            <Code className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-slate-200">Flask Service</span>
          <span className="text-[8px] text-slate-500 mt-1">Portfolio tracking + Buy/Sell recommendations</span>
        </div>

        <div className="text-neon-pink animate-pulse hidden md:block">→</div>

        {/* Step 4: UI rendering */}
        <div className="flex flex-col items-center p-3 rounded-lg border border-neon-cyan/20 bg-[#090915] w-32 text-center">
          <div className="w-6 h-6 rounded-md bg-neon-cyan/5 border border-neon-cyan/20 flex items-center justify-center text-neon-cyan mb-2">
            <Award className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-slate-200">React Client</span>
          <span className="text-[8px] text-slate-500 mt-1">Chart.js / Plotly & Highcharts</span>
        </div>
      </div>
    </div>
  );
}

function EmotionAwareArchitecture() {
  return (
    <div className="w-full bg-[#050510] border border-slate-800 rounded-xl p-6 font-mono text-[10px] text-slate-400 overflow-x-auto">
      <div className="text-center font-bold text-xs text-neon-purple uppercase mb-6 tracking-widest border-b border-slate-900 pb-2">Multi-Agent & DL Pipeline</div>
      <div className="flex flex-col md:flex-row items-center justify-between min-w-[550px] gap-3 relative py-4 px-1">
        {/* Step 1: Multimodal Ingestion */}
        <div className="flex flex-col items-center p-2.5 rounded-lg border border-slate-800 bg-[#090915] w-28 text-center">
          <span className="font-bold text-slate-200">Raw Input</span>
          <span className="text-[8px] text-slate-500 mt-1">Webcam / Audio / Text block</span>
        </div>

        <div className="text-neon-purple animate-pulse hidden md:block">→</div>

        {/* Step 2: CNN classification */}
        <div className="flex flex-col items-center p-2.5 rounded-lg border border-neon-purple/20 bg-[#090915] w-32 text-center">
          <span className="font-bold text-slate-200">Emotion CNNs</span>
          <span className="text-[8px] text-slate-500 mt-1">Facial Logits + Librosa Spectrogram</span>
        </div>

        <div className="text-neon-purple animate-pulse hidden md:block">→</div>

        {/* Step 3: Embed Fusion */}
        <div className="flex flex-col items-center p-2.5 rounded-lg border border-neon-blue/20 bg-[#090915] w-28 text-center">
          <span className="font-bold text-slate-200">Late Fusion</span>
          <span className="text-[8px] text-slate-500 mt-1">State Align Logits (TensorFlow)</span>
        </div>

        <div className="text-neon-blue animate-pulse hidden md:block">→</div>

        {/* Step 4: CrewAI Agents */}
        <div className="flex flex-col items-center p-2.5 rounded-lg border border-neon-pink/20 bg-[#090915] w-36 text-center">
          <span className="font-bold text-slate-200">CrewAI Orchestrator</span>
          <span className="text-[8px] text-emerald-400 mt-0.5 font-bold">Research → Writer → Editor</span>
        </div>

        <div className="text-neon-pink animate-pulse hidden md:block">→</div>

        {/* Step 5: Output */}
        <div className="flex flex-col items-center p-2.5 rounded-lg border border-neon-cyan/20 bg-[#090915] w-24 text-center">
          <span className="font-bold text-slate-200">React script UI</span>
          <span className="text-[8px] text-slate-500 mt-1">Context Script</span>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getArchitectureDiagram = (id) => {
    switch (id) {
      case 'smartbiziq':
        return <SmartBizIQArchitecture />;
      case 'investoranalysis':
        return <InvestorAnalysisArchitecture />;
      case 'emotion-script':
        return <EmotionAwareArchitecture />;
      default:
        return null;
    }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden px-6">
      {/* Background visual indicators */}
      <div className="absolute top-[30%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-gradient-to-l from-neon-blue/10 to-transparent blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-neon-cyan uppercase mb-3">03 // Portfolios</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-800 dark:text-slate-100 transition-colors">
            Featured Projects
          </h3>
          <div className="w-12 h-1 bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple mx-auto mt-4 rounded-full" />
        </div>

        {/* Project grid container */}
        <div className="flex flex-col gap-10">
          {portfolioData.projects.map((proj) => {
            const isExpanded = expandedId === proj.id;
            
            return (
              <motion.div
                key={proj.id}
                layout="position"
                className={`rounded-2xl border border-slate-800 bg-[#09091b]/60 backdrop-blur-md overflow-hidden transition-all duration-300 ${
                  isExpanded ? 'shadow-2xl border-neon-cyan/20' : 'shadow-lg hover:border-slate-700/60'
                }`}
              >
                {/* Main Card summary header (always visible) */}
                <div className="p-6 md:p-8 flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
                  <div className="space-y-3 max-w-3xl">
                    <span className="px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20">
                      Case Study
                    </span>
                    <h4 className="text-2xl md:text-3xl font-extrabold text-slate-850 dark:text-slate-100 leading-tight">
                      {proj.title}
                    </h4>
                    <p className="text-sm font-semibold text-neon-blue dark:text-neon-cyan/85">
                      {proj.tagline}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>

                  {/* Summary Actions */}
                  <div className="flex flex-row lg:flex-col items-center justify-start lg:justify-center w-full lg:w-auto gap-3 self-stretch lg:self-auto border-t lg:border-t-0 border-slate-200 dark:border-slate-800/80 pt-4 lg:pt-0">
                    <button
                      onClick={() => toggleExpand(proj.id)}
                      className="flex-1 lg:flex-none flex items-center justify-center space-x-1 px-4 py-2.5 rounded-lg text-xs font-mono font-bold border border-slate-300 dark:border-slate-850 bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
                    >
                      <span>{isExpanded ? 'Collapse' : 'Case Study'}</span>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                    
                    <div className="flex items-center gap-2">
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-lg border border-slate-300 dark:border-slate-850 text-slate-500 hover:text-neon-cyan hover:border-neon-cyan/40 bg-slate-50 dark:bg-white/5 transition-colors"
                        title="GitHub Repository"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                      <a
                        href={proj.demo}
                        className="p-2.5 rounded-lg border border-slate-300 dark:border-slate-850 text-slate-500 hover:text-neon-blue hover:border-neon-blue/40 bg-slate-50 dark:bg-white/5 transition-colors"
                        title="Live Demonstration"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Expanded Case Study content */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="border-t border-slate-200 dark:border-slate-800/80 overflow-hidden"
                    >
                      <div className="p-6 md:p-8 space-y-8 bg-slate-50/20 dark:bg-[#060610]/40">
                        {/* Summary highlights */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {/* Overview card */}
                          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-900 bg-white/50 dark:bg-white/[0.01]">
                            <h5 className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-slate-400 uppercase mb-3">
                              <Zap className="w-3.5 h-3.5 text-neon-cyan" />
                              Overview
                            </h5>
                            <p className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed">
                              {proj.overview}
                            </p>
                          </div>

                          {/* Problem statement card */}
                          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-900 bg-white/50 dark:bg-white/[0.01]">
                            <h5 className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-slate-400 uppercase mb-3">
                              <ShieldCheck className="w-3.5 h-3.5 text-neon-blue" />
                              Problem Statement
                            </h5>
                            <p className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed">
                              {proj.problemStatement}
                            </p>
                          </div>

                          {/* Tech grid card */}
                          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-900 bg-white/50 dark:bg-white/[0.01] flex flex-col justify-between">
                            <div>
                              <h5 className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-slate-400 uppercase mb-3">
                                <Code className="w-3.5 h-3.5 text-neon-purple" />
                                Model Pipeline
                              </h5>
                              <div className="flex flex-wrap gap-1.5">
                                {proj.models.map((model, idx) => (
                                  <span key={idx} className="px-2 py-0.5 rounded text-[10px] font-mono border border-neon-purple/20 bg-neon-purple/5 text-neon-purple">
                                    {model}
                                  </span>
                                ))}
                              </div>
                            </div>
                            
                            <div className="mt-4 border-t border-slate-200 dark:border-slate-800/80 pt-3">
                              <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block mb-1.5">Key Stack</span>
                              <div className="flex flex-wrap gap-1.5">
                                {Object.values(proj.techStack).flat().slice(0, 7).map((tech, idx) => (
                                  <span key={idx} className="px-1.5 py-0.5 rounded text-[9px] font-mono border border-slate-350 dark:border-slate-800 bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400">
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Interactive architecture diagram */}
                        <div className="space-y-3">
                          <h5 className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase">Architecture Schematic</h5>
                          {getArchitectureDiagram(proj.id)}
                        </div>

                        {/* Challenges & Impact */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                          {/* Challenges solved */}
                          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-900 bg-white/50 dark:bg-white/[0.01]">
                            <h5 className="text-xs font-mono font-bold tracking-widest text-slate-405 uppercase mb-3 text-slate-400">Technical Challenges Solved</h5>
                            <p className="text-xs text-slate-650 dark:text-slate-405 leading-relaxed text-slate-600 dark:text-slate-400">
                              {proj.challenges}
                            </p>
                          </div>

                          {/* Business impact metrics */}
                          <div className="p-5 rounded-xl border border-neon-cyan/10 bg-neon-cyan/[0.01]">
                            <h5 className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase mb-3">Quantifiable Business Impact</h5>
                            <div className="space-y-2">
                              {proj.impact.map((imp, idx) => (
                                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-650 dark:text-slate-350">
                                  <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-1.5" />
                                  <span className="font-medium text-slate-700 dark:text-slate-300">{imp}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
