import React from 'react';
import { ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    title: "Unraveling Agentic AI: Orchestrating Multi-Agent Systems with CrewAI",
    excerpt: "Exploring the dynamics of planning, writing, and editing agents working together in a cooperative CrewAI structure to write content matching audio/video emotions.",
    date: "May 25, 2026",
    readTime: "5 min read",
    tag: "Agentic AI"
  },
  {
    title: "Hybrid Forecasting: Blending Prophet and LSTM for Business Analytics",
    excerpt: "How we combined the seasonal robustness of Prophet with the sequential learning of LSTM networks to forecast sales with over 92% prediction accuracy.",
    date: "Apr 18, 2026",
    readTime: "8 min read",
    tag: "Deep Learning"
  },
  {
    title: "Opening the Black Box: Deploying SHAP in Business Intelligence",
    excerpt: "Integrating SHAP explainability in Flask applications to deliver real-time feature importance metrics, earning executive trust in ML forecasting models.",
    date: "Mar 10, 2026",
    readTime: "6 min read",
    tag: "Explainable AI"
  }
];

export default function BlogAndTestimonials() {
  return (
    <section className="py-24 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-neon-purple uppercase mb-3">08 // Articles</h2>
          <h3 className="text-2xl md:text-4xl font-extrabold text-slate-800 dark:text-slate-100 transition-colors">
            Technical Insights
          </h3>
          <div className="w-12 h-1 bg-gradient-to-r from-neon-purple to-neon-pink mx-auto mt-4 rounded-full" />
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, idx) => (
            <div 
              key={idx}
              className="group p-6 rounded-2xl border border-slate-800 bg-[#09091b]/60 backdrop-blur-md flex flex-col justify-between transition-all duration-300 hover:border-neon-purple/20 hover:shadow-[0_10px_30px_rgba(157,80,187,0.03)]"
            >
              <div>
                {/* Meta tag / info */}
                <div className="flex items-center justify-between mb-4 text-[10px] font-mono">
                  <span className="px-2 py-0.5 rounded border border-neon-purple/25 bg-neon-purple/5 text-neon-purple font-bold">
                    {post.tag}
                  </span>
                  <span className="text-slate-400">{post.readTime}</span>
                </div>

                {/* Title & Description */}
                <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-3 group-hover:text-neon-purple transition-colors leading-snug">
                  {post.title}
                </h4>
                <p className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed mb-6">
                  {post.excerpt}
                </p>
              </div>

              {/* Bottom detail action */}
              <div className="flex items-center justify-between border-t border-slate-850 pt-4 mt-auto">
                <span className="text-[10px] font-mono text-slate-400">{post.date}</span>
                <button className="flex items-center space-x-1 text-xs font-mono font-bold text-slate-600 dark:text-slate-350 hover:text-neon-purple dark:hover:text-neon-purple transition-colors cursor-pointer">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
