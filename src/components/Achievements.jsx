import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Cloud, GraduationCap, Cpu, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

// Simple, high-performance local count-up helper to avoid package bloat
function CountUpNumber({ target, suffix = "", duration = 1500 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  useEffect(() => {
    if (!isInView || !target) return;
    
    let startTimestamp = null;
    const targetNum = parseFloat(target) || 0;
    const isFloat = typeof target === 'string' && target.includes('.');

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      const currentVal = progress * targetNum;
      setCount(isFloat ? currentVal.toFixed(2) : Math.floor(currentVal));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [isInView, target, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Achievements() {
  const achievements = portfolioData.achievements;
  const certifications = portfolioData.certifications;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const getBadgeIcon = (logo) => {
    switch (logo) {
      case 'azure':
        return <Cpu className="w-6 h-6 text-neon-cyan" />;
      case 'aws':
        return <Cloud className="w-6 h-6 text-neon-blue" />;
      case 'ibm':
        return <Layers className="w-6 h-6 text-neon-purple" />;
      default:
        return <Award className="w-6 h-6 text-neon-pink" />;
    }
  };

  return (
    <section className="py-24 relative overflow-hidden px-6 bg-slate-50/20 dark:bg-[#060610]/40">
      {/* Background radial glows */}
      <div className="absolute top-[40%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-gradient-to-l from-neon-pink/5 to-transparent blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Row 1: Achievements Counters */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-20">
          {achievements.map((ach, idx) => (
            <div 
              key={idx}
              className="p-5 rounded-2xl border border-slate-205 dark:border-slate-850/80 bg-white/40 dark:bg-dark-card/30 backdrop-blur-sm text-center relative group hover:border-neon-cyan/20 transition-all duration-300"
            >
              <div className="text-3xl md:text-4xl font-extrabold text-gradient-purple-blue mb-1 font-mono">
                <CountUpNumber target={ach.value} suffix={ach.suffix} />
              </div>
              <div className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                {ach.label}
              </div>
            </div>
          ))}
        </div>

        {/* Row 2: Certifications Grid */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-xs font-mono font-bold tracking-widest text-neon-pink uppercase mb-3">06 // Credentials</h2>
            <h3 className="text-2xl md:text-4xl font-extrabold text-slate-800 dark:text-slate-100 transition-colors">
              Certifications
            </h3>
            <div className="w-12 h-1 bg-gradient-to-r from-neon-pink to-neon-purple mx-auto mt-4 rounded-full" />
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="group relative p-5 rounded-2xl border border-slate-200 dark:border-slate-850 bg-white/40 dark:bg-dark-card/45 backdrop-blur-md flex flex-col items-center text-center transition-all duration-300 hover:border-neon-pink/20 hover:shadow-[0_10px_20px_rgba(236,72,153,0.03)]"
                whileHover={{ y: -2 }}
              >
                {/* Badge logo container */}
                <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-slate-800 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  {getBadgeIcon(cert.logo)}
                </div>
                
                {/* Certification detail */}
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-2 leading-tight group-hover:text-slate-900 dark:group-hover:text-slate-100">
                  {cert.title}
                </h4>
                
                <span className="text-[10px] font-mono text-slate-400 mt-2">
                  Issued by {cert.issuer}
                </span>

                {/* Micro glow badge border overlay */}
                <div className="absolute inset-0 rounded-2xl border border-neon-pink/0 group-hover:border-neon-pink/10 pointer-events-none transition-all duration-300" />
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
