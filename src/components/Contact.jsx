import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { email, location, github, linkedin } = portfolioData.personalInfo;
  
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid";
    }
    if (!formData.message.trim()) tempErrors.message = "Message is required";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("https://formspree.io/f/mykakeva", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSubmitSuccess(false), 5000);
      } else {
        alert("Transmission failed. Please try again or email directly.");
      }
    } catch (error) {
      alert("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden px-6 bg-slate-50/10 dark:bg-[#030014]/10">
      
      {/* Background neon elements */}
      <div className="absolute bottom-[10%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-gradient-to-tr from-neon-cyan/5 to-transparent blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-neon-cyan uppercase mb-3">10 // Connection</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-800 dark:text-slate-100 transition-colors">
            Get In Touch
          </h3>
          <div className="w-12 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left panel: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <h4 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">
                Let's discuss a project or opportunity!
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Whether you are a recruiter looking to build out an AI development crew, a product manager looking for predictive forecasting systems, or simply want to chat about agentic AI integrations, feel free to reach out!
              </p>
            </div>

            {/* Contacts cards */}
            <div className="space-y-4">
              <a
                href={`mailto:${email}`}
                className="flex items-center space-x-4 p-4 rounded-xl border border-slate-200 dark:border-slate-850/80 bg-white/40 dark:bg-dark-card/40 hover:border-neon-cyan/30 hover:shadow-[0_0_15px_rgba(0,242,254,0.05)] transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-neon-cyan/5 border border-neon-cyan/15 flex items-center justify-center text-neon-cyan">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-400 block">Direct Email</span>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-205 break-all">{email}</span>
                </div>
              </a>

              <div className="flex items-center space-x-4 p-4 rounded-xl border border-slate-200 dark:border-slate-855 bg-white/40 dark:bg-dark-card/40">
                <div className="w-10 h-10 rounded-lg bg-neon-purple/5 border border-neon-purple/15 flex items-center justify-center text-neon-purple">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-400 block">Location</span>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{location}</span>
                </div>
              </div>
            </div>

            {/* Social linkages */}
            <div className="space-y-3 pt-2">
              <span className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase block">Alternate Nodes</span>
              <div className="flex items-center space-x-4">
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-lg border border-slate-305 dark:border-slate-850 text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 hover:text-neon-cyan hover:border-neon-cyan/40 bg-slate-50 dark:bg-white/5 transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-lg border border-slate-305 dark:border-slate-850 text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 hover:text-neon-blue hover:border-neon-blue/40 bg-slate-50 dark:bg-white/5 transition-all"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right panel: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-850 bg-white/40 dark:bg-dark-card/45 backdrop-blur-md shadow-2xl relative">
              <AnimatePresence mode="wait">
                {!submitSuccess ? (
                  <motion.form
                    key="contactForm"
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block">Your Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-lg border bg-white/20 dark:bg-white/[0.01] text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-neon-cyan transition-colors ${
                            errors.name ? 'border-red-500/50' : 'border-slate-300 dark:border-slate-850'
                          }`}
                          placeholder="John Doe"
                        />
                        {errors.name && <span className="text-[10px] text-red-500 font-mono block">{errors.name}</span>}
                      </div>

                      {/* Email input */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block">Your Email</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-lg border bg-white/20 dark:bg-white/[0.01] text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-neon-cyan transition-colors ${
                            errors.email ? 'border-red-500/50' : 'border-slate-300 dark:border-slate-855'
                          }`}
                          placeholder="john@example.com"
                        />
                        {errors.email && <span className="text-[10px] text-red-500 font-mono block">{errors.email}</span>}
                      </div>
                    </div>

                    {/* Subject input */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono tracking-wider text-slate-405 uppercase block">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-850 bg-white/20 dark:bg-white/[0.01] text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-neon-cyan transition-colors"
                        placeholder="Project Discussion / Full-Time Role"
                      />
                    </div>

                    {/* Message body input */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        className={`w-full px-4 py-3 rounded-lg border bg-white/20 dark:bg-white/[0.01] text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-neon-cyan transition-colors resize-none ${
                          errors.message ? 'border-red-500/50' : 'border-slate-300 dark:border-slate-850'
                        }`}
                        placeholder="Describe your project, timeline, or open role..."
                      />
                      {errors.message && <span className="text-[10px] text-red-500 font-mono block">{errors.message}</span>}
                    </div>

                    {/* Submit CTA button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center space-x-2 py-4 rounded-xl text-sm font-semibold text-slate-900 bg-gradient-to-r from-neon-cyan to-neon-blue hover:opacity-95 hover:shadow-[0_0_15px_rgba(0,242,254,0.4)] disabled:opacity-50 transition-all select-none cursor-pointer"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 rounded-full border-2 border-slate-900 border-t-transparent animate-spin" />
                      ) : (
                        <>
                          <span>Transmit Message</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="successMessage"
                    className="flex flex-col items-center justify-center py-12 text-center"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">Message Transmitted!</h4>
                    <p className="text-sm text-slate-650 dark:text-slate-400 max-w-sm">
                      Thank you for contacting Ishita. The secure pipeline has delivered your message, and she will respond shortly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
