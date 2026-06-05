import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitCommit, GitPullRequest, Star, Eye, Calendar, Sparkles } from 'lucide-react';

// Generates simulated commits for the contributions grid
const generateMockGrid = () => {
  const weeks = 24; // 24 weeks fit screen nicely
  const days = 7;
  const grid = [];
  const commitMessages = [
    "Refactored LSTM time-series forecasting layers",
    "Optimized MySQL database query parameters",
    "Integrated CrewAI script compilation agents",
    "Configured LangGraph stateful workflow steps",
    "Fine-tuned LLM using QLoRA config paths",
    "Resolved CORS block on FastAPI backend",
    "Added SHAP explainability visualizations",
    "Polished Plotly responsive layout bindings",
    "Wrote unit tests for GARCH portfolio model",
    "Drafted markdown implementation plan structure",
    "Connected Zerodha Kite API webhook streams",
    "Merged sentiment classification pipeline scripts"
  ];

  for (let w = 0; w < weeks; w++) {
    const weekData = [];
    for (let d = 0; d < days; d++) {
      const level = Math.random() > 0.4 ? Math.floor(Math.random() * 5) : 0; // 0 to 4
      const count = level === 0 ? 0 : Math.floor(Math.random() * 8) + 1;
      const msg = count > 0 ? commitMessages[Math.floor(Math.random() * commitMessages.length)] : "";
      weekData.push({ level, count, msg });
    }
    grid.push(weekData);
  }
  return grid;
};

const mockGridData = generateMockGrid();

const recentCommits = [
  { date: "May 29, 2026", msg: "feat: deploy CrewAI writer agent model for scripts", repo: "Emotion-Script-Generator" },
  { date: "May 20, 2026", msg: "perf: cache GARCH parameters, improve speed by 35%", repo: "InvestorAnalysis" },
  { date: "May 12, 2026", msg: "refactor: integrate SHAP diagnostic dashboards", repo: "SmartBizIQ" },
  { date: "Apr 28, 2026", msg: "docs: publish fine-tuning PEFT benchmark logs", repo: "LLM-FineTuning-Lab" }
];

export default function GitHubActivity() {
  const [hoveredCell, setHoveredCell] = useState(null);

  const getCellColor = (level) => {
    switch (level) {
      case 1: return 'bg-emerald-950 border border-emerald-900/30';
      case 2: return 'bg-emerald-800 border border-emerald-700/30';
      case 3: return 'bg-emerald-600 border border-emerald-500/30 shadow-[0_0_8px_rgba(16,185,129,0.2)]';
      case 4: return 'bg-emerald-400 border border-emerald-30 shadow-[0_0_12px_rgba(52,211,153,0.4)]';
      default: return 'bg-slate-200 dark:bg-slate-900 border border-transparent';
    }
  };

  return (
    <section className="py-24 relative overflow-hidden px-6">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-neon-cyan uppercase mb-3">07 // Activity</h2>
          <h3 className="text-2xl md:text-4xl font-extrabold text-slate-800 dark:text-slate-100 transition-colors">
            GitHub Contributions
          </h3>
          <div className="w-12 h-1 bg-gradient-to-r from-neon-cyan to-neon-blue mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Contributions Grid */}
          <div className="lg:col-span-8 p-6 rounded-2xl border border-slate-200 dark:border-slate-850/80 bg-white/40 dark:bg-dark-card/40 backdrop-blur-md relative">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2 text-sm text-slate-800 dark:text-slate-200">
                <Calendar className="w-4.5 h-4.5 text-neon-cyan" />
                <span className="font-bold">Contribution Activity Grid</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500">
                <span>Less</span>
                <span className="w-2.5 h-2.5 rounded bg-slate-900" />
                <span className="w-2.5 h-2.5 rounded bg-emerald-950" />
                <span className="w-2.5 h-2.5 rounded bg-emerald-800" />
                <span className="w-2.5 h-2.5 rounded bg-emerald-600" />
                <span className="w-2.5 h-2.5 rounded bg-emerald-400" />
                <span>More</span>
              </div>
            </div>

            {/* Grid display wrapper */}
            <div className="flex overflow-x-auto pb-4 scrollbar-none gap-[3px]">
              {mockGridData.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-[3px] flex-shrink-0">
                  {week.map((cell, dIdx) => (
                    <div
                      key={dIdx}
                      className={`w-3.5 h-3.5 rounded-[2.5px] cursor-pointer transition-all duration-150 hover:scale-125 ${getCellColor(cell.level)}`}
                      onMouseEnter={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        setHoveredCell({
                          x: rect.left + window.scrollX - 100,
                          y: rect.top + window.scrollY - 70,
                          count: cell.count,
                          msg: cell.msg,
                          level: cell.level
                        });
                      }}
                      onMouseLeave={() => setHoveredCell(null)}
                    />
                  ))}
                </div>
              ))}
            </div>

            {/* Float Tooltip */}
            <AnimatePresence>
              {hoveredCell && hoveredCell.level > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute z-30 p-3 rounded-lg border border-slate-700/80 bg-[#090915] text-[11px] font-mono text-slate-300 w-52 pointer-events-none shadow-xl"
                  style={{
                    left: `${hoveredCell.x - (window.innerWidth < 768 ? 40 : 25)}px`,
                    top: `${hoveredCell.y - 120}px`
                  }}
                >
                  <div className="text-neon-cyan font-bold mb-1">
                    {hoveredCell.count} contributions
                  </div>
                  <div className="text-slate-405 leading-snug line-clamp-2">
                    {hoveredCell.msg}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Contribution Stats summary */}
            <div className="flex items-center justify-around border-t border-slate-205 dark:border-slate-850/80 pt-6 mt-2">
              <div className="text-center">
                <div className="text-lg font-bold text-slate-800 dark:text-slate-100 font-mono">1,480+</div>
                <div className="text-[9px] font-mono tracking-widest text-slate-500 uppercase">Commits YTD</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-slate-800 dark:text-slate-100 font-mono">99.4%</div>
                <div className="text-[9px] font-mono tracking-widest text-slate-500 uppercase">Build Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-slate-800 dark:text-slate-100 font-mono">15+</div>
                <div className="text-[9px] font-mono tracking-widest text-slate-500 uppercase">Active Repos</div>
              </div>
            </div>
          </div>

          {/* Right: Repository Vitals & Live Logs */}
          <div className="lg:col-span-4 space-y-6">
            {/* Vitals */}
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-850/80 bg-white/40 dark:bg-dark-card/45 backdrop-blur-md">
              <h4 className="flex items-center space-x-2 text-sm text-slate-805 dark:text-slate-200 font-bold mb-4">
                <Sparkles className="w-4 h-4 text-neon-cyan" />
                <span>Repository Metrics</span>
              </h4>
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Stars Accumulated</span>
                  <div className="flex items-center space-x-1 font-bold text-slate-800 dark:text-slate-200">
                    <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                    <span>84</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Subscribers</span>
                  <div className="flex items-center space-x-1 font-bold text-slate-800 dark:text-slate-200">
                    <Eye className="w-3.5 h-3.5 text-neon-blue" />
                    <span>142</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Pull Requests Merged</span>
                  <div className="flex items-center space-x-1 font-bold text-slate-800 dark:text-slate-200">
                    <GitPullRequest className="w-3.5 h-3.5 text-neon-purple" />
                    <span>48</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Commit Logs */}
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-850/80 bg-white/40 dark:bg-dark-card/45 backdrop-blur-md">
              <h4 className="flex items-center space-x-2 text-sm text-slate-800 dark:text-slate-200 font-bold mb-4">
                <GitCommit className="w-4 h-4 text-neon-purple" />
                <span>Live Commit Feed</span>
              </h4>
              <div className="space-y-4">
                {recentCommits.map((commit, idx) => (
                  <div key={idx} className="relative pl-4 border-l border-slate-300 dark:border-slate-800 text-xs">
                    <div className="absolute left-[-4.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-neon-purple/50 border border-neon-purple shadow-sm" />
                    <span className="text-[10px] font-mono text-slate-400 block">{commit.date} in {commit.repo}</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-350 block mt-1">{commit.msg}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
