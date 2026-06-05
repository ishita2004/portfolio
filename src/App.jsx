import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import AIBackground from './components/AIBackground';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import AILab from './components/AILab';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChatBot from './components/AIChatBot';

export default function App() {
  // Hardcoded to dark mode for premium AI startup aesthetic
  const theme = 'dark';

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.add('dark');
    root.style.backgroundColor = '#030014';
  }, []);

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 relative text-slate-800 dark:text-slate-200 ${
      theme === 'dark' ? 'bg-[#030014] text-slate-200' : 'bg-slate-50 text-slate-800'
    }`}>
      {/* Dynamic Canvas Particles Neural Background */}
      <AIBackground theme={theme} />

      {/* Futuristic Floating Navigation */}
      <Navbar />

      {/* Portfolio Sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <AILab />
        <Skills />
        <Achievements />
        <Contact />
      </main>

      {/* Futuristic Footer */}
      <Footer />

      {/* AI Chatbot Recruiters Assistant */}
      <AIChatBot />
    </div>
  );
}
